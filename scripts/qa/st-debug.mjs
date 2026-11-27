import { chromium } from "@playwright/test";
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
p.on("console", (m) => m.type() === "error" && console.log("console error:", m.text().slice(0, 200)));
await p.addInitScript(() => sessionStorage.setItem("slfs-intro", "1"));
await p.goto((process.env.BASE_URL ?? "http://localhost:3100") + "/?debug=1", { waitUntil: "networkidle" });
const dump = async (label) => {
  const r = await p.evaluate(() => {
    const ST = window.__ST;
    const all = ST.getAll();
    const theme = all.filter((t) => t.trigger?.dataset?.navTheme);
    return {
      total: all.length,
      themeCount: theme.length,
      connected: theme.filter((t) => t.trigger.isConnected).length,
      sample: theme.slice(0, 5).map((t) => ({ id: t.trigger.id || t.trigger.tagName, s: Math.round(t.start), e: Math.round(t.end), active: t.isActive, conn: t.trigger.isConnected })),
      nav: document.querySelector('nav[aria-label="Main"]').className.includes("glass-light") ? "light" : "dark",
      y: window.scrollY,
    };
  });
  console.log(label, JSON.stringify(r));
};
await dump("t0");
await p.waitForTimeout(1500);
await dump("t+1.5s");
await p.evaluate(() => window.scrollTo(0, 1500));
await p.waitForTimeout(600);
await dump("at 1500");
await b.close();
