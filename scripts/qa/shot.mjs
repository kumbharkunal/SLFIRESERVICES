#!/usr/bin/env node
/**
* Quick visual check: node scripts/qa/shot.mjs --url <url> --out <dir> [--sizes 1440x900,390x844] [--scroll 0,900] [--engine chromium|webkit]
 *   [--wait ms] [--full] [--reduced] [--menu] [--seen]
 * Writes one PNG per size × scroll position. Logs console errors.
 */
import { chromium, webkit } from "@playwright/test";
import { mkdir } from "node:fs/promises";
import path from "node:path";

const arg = (name, def) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > -1 ? process.argv[i + 1] : def;
};
const url = arg("url", "http://localhost:3100");
const out = arg("out", "qa/screenshots");
const flag = (name) => process.argv.includes(`--${name}`);
const sizes = arg("sizes", "1440x900,390x844").split(",").map((s) => s.split("x").map(Number));
const scrolls = arg("scroll", "0").split(",").map(Number);
const engine = arg("engine", "chromium") === "webkit" ? webkit : chromium;
const wait = Number(arg("wait", "1600"));
await mkdir(out, { recursive: true });

const browser = await engine.launch();
for (const [w, h] of sizes) {
  const ctx = await browser.newContext({
    viewport: { width: w, height: h },
    deviceScaleFactor: 1,
    reducedMotion: flag("reduced") ? "reduce" : "no-preference",
    hasTouch: w < 1024,
    isMobile: w < 1024 && arg("engine", "chromium") === "chromium",
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(String(e)));
  if (flag("seen")) await page.addInitScript(() => sessionStorage.setItem("slfs-intro", "1"));
  await page.goto(url, { waitUntil: "networkidle" });
  await page.waitForTimeout(wait);
  // --tour N: walk the page in steps of N × viewport height (scroll-triggered reveals fire on the way).
  const tour = Number(arg("tour", "0"));
  if (tour > 0) {
    const total = await page.evaluate(() => document.documentElement.scrollHeight);
    let y = 0;
    let n = 0;
    while (y < total) {
      await page.mouse.wheel(0, 0);
      await page.evaluate((top) => window.scrollTo(0, top), y);
      await page.waitForTimeout(Number(arg("step-wait", "1100")));
      const file = path.join(out, `${w}x${h}-tour-${String(n).padStart(2, "0")}.png`);
      await page.screenshot({ path: file });
      console.log("shot", file, "y=", y);
      y += Math.round(h * tour);
      n++;
      const now = await page.evaluate(() => document.documentElement.scrollHeight);
      if (now > total) await page.waitForTimeout(0);
    }
  }
  for (const y of tour > 0 ? [] : scrolls) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(y ? 1300 : 200);
    if (flag("menu") && w < 1024) {
      await page.click('button[aria-controls="mobile-menu-panel"]');
      await page.waitForTimeout(900);
    }
    const file = path.join(out, `${w}x${h}-y${y}${flag("menu") ? "-menu" : ""}.png`);
    await page.screenshot({ path: file, fullPage: flag("full") });
    console.log("shot", file);
  }
  if (errors.length) console.log(`console errors @${w}x${h}:`, errors.slice(0, 8));
  await ctx.close();
}
await browser.close();
