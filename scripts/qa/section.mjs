#!/usr/bin/env node
/** Screenshot one section after scrolling to it: node scripts/qa/section.mjs <out.png> <#id> [w] [h] [offset] */
import { chromium } from "@playwright/test";
const [out, sel, w = "1440", h = "900", off = "0"] = process.argv.slice(2);
const b = await chromium.launch();
const ctx = await b.newContext({ viewport: { width: +w, height: +h } });
const p = await ctx.newPage();
await p.addInitScript(() => sessionStorage.setItem("slfs-intro", "1"));
await p.goto(process.env.BASE_URL ?? "http://localhost:3200", { waitUntil: "networkidle" });
const y = await p.evaluate(([s, o]) => document.querySelector(s).getBoundingClientRect().top + window.scrollY + Number(o), [sel, off]);
for (let t = 0; t <= y; t += 500) { await p.evaluate((v) => window.scrollTo(0, v), t); await p.waitForTimeout(80); }
await p.evaluate((v) => window.scrollTo(0, v), y);
await p.waitForTimeout(2200);
await p.screenshot({ path: out });
await b.close();
