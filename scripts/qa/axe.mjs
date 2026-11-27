#!/usr/bin/env node
/** axe-core scan (WCAG 2.2 AA) at a desktop and a mobile size: node scripts/qa/axe.mjs [url] */
import AxeBuilder from "@axe-core/playwright";
import { chromium } from "@playwright/test";

const url = process.argv[2] ?? "http://localhost:3200";
const browser = await chromium.launch();
let worst = 0;
for (const [w, h] of [
  [1440, 900],
  [390, 844],
]) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce" });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: "networkidle" });
  // Reveal everything (reduced motion keeps animations short) so contrast is measured on final colours.
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 500) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(800);
  const res = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa", "best-practice"]).analyze();
  console.log(`\n=== ${w}x${h}: ${res.violations.length} violations ===`);
  for (const v of res.violations) {
    worst = Math.max(worst, v.impact === "critical" ? 3 : v.impact === "serious" ? 2 : 1);
    console.log(`- [${v.impact}] ${v.id}: ${v.help} (${v.nodes.length})`);
    for (const n of v.nodes.slice(0, 6)) {
      console.log(`    ${n.target.join(" ")}  ${n.any?.[0]?.message ?? n.failureSummary?.split("\n")[1] ?? ""}`.slice(0, 260));
    }
  }
  await ctx.close();
}
await browser.close();
process.exitCode = worst >= 2 ? 1 : 0;
