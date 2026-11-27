#!/usr/bin/env node
/**
 * What runs on the main thread before the first paint? node scripts/qa/lh-trace.mjs <url>
 * One mobile Lighthouse run; prints every top-level main-thread task until shortly after FCP with its dominant
 * work (parse HTML, script URL, style/layout, paint), so a late first paint can be explained from the trace.
 */
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";

const url = process.argv[2] ?? "http://localhost:3200";
const chrome = await chromeLauncher.launch({ chromeFlags: ["--headless=new", "--no-sandbox"] });
const result = await lighthouse(url, { port: chrome.port, logLevel: "error", onlyCategories: ["performance"], formFactor: "mobile" });
await chrome.kill();

const { lhr, artifacts } = result;
const trace = artifacts.Trace ?? artifacts.traces?.defaultPass;
const events = trace.traceEvents;
const m = lhr.audits.metrics.details.items[0];

// Main renderer thread: the one carrying the navigation's ParseHTML.
const parse = events.find((e) => e.name === "ParseHTML" && e.args?.beginData?.url?.startsWith(url.replace(/\/$/, "")));
const pid = parse?.pid;
const tid = parse?.tid;
const navStart = events.find((e) => e.name === "navigationStart" && e.pid === pid)?.ts ?? parse.ts;
const ms = (ts) => (ts - navStart) / 1000;
const fcp = m.observedFirstContentfulPaint;

const onMain = events.filter((e) => e.pid === pid && e.tid === tid && e.ph === "X");
const tasks = onMain.filter((e) => e.name === "RunTask" && e.dur > 2000 && ms(e.ts) < fcp + 150);
console.log(`observed FCP ${Math.round(fcp)} ms, LCP ${Math.round(m.observedLargestContentfulPaint)} ms; simulated LCP ${lhr.audits["largest-contentful-paint"].displayValue}`);
for (const t of tasks) {
  const kids = onMain.filter((e) => e.ts >= t.ts && e.ts + (e.dur ?? 0) <= t.ts + t.dur && e !== t);
  const sum = {};
  for (const k of kids) {
    let key = null;
    if (k.name === "ParseHTML") key = "ParseHTML";
    else if (k.name === "EvaluateScript" || k.name === "v8.compile" || k.name === "v8.compileModule") key = `script ${String(k.args?.data?.url ?? "").split("/").pop() || "inline"}`;
    else if (k.name === "FunctionCall") key = `call ${String(k.args?.data?.url ?? "").split("/").pop() || "?"}`;
    else if (k.name === "UpdateLayoutTree" || k.name === "RecalculateStyles") key = "Style";
    else if (k.name === "Layout") key = "Layout";
    else if (k.name === "Paint" || k.name === "PrePaint" || k.name === "Layerize") key = "Paint";
    else if (k.name === "ParseAuthorStyleSheet") key = "ParseCSS";
    else if (k.name === "MajorGC" || k.name === "MinorGC" || k.name === "V8.GC_SCAVENGER") key = "GC";
    if (key) sum[key] = (sum[key] ?? 0) + k.dur / 1000;
  }
  const top = Object.entries(sum)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 4)
    .map(([k, v]) => `${k} ${v.toFixed(1)}`)
    .join(" · ");
  console.log(`  ${ms(t.ts).toFixed(0).padStart(5)} ms  +${(t.dur / 1000).toFixed(1).padStart(6)} ms  ${top}`);
}
const paints = onMain.filter((e) => e.name === "Paint" && ms(e.ts) < fcp + 150).map((e) => ms(e.ts).toFixed(0));
console.log(`  paints before FCP+150: ${paints.join(", ")}`);
