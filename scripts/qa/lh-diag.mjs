#!/usr/bin/env node
/** Lighthouse diagnostics: node scripts/qa/lh-diag.mjs <url> <mobile|desktop> */
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";

const url = process.argv[2] ?? "http://localhost:3200";
const form = process.argv[3] ?? "mobile";
const chrome = await chromeLauncher.launch({ chromeFlags: ["--headless=new", "--no-sandbox"] });
const flags = {
  port: chrome.port,
  logLevel: "error",
  onlyCategories: ["performance"],
  ...(form === "desktop"
    ? { formFactor: "desktop", screenEmulation: { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false }, throttlingMethod: "simulate", throttling: { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1 } }
    : { formFactor: "mobile" }),
};
const { lhr } = await lighthouse(url, flags);
const a = lhr.audits;
console.log("perf", Math.round(lhr.categories.performance.score * 100), "TBT", a["total-blocking-time"].displayValue, "CLS", a["cumulative-layout-shift"].displayValue, "LCP", a["largest-contentful-paint"].displayValue);
console.log("\n— main-thread breakdown");
for (const i of a["mainthread-work-breakdown"].details.items.slice(0, 8)) console.log(`  ${i.groupLabel}: ${Math.round(i.duration)} ms`);
console.log("\n— script bootup (top)");
for (const i of a["bootup-time"].details.items.slice(0, 8)) console.log(`  ${Math.round(i.total)} ms total, ${Math.round(i.scripting)} ms scripting  ${String(i.url).split("/").pop()}`);
console.log("\n— long tasks");
for (const i of (a["long-tasks"]?.details?.items ?? []).slice(0, 10)) console.log(`  ${Math.round(i.startTime)} ms +${Math.round(i.duration)} ms  ${String(i.url).split("/").pop()}`);
console.log("\n— layout shifts");
for (const i of (a["layout-shifts"]?.details?.items ?? []).slice(0, 8)) console.log(`  score ${i.score?.toFixed?.(4)}  ${i.node?.snippet?.slice(0, 160) ?? ""}`);
console.log("\n— LCP element:", a["largest-contentful-paint-element"]?.details?.items?.[0]?.items?.[0]?.node?.snippet?.slice(0, 160));
await chrome.kill();
