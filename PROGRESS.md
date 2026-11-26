# PROGRESS — SL Fire Service demo

Approved plan: kept in Claude Code's local plans folder (file `pasted-content-id-2c1d-sl-happy-canyon-…md`). Its contents are mirrored across DESIGN.md, research/ and this checklist.

**Resuming from here?** Read this file, then DESIGN.md, then `src/content/site.ts`. Commit after every milestone.

## Decisions (Kunal, 26 Nov 2026)
- Download the full logo and 3 real photos. Done for the logo and 2 photos; the office photo is pending (needs Chrome).
- Show the client-claimed "35+ projects" and "9 services" behind `flags.showClaimedStats`.
- Lead with systems (hydrants, alarms, pipelines), then equipment. Never say "manufacture"; never present Greatex as their brand.
- Skills: update the outdated ones plus impeccable only. Done. gstack routing stays on; don't remove duplicate skills.

## Checklist

### Setup
- [x] Skills updated: 23 via `npx skills update`; impeccable 4.11.1 with no hook
- [x] Downloads: `references/downloaded/` (logo 816×499; IndiaMART fabrication 1152×864 and equipment 1000×750)
- [ ] Office photo from Google Maps "By owner": **pending**, needs Chrome connected
- [x] research/client.md, research/competitors.md
- [x] DESIGN.md
- [x] Scaffold: Next 16.4.6, Tailwind 4.3.5, fonts, tokens, `site.ts`, `fire-classes.ts`, `faq.ts`
- [x] Image pipeline (`scripts/images.mjs`) and placeholders; IMAGE_PROMPTS.md
- [ ] git init and first push to `main`

### Build
- [ ] Shell: Lenis + gsap.ticker, nav pill (dark/light), mobile sheet, scrollbar, progress line, WhatsApp FAB, cursor glow
- [ ] Brand pieces: logo trace (or best PNG), pictograms, Gauge, technical drawings, favicon + OG
- [ ] Sections:
  - [ ] Hero
  - [ ] Trust
  - [ ] Systems
  - [ ] Equipment
  - [ ] Fire classes
  - [ ] Process
  - [ ] Sectors
  - [ ] Work
  - [ ] Why
  - [ ] Reviews
  - [ ] FAQ
  - [ ] Contact
  - [ ] Footer
- [ ] Motion pass (`gsap.matchMedia`: desktop, mobile, reduced)
- [ ] Mobile pass (320–430 px)
- [ ] Polish pass (impeccable, review-animations, stop-slop)
- [ ] Fallback font metrics (next/font has none for Big Shoulders or Atkinson Next), to protect CLS

### QA
- [ ] Playwright: Chromium + WebKit, 7 viewports, console, overflow, axe, keyboard, menu ×20, nav theme, reduced motion
- [ ] Lighthouse: mobile and desktop
- [ ] /build-check (gstack) and jury round, then fixes

### Ship
- [ ] Vercel project `slfireservices` linked to GitHub, production deploy, logged-out check, Lighthouse on production
- [ ] Final report

## Notes
- Next 16.4.6 template: `cacheComponents` and `partialPrefetching` are on. `page.tsx` exports `ensureStatic = "navigation"`. Don't use `new Date()` in server components.
- Tailwind runs through the `@tailwindcss/turbopack` loader (template default).
- WebSearch tool errors in this environment. Use Chrome or curl instead.
