# SL Fire Service — homepage demo

This is a demo homepage for **SL Fire Service** (Abbigere, Bengaluru), a fire-protection company. It covers hydrant systems, fire alarms and pipelines, plus the equipment that goes with them.

The concept is **"Pressure Checked"**: a code-drawn pressure gauge acts as the brand's instrument, fire-equipment signage acts as the wayfinding, and embers cool into a warm-white page.

- **Production:** https://slfireservices.vercel.app (set to noindex until the client approves)
- **Design system:** [DESIGN.md](DESIGN.md)
- **Research:** [research/client.md](research/client.md) · [research/competitors.md](research/competitors.md)
- **Images to generate:** [IMAGE_PROMPTS.md](IMAGE_PROMPTS.md)
- **Build checklist:** [PROGRESS.md](PROGRESS.md)

## Stack
Next.js 16 (App Router, TypeScript strict, Cache Components, static), Tailwind CSS 4, GSAP 3.15 (ScrollTrigger, SplitText, DrawSVG, MorphSVG, CustomEase) via `@gsap/react`, Motion 14, Lenis, Phosphor icons. QA uses Playwright, axe and Lighthouse.

## Scripts
```bash
npm run dev          # image pipeline, then next dev
npm run build        # image pipeline, then next build (static)
npm run images       # turn dropped-in PNGs into right-sized WebP + AVIF (also writes placeholders)
npm run test:e2e     # Playwright QA (Chromium + WebKit)
npm run lighthouse   # Lighthouse mobile + desktop against a running server
npm run fonts:hero   # rebuild the inline headline font (src/app/hero-font.css)
node scripts/og.mjs  # re-capture the share image from a running production build
```
On a Windows machine, run Lighthouse as `LH_FLAGS=--disable-gpu npm run lighthouse -- <url>`. Headless Chrome there is slow to show its first frame, which skews LCP.

## Editing content
- **Every business fact** (phones, address, hours, services, equipment, reviews) lives in `src/content/site.ts`. Unverified items carry `TODO` / `CONFLICT` / `CLIENT-CLAIM` comments.
- **Flags** in the same file:
  - `noindex`
  - `showClaimedStats`
  - `showReviews`
  - `facebookUrl` (empty hides the icon)
  - `showModularInExplorer`
- **Fire-class guidance** is in `src/content/fire-classes.ts` and the FAQ in `src/content/faq.ts`. Both carry their standards sources in comments and need client review.

## Images
To add an image:
1. Drop a PNG or JPEG at the slot's path (see IMAGE_PROMPTS.md).
2. Run `npm run images`, or just push; the script also runs before `build`.

The script crops each image to the slot's ratio around its focal point, then writes WebP and AVIF versions with a content hash in the name, so a swapped image always gets a fresh URL. Slots without a source image show a brand-tinted placeholder.
