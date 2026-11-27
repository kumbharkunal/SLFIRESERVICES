#!/usr/bin/env node
/**
 * Long tasks on a throttled phone, with what each one is made of:
 *   node scripts/qa/lh-tasks.mjs <url>
 * One mobile Lighthouse run with applied throttling (real 4x CPU and slow 4G); prints every main-thread task
 * over 50 ms with its biggest parts (script URL + function, style, layout, paint, parse).
 */
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";

const url = process.argv[2] ?? "http://localhost:3200";
const chrome = await chromeLauncher.launch({ chromeFlags: ["--headless=new", "--no-sandbox", "--disable-gpu"] });
const { lhr, artifacts } = await lighthouse(url, {
  port: chrome.port,
  logLevel: "error",
  onlyCategories: ["performance"],
  formFactor: "mobile",
  throttlingMethod: "devtools",
  throttling: { requestLatencyMs: 562.5, downloadThroughputKbps: 1474.56, uploadThroughputKbps: 675, cpuSlowdownMultiplier: 4 },
});
await chrome.kill();

const ev = (artifacts.Trace ?? artifacts.traces.defaultPass).traceEvents;
const parse = ev.find((e) => e.name === "ParseHTML" && e.args?.beginData?.url?.startsWith("http"));
const { pid, tid } = parse;
const nav = ev.find((e) => e.name === "navigationStart" && e.pid === pid)?.ts ?? parse.ts;
const main = ev.filter((e) => e.pid === pid && e.tid === tid && e.ph === "X");
const at = (t) => Math.round((t - nav) / 1000);
const a = lhr.audits;
console.log(`perf ${Math.round(lhr.categories.performance.score * 100)}  FCP ${a["first-contentful-paint"].displayValue}  LCP ${a["largest-contentful-paint"].displayValue}  TBT ${a["total-blocking-time"].displayValue}`);
for (const t of main.filter((e) => e.name === "RunTask" && e.dur > 50000)) {
  const sum = {};
  const add = (k, d) => (sum[k] = (sum[k] ?? 0) + d / 1000);
  for (const k of main) {
    if (k.ts < t.ts || k.ts + (k.dur ?? 0) > t.ts + t.dur || k === t) continue;
    const file = String(k.args?.data?.url ?? "").split("/").pop();
    if (k.name === "EvaluateScript") add(`eval ${file || "inline"}`, k.dur);
    else if (k.name === "FunctionCall") add(`call ${file || "?"}${k.args?.data?.functionName ? ":" + k.args.data.functionName : ""}`, k.dur);
    else if (k.name === "UpdateLayoutTree") add("style", k.dur);
    else if (k.name === "Layout") add("layout", k.dur);
    else if (k.name === "Paint" || k.name === "PrePaint" || k.name === "Layerize") add("paint", k.dur);
    else if (k.name === "ParseHTML") add("parseHTML", k.dur);
    else if (k.name === "ParseAuthorStyleSheet") add("parseCSS", k.dur);
    else if (k.name === "FireIdleCallback") add("idle-callback", k.dur);
    else if (k.name === "FireAnimationFrame") add("rAF", k.dur);
    else if (k.name === "TimerFire") add("timer", k.dur);
  }
  const top = Object.entries(sum)
    .sort((x, y) => y[1] - x[1])
    .slice(0, 5)
    .map(([k, v]) => `${k} ${v.toFixed(0)}`)
    .join(" · ");
  console.log(`${String(at(t.ts)).padStart(6)} ms +${String(Math.round(t.dur / 1000)).padStart(4)}  ${top}`);
}
