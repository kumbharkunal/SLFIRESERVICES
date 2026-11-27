#!/usr/bin/env node
/**
 * Share image (WhatsApp / social link previews): node scripts/og.mjs [url=http://localhost:3200]
 * Captures the real hero at 1920×1008 (the 1.91:1 share ratio) once fonts and the gauge have settled,
 * downsizes it to 1200×630 and writes src/app/opengraph-image.jpg + twitter-image.jpg (Next adds the tags).
 * Re-run against a production build (`npm run build && npm start`) after changing the hero.
 */
import { chromium } from "@playwright/test";
import sharp from "sharp";
import { writeFile } from "node:fs/promises";
import path from "node:path";

const url = process.argv[2] ?? "http://localhost:3200";
const root = path.resolve(import.meta.dirname, "..");
const alt = "SL Fire Service: Ready before the first spark. Hydrant systems, fire alarms and extinguishers in Bengaluru.";

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1008 }, deviceScaleFactor: 1 });
await page.addInitScript(() => sessionStorage.setItem("slfs-intro", "1")); // settled state, no intro sweep
await page.goto(url, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(2500); // embers drifting, every font in
const png = await page.screenshot({ clip: { x: 0, y: 0, width: 1920, height: 1008 } });
await browser.close();

const jpg = await sharp(png).resize(1200, 630, { kernel: "lanczos3" }).jpeg({ quality: 84, mozjpeg: true }).toBuffer();
for (const name of ["opengraph-image", "twitter-image"]) {
  await writeFile(path.join(root, "src/app", `${name}.jpg`), jpg);
  await writeFile(path.join(root, "src/app", `${name}.alt.txt`), alt);
}
console.log(`share image: 1200×630, ${(jpg.length / 1024).toFixed(0)} KB → src/app/opengraph-image.jpg, twitter-image.jpg`);
