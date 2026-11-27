#!/usr/bin/env node
/** Debug: walk the page like a user and log the nav theme vs the section under it. */
import { chromium } from "@playwright/test";
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
await p.addInitScript(() => sessionStorage.setItem("slfs-intro", "1"));
await p.goto(process.env.BASE_URL ?? "http://localhost:3200", { waitUntil: "networkidle" });
await p.waitForTimeout(1500);
const total = await p.evaluate(() => document.documentElement.scrollHeight);
const bad = [];
for (let y = 0; y < total - 900; y += 500) {
  await p.evaluate((v) => window.scrollTo(0, v), y);
  await p.waitForTimeout(160);
  const r = await p.evaluate(() => {
    const nav = document.querySelector('nav[aria-label="Main"]');
    const theme = nav.className.includes("glass-light") ? "light" : "dark";
    const el = document.elementsFromPoint(720, 40).find((e) => e.closest("[data-nav-theme]") && !e.closest("header"));
    const sec = el?.closest("[data-nav-theme]");
    return { theme, under: sec?.dataset.navTheme, id: sec?.id || sec?.tagName };
  });
  if (r.theme !== r.under) bad.push({ y, ...r });
}
await p.waitForTimeout(1200);
const settled = await p.evaluate(() => document.querySelector('nav[aria-label="Main"]').className.includes("glass-light") ? "light" : "dark");
console.log("mismatches while scrolling (160ms after each step):", bad.length ? bad : "none");
console.log("settled at bottom:", settled);
await b.close();
