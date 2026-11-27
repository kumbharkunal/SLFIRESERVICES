import { chromium } from "@playwright/test";
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
p.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") console.log(`[${m.type()}]`, m.text().slice(0, 1800)); });
await p.goto(process.env.BASE_URL ?? "http://localhost:3100", { waitUntil: "networkidle" });
await p.waitForTimeout(2500);
await b.close();
