# PROGRESS — SL Fire Service demo

Approved plan: kept in Claude Code's local plans folder (file `pasted-content-id-2c1d-sl-happy-canyon-…md`). Its contents are mirrored across DESIGN.md, research/ and this checklist.

**Resuming from here?** Read this file, then DESIGN.md, then `src/content/site.ts`. Commit after every milestone.

Live: https://slfireservices.vercel.app (noindex) · Repo: https://github.com/kumbharkunal/SLFIRESERVICES (`main`)

## Decisions (Kunal, 26 Nov 2026)
- Download the full logo and 3 real photos. Done for the logo and 2 photos; the office photo is pending (needs Chrome).
- Show the client-claimed "35+ projects" and "9 services" behind `flags.showClaimedStats`.
- Lead with systems (hydrants, alarms, pipelines), then equipment. Never say "manufacture"; never present Greatex as their brand.
- Skills: update the outdated ones plus impeccable only. Done. gstack routing stays on; don't remove duplicate skills.

## Checklist

### Setup
- [x] Skills updated: 23 via `npx skills update`; impeccable 4.11.1 with no hook
- [x] Downloads: `references/downloaded/` (logo 816×499; IndiaMART fabrication 1152×864 and equipment 1000×750)
- [ ] Office photo from Google Maps "By owner": **pending**, needs Chrome connected (slot `work-office` stays hidden)
- [x] research/client.md, research/competitors.md, DESIGN.md
- [x] Scaffold, image pipeline (`scripts/images.mjs`) with placeholders, IMAGE_PROMPTS.md
- [x] git + pushes to `main` (never force-pushed)

### Build
- [x] Shell: Lenis on gsap.ticker, nav pill (dark/light by hit-testing), mobile sheet, scrollbar, progress line, WhatsApp FAB, cursor glow
- [x] Brand: traced logo, pictograms, layered Gauge, technical drawings, favicon, share image (`scripts/og.mjs`)
- [x] Sections: Hero, Trust, Systems, Equipment, Fire classes, Process, Sectors, Work, Why, Reviews, FAQ, Contact, Footer
- [x] Motion tiers (`gsap.matchMedia`: desktop, mobile, reduced)
- [x] Mobile pass (320–430 px)
- [x] Fallback font metrics; inline headline font subset (`npm run fonts:hero`)
- [x] robots.txt (crawl allowed, page noindex) and sitemap.xml
- [x] Copy: banned/slop phrases scan clean; range dashes written as words; no repeated sentences (audit)
- [ ] impeccable critique (optional; the jury round covered the visible issues)

### QA
- [x] Playwright (`tests/qa.spec.ts`): Chromium + WebKit, 7 viewports, console, overflow, axe, keyboard, menu ×20, nav theme, reduced motion. 26 pass, 2 skipped (WebKit full-page shots over 32,767 px; WebKit Tab skips links)
- [x] axe: 0 violations at 1440 and 390
- [x] Every scroll path lands 84 px clear of the nav (desktop nav early/settled, mobile menu, footer links)
- [x] Lighthouse local and production (see below)
- [x] Jury round (self-score, not independent; evidence in `.jury/`, git-ignored): 6.95 → 7.30 after one fix round. Audit 0 FAIL / 1 WARN (JS 325 KB); all primary hovers move; phone scroll 55 fps at 4× CPU
- [x] Images (28 Nov): Kunal's four AI images in Systems and Why; the work section uses two credited CC BY-SA sample photos from Wikimedia Commons until the client sends project photos (IndiaMART photos removed by Kunal)
- [ ] Still open from the jury: JS under 300 KB; one signage detail for the engineering and Instagram lists; swap the sample work photos for the client's own

### Ship
- [x] Vercel project `slfireservices` (CLI deploys), production public when logged out
- [ ] Git auto-deploys: Kunal must give the Vercel GitHub app access to the repo, then `vercel git connect`
- [ ] Final report

## Performance (production, 28 Nov 2026)
- Lighthouse mobile, `LH_FLAGS=--disable-gpu node scripts/qa/lighthouse.mjs <url> --runs 3`: 100 / 99 / (74 outlier), LCP 1.1–1.7 s, TBT 40–50 ms, CLS 0. Desktop 100 ×3.
- Without `--disable-gpu` this Windows machine's headless Chrome takes 0.4–0.7 s to present its first frame; the scripts finish first, so Lighthouse's model counts them into LCP (3.3 s, perf 91–92). Trace: `node scripts/qa/lh-trace.mjs <url>`.
- Real 4× CPU + slow 4G (`scripts/qa/lh-applied.mjs`): perf 61–70, TBT 1.5–1.8 s. Main costs: hydration of the whole page and the GSAP + Motion bundles (`scripts/qa/lh-tasks.mjs`).
- Initial JS 291 KB gzipped (budget was 180): React + Next 135, GSAP 50, Motion 48, app + Lenis 58.
- Next levers if needed: Suspense-chunked hydration of below-fold sections; load Motion only for the menu and FAQ; GSAP plugins on demand only.

## Notes
- Next 16.4.6 template: `cacheComponents` and `partialPrefetching` are on. `page.tsx` exports `ensureStatic = "navigation"`. Don't use `new Date()` in server components.
- Tailwind runs through the `@tailwindcss/turbopack` loader (template default).
- Below-fold sections are wrapped in `<Defer>` (content-visibility); keep its `m`/`d` heights roughly in sync if a section changes a lot.
- Nav offset lives in one place: `section[id] { scroll-margin-top: 84px }` (Lenis honours it).
- WebSearch tool errors in this environment. Use Chrome or curl instead.
