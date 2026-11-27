import { expect, test, type Page } from "@playwright/test";

const sizes: [number, number][] = [
  [360, 800],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1280, 800],
  [1440, 900],
  [1920, 1080],
];

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  page.on("pageerror", (e) => errors.push(String(e)));
  return errors;
}

async function walk(page: Page, step = 600) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += step) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(120);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
}

const skipIntro = (page: Page) => page.addInitScript(() => sessionStorage.setItem("slfs-intro", "1"));

for (const [w, h] of sizes) {
  test(`renders cleanly at ${w}x${h}`, async ({ page, browserName }) => {
    const errors = collectErrors(page);
    await page.setViewportSize({ width: w, height: h });
    await skipIntro(page);
    await page.goto("/", { waitUntil: "networkidle" });
    await page.screenshot({ path: `qa/screenshots/${browserName}-${w}x${h}-hero.png` });
    await walk(page);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, "no horizontal overflow").toBeLessThanOrEqual(0);
    // WebKit (2x device pixels) can't capture pages taller than 32,767 px, so full-page shots come from Chromium.
    if (browserName === "chromium") await page.screenshot({ path: `qa/screenshots/${browserName}-${w}x${h}-full.png`, fullPage: true });
    expect(errors, "console errors").toEqual([]);
  });
}

test("no horizontal overflow at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await skipIntro(page);
  await page.goto("/", { waitUntil: "networkidle" });
  await walk(page, 400);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  // Every tap target in the main content is at least 44 px in its smaller dimension (inline text links excluded).
  const small = await page.evaluate(() =>
    Array.from(document.querySelectorAll<HTMLElement>("main button, header button, [role=tab], [role=radio]"))
      .filter((el) => el.offsetParent !== null)
      .map((el) => ({ t: (el.getAttribute("aria-label") || el.textContent || "").trim().slice(0, 30), r: el.getBoundingClientRect() }))
      .filter((x) => x.r.width > 0 && Math.min(x.r.width, x.r.height) < 43.5)
      .map((x) => `${x.t} ${Math.round(x.r.width)}x${Math.round(x.r.height)}`),
  );
  expect(small, "tap targets under 44px").toEqual([]);
});

test("mobile menu survives 20 rapid toggles and restores scroll", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await skipIntro(page);
  await page.goto("/", { waitUntil: "networkidle" });
  await page.evaluate(() => window.scrollTo(0, 1600));
  await page.waitForTimeout(400);
  // The pill hides on a fast scroll down; a small scroll up brings it back, as for a real user.
  await page.mouse.move(200, 400);
  await page.mouse.wheel(0, -160);
  await page.waitForTimeout(900);
  const before = await page.evaluate(() => window.scrollY);
  const btn = page.locator('button[aria-controls="mobile-menu-panel"]');
  for (let i = 0; i < 20; i++) await btn.click({ delay: 0, force: true });
  await page.waitForTimeout(900);
  await expect(btn).toHaveAttribute("aria-expanded", "false");
  const state = await page.evaluate(() => ({
    y: window.scrollY,
    overflow: document.documentElement.style.overflow,
    menu: document.documentElement.dataset.menu ?? "",
    stopped: document.documentElement.classList.contains("lenis-stopped"),
  }));
  expect(Math.abs(state.y - before)).toBeLessThan(4);
  expect(state.overflow).toBe("");
  expect(state.menu).toBe("");
  expect(state.stopped).toBe(false);
  // Open once more: focus moves into the sheet, Escape closes it and returns focus.
  await btn.click();
  await page.waitForTimeout(500);
  const inside = await page.evaluate(() => !!document.activeElement?.closest("#mobile-menu-panel"));
  expect(inside).toBe(true);
  await page.keyboard.press("Escape");
  await page.waitForTimeout(500);
  await expect(btn).toHaveAttribute("aria-expanded", "false");
  await expect(btn).toBeFocused();
});

test("menu link closes the sheet, then scrolls to its section", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await skipIntro(page);
  await page.goto("/", { waitUntil: "networkidle" });
  await page.locator('button[aria-controls="mobile-menu-panel"]').click();
  await page.waitForTimeout(500);
  await page.locator('#mobile-menu-panel a[href="#fire-classes"]').click();
  await page.waitForTimeout(2200);
  const top = await page.evaluate(() => document.getElementById("fire-classes")!.getBoundingClientRect().top);
  expect(Math.abs(top - 84)).toBeLessThan(30);
});

test("nav glass matches the section underneath at every boundary", async ({ page, browserName }) => {
  test.skip(browserName !== "chromium", "theme logic is engine-independent");
  await page.setViewportSize({ width: 1440, height: 900 });
  await skipIntro(page);
  await page.goto("/", { waitUntil: "networkidle" });
  const sections = await page.evaluate(() =>
    Array.from(document.querySelectorAll<HTMLElement>("[data-nav-theme]")).map((el) => ({
      top: el.getBoundingClientRect().top + window.scrollY,
      height: el.offsetHeight,
      theme: el.dataset.navTheme!,
      id: el.id || el.tagName.toLowerCase(),
    })),
  );
  for (const s of sections) {
    if (s.height < 120) continue;
    await page.evaluate((y) => window.scrollTo(0, y), Math.round(s.top + 60));
    await page.waitForTimeout(450);
    const cls = await page.locator('nav[aria-label="Main"]').getAttribute("class");
    expect(cls, `nav theme over ${s.id}`).toContain(s.theme === "dark" ? "glass-dark" : "glass-light");
  }
});

test("keyboard: skip link, visible focus, tabs, explorer, FAQ", async ({ page, browserName }) => {
  // WebKit follows Safari's default, where Tab skips links; keyboard checks run in Chromium.
  test.skip(browserName === "webkit", "Safari tabs past links by default");
  await page.setViewportSize({ width: 1440, height: 900 });
  await skipIntro(page);
  await page.goto("/", { waitUntil: "networkidle" });
  await page.keyboard.press("Tab");
  await expect(page.locator('a[href="#main"]')).toBeFocused();
  await page.keyboard.press("Tab");
  const outline = await page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle);
  expect(outline).not.toBe("none");
  // Explorer: arrow keys move between classes
  const tabA = page.locator("#fc-tab-A");
  await tabA.focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("#fc-tab-B")).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("#fc-tab-B")).toBeFocused();
  // Systems: arrow keys
  await page.locator("#tab-hydrant").focus();
  await page.keyboard.press("ArrowDown");
  await expect(page.locator("#tab-alarm")).toHaveAttribute("aria-selected", "true");
  // FAQ: Enter toggles
  const q = page.locator("#faq-q-refill");
  await q.focus();
  await page.keyboard.press("Enter");
  await expect(q).toHaveAttribute("aria-expanded", "true");
});

test("reduced motion: no smoothing, no particles, static set pieces", async ({ browser }) => {
  const ctx = await browser.newContext({ reducedMotion: "reduce", viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const errors = collectErrors(page);
  await page.goto("/", { waitUntil: "networkidle" });
  await page.waitForTimeout(1500);
  const state = await page.evaluate(() => ({
    lenis: document.documentElement.classList.contains("lenis"),
    canvas: !!document.querySelector("#top canvas"),
    pinVisible: getComputedStyle(document.querySelector(".process-pin")!).display !== "none",
  }));
  expect(state.lenis).toBe(false);
  expect(state.canvas).toBe(false);
  expect(state.pinVisible).toBe(false);
  await walk(page);
  await page.screenshot({ path: "qa/screenshots/reduced-motion-full.png", fullPage: true });
  expect(errors).toEqual([]);
  await ctx.close();
});

test("WhatsApp links are prefilled and phone links dial", async ({ page }) => {
  await skipIntro(page);
  await page.goto("/", { waitUntil: "networkidle" });
  const wa = await page.locator('a[href^="https://wa.me/"]').evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
  expect(wa.length).toBeGreaterThan(4);
  for (const href of wa) expect(href).toMatch(/^https:\/\/wa\.me\/91\d{10}\?text=/);
  const tel = await page.locator('a[href^="tel:"]').evaluateAll((as) => as.map((a) => a.getAttribute("href")));
  expect(tel).toContain("tel:+919949424010");
  expect(tel).toContain("tel:101");
  expect(tel).toContain("tel:112");
});
