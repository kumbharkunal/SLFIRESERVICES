import { chromium } from "@playwright/test";
const out = process.argv[2];
const b = await chromium.launch();
// Desktop: wheel-scroll into the Systems section (light) and capture the nav theme
let ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
let p = await ctx.newPage();
await p.addInitScript(() => sessionStorage.setItem("slfs-intro", "1"));
await p.goto("http://localhost:3100", { waitUntil: "networkidle" });
await p.waitForTimeout(1500);
await p.mouse.move(700, 450);
for (let i = 0; i < 12; i++) { await p.mouse.wheel(0, 120); await p.waitForTimeout(90); }
await p.waitForTimeout(1200);
await p.screenshot({ path: `${out}/desk-nav-light.png`, clip: { x: 0, y: 0, width: 1440, height: 240 } });
const navTheme = await p.evaluate(() => document.querySelector('nav[aria-label="Main"]')?.className.includes("glass-light"));
console.log("desktop nav light glass over light section:", navTheme);
// scroll up a bit: nav should be visible
for (let i = 0; i < 3; i++) { await p.mouse.wheel(0, -120); await p.waitForTimeout(90); }
await p.waitForTimeout(800);
await ctx.close();
// Mobile: open the menu
ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
p = await ctx.newPage();
await p.addInitScript(() => sessionStorage.setItem("slfs-intro", "1"));
await p.goto("http://localhost:3100", { waitUntil: "networkidle" });
await p.waitForTimeout(1500);
await p.tap('button[aria-controls="mobile-menu-panel"]');
await p.waitForTimeout(900);
await p.screenshot({ path: `${out}/mobile-menu-open.png` });
const expanded = await p.getAttribute('button[aria-controls="mobile-menu-panel"]', "aria-expanded");
const focused = await p.evaluate(() => document.activeElement?.textContent?.trim().slice(0, 30));
console.log("menu aria-expanded:", expanded, "| focus on:", focused);
await p.keyboard.press("Escape");
await p.waitForTimeout(700);
await p.screenshot({ path: `${out}/mobile-menu-closed.png` });
console.log("after Escape aria-expanded:", await p.getAttribute('button[aria-controls="mobile-menu-panel"]', "aria-expanded"));
await b.close();
