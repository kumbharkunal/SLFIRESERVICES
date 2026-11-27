import { chromium } from "@playwright/test";
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
await p.goto(process.env.BASE_URL ?? "http://localhost:3200", { waitUntil: "networkidle" });
const r = await p.evaluate(() => {
  const all = document.querySelectorAll("*").length;
  const per = {};
  document.querySelectorAll("main > *, body > footer, header").forEach((s) => (per[s.id || s.tagName.toLowerCase() + (s.getAttribute("aria-label") ? ":" + s.getAttribute("aria-label") : "")] = s.querySelectorAll("*").length));
  const svgNodes = Array.from(document.querySelectorAll("svg")).reduce((n, s) => n + s.querySelectorAll("*").length + 1, 0);
  return { all, svgNodes, per };
});
console.log(JSON.stringify(r, null, 1));
await b.close();
