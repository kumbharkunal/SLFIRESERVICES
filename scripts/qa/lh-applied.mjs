#!/usr/bin/env node
/**
 * Mobile Lighthouse with *applied* throttling (real 150 ms RTT, 1.6 Mbps, 4x CPU in the browser), so the numbers
 * are what a slow phone observes rather than a simulation: node scripts/qa/lh-applied.mjs <url> [runs=3]
 */
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";
const url = process.argv[2] ?? "http://localhost:3200";
const runs = Number(process.argv[3] ?? 3);
for (let r = 1; r <= runs; r++) {
  const chrome = await chromeLauncher.launch({ chromeFlags: ["--headless=new", "--no-sandbox"] });
  const { lhr } = await lighthouse(url, {
    port: chrome.port,
    logLevel: "error",
    onlyCategories: ["performance"],
    formFactor: "mobile",
    throttlingMethod: "devtools",
    throttling: { requestLatencyMs: 150 * 3.75, downloadThroughputKbps: 1.6 * 1024 * 0.9, uploadThroughputKbps: 750 * 0.9, cpuSlowdownMultiplier: 4 },
  });
  await chrome.kill();
  const a = lhr.audits;
  console.log(`#${r} perf ${Math.round(lhr.categories.performance.score * 100)}  FCP ${a["first-contentful-paint"].displayValue}  LCP ${a["largest-contentful-paint"].displayValue}  TBT ${a["total-blocking-time"].displayValue}  CLS ${a["cumulative-layout-shift"].displayValue}  SI ${a["speed-index"].displayValue}`);
  if (process.argv.includes("--detail")) {
    const name = (u) => String(u).split("/").pop().slice(0, 28) || "(none)";
    console.log("   long tasks:", (a["long-tasks"]?.details?.items ?? []).slice(0, 12).map((t) => `${Math.round(t.startTime)}+${Math.round(t.duration)} ${name(t.url)}`).join(" | "));
    console.log("   bootup:", (a["bootup-time"]?.details?.items ?? []).slice(0, 8).map((i) => `${name(i.url)} ${Math.round(i.total)}ms (script ${Math.round(i.scripting)})`).join(" | "));
    console.log("   main thread:", (a["mainthread-work-breakdown"]?.details?.items ?? []).slice(0, 7).map((i) => `${i.groupLabel} ${Math.round(i.duration)}`).join(", "));
  }
}
