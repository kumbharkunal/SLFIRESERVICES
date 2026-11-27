#!/usr/bin/env node
/**
 * Lighthouse, mobile + desktop.
 *   node scripts/qa/lighthouse.mjs [url] [--runs 2]
 * Reports go to qa/reports/<form>-<timestamp>.html; a summary prints to the console.
 * Uses the locally installed Chrome (chrome-launcher).
 */
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";
import { mkdir, writeFile } from "node:fs/promises";

const url = process.argv[2] && !process.argv[2].startsWith("--") ? process.argv[2] : "http://localhost:3200";
const runsIdx = process.argv.indexOf("--runs");
const runs = runsIdx > -1 ? Number(process.argv[runsIdx + 1]) : 1;
await mkdir("qa/reports", { recursive: true });

const chrome = await chromeLauncher.launch({ chromeFlags: ["--headless=new", "--no-sandbox", ...(process.env.LH_FLAGS ?? "").split(" ").filter(Boolean)] });
const results = [];
for (const form of ["mobile", "desktop"]) {
  for (let r = 0; r < runs; r++) {
    const flags = {
      port: chrome.port,
      output: "html",
      logLevel: "error",
      onlyCategories: ["performance", "accessibility", "best-practices", "seo"],
      ...(form === "desktop"
        ? { formFactor: "desktop", screenEmulation: { mobile: false, width: 1350, height: 940, deviceScaleFactor: 1, disabled: false }, throttlingMethod: "simulate", throttling: { rttMs: 40, throughputKbps: 10240, cpuSlowdownMultiplier: 1 } }
        : { formFactor: "mobile" }),
    };
    const res = await lighthouse(url, flags);
    const lhr = res.lhr;
    const a = lhr.audits;
    const row = {
      form,
      run: r + 1,
      perf: Math.round(lhr.categories.performance.score * 100),
      a11y: Math.round(lhr.categories.accessibility.score * 100),
      bp: Math.round(lhr.categories["best-practices"].score * 100),
      seo: Math.round(lhr.categories.seo.score * 100),
      FCP: a["first-contentful-paint"].displayValue,
      LCP: a["largest-contentful-paint"].displayValue,
      TBT: a["total-blocking-time"].displayValue,
      CLS: a["cumulative-layout-shift"].displayValue,
      SI: a["speed-index"].displayValue,
    };
    results.push(row);
    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    await writeFile(`qa/reports/${form}-${stamp}.html`, res.report);
    // Total JS transferred (first load).
    const js = (a["network-requests"]?.details?.items ?? [])
      .filter((i) => i.resourceType === "Script")
      .reduce((s, i) => s + (i.transferSize || 0), 0);
    row.JS_kB = Math.round(js / 1024);
    const lcpEl = a["largest-contentful-paint-element"]?.details?.items?.[0]?.items?.[0]?.node?.snippet;
    if (r === 0) console.log(`${form} LCP element:`, lcpEl);
    const failing = Object.values(a).filter((x) => x.score !== null && x.score < 0.9 && x.scoreDisplayMode === "binary");
    if (failing.length && r === 0) {
      console.log(`${form} failing binary audits:`, failing.map((x) => x.id).join(", "));
      for (const f of failing) {
        for (const it of (f.details?.items ?? []).slice(0, 5)) {
          const snip = it.node?.snippet ?? it.source?.url ?? "";
          if (snip) console.log(`   ${f.id}: ${String(snip).slice(0, 200)}`);
        }
      }
    }
  }
}
await chrome.kill();
console.table(results);
