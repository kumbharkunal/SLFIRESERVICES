#!/usr/bin/env node
/**
 * Repeated mobile Lighthouse runs with the details needed to explain an outlier:
 *   node scripts/qa/lh-runs.mjs <url> [runs=5]
 * Prints, per run: score, LCP/TBT/SI, the LCP element, long tasks (simulated) and the main-thread breakdown.
 */
import lighthouse from "lighthouse";
import * as chromeLauncher from "chrome-launcher";

const url = process.argv[2] ?? "http://localhost:3200";
const runs = Number(process.argv[3] ?? 5);

const findNode = (details) => {
  // LH 13 moved the LCP element into the breakdown insight; older builds keep the classic audit.
  const stack = [details];
  while (stack.length) {
    const d = stack.pop();
    if (!d || typeof d !== "object") continue;
    if (d.type === "node" && d.snippet) return d.snippet;
    for (const v of Object.values(d)) if (v && typeof v === "object") stack.push(v);
  }
  return undefined;
};

for (let r = 1; r <= runs; r++) {
  const chrome = await chromeLauncher.launch({ chromeFlags: ["--headless=new", "--no-sandbox", ...(process.env.LH_FLAGS ?? "").split(" ").filter(Boolean)] });
  const { lhr } = await lighthouse(url, { port: chrome.port, logLevel: "error", onlyCategories: ["performance"], formFactor: "mobile" });
  await chrome.kill();
  const a = lhr.audits;
  const lcpNode =
    findNode(a["lcp-breakdown-insight"]?.details) ?? findNode(a["largest-contentful-paint-element"]?.details) ?? "(none found)";
  console.log(
    `\n#${r} perf ${Math.round(lhr.categories.performance.score * 100)}  FCP ${a["first-contentful-paint"].displayValue}  LCP ${a["largest-contentful-paint"].displayValue}  TBT ${a["total-blocking-time"].displayValue}  SI ${a["speed-index"].displayValue}`,
  );
  console.log(`   LCP element: ${String(lcpNode).slice(0, 140)}`);
  const tasks = (a["long-tasks"]?.details?.items ?? []).slice(0, 6);
  console.log(`   long tasks: ${tasks.map((t) => `${Math.round(t.startTime)}+${Math.round(t.duration)} ${String(t.url).split("/").pop().slice(0, 24)}`).join(" | ")}`);
  const mt = (a["mainthread-work-breakdown"]?.details?.items ?? []).slice(0, 5);
  console.log(`   main thread: ${mt.map((i) => `${i.groupLabel} ${Math.round(i.duration)}`).join(", ")}`);
  // Observed (unthrottled) order of events: did the stylesheet land after the scripts?
  const m = a.metrics?.details?.items?.[0] ?? {};
  const reqs = a["network-requests"]?.details?.items ?? [];
  const end = (pred) => reqs.filter(pred).map((q) => Math.round(q.networkEndTime));
  const css = end((q) => q.resourceType === "Stylesheet");
  const js = end((q) => q.resourceType === "Script");
  console.log(
    `   observed: FCP ${Math.round(m.observedFirstContentfulPaint)} LCP ${Math.round(m.observedLargestContentfulPaint)} | css end ${css.join("/")} | js end ${Math.min(...js)}–${Math.max(...js)} (${js.length})`,
  );
}
