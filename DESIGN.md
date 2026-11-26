# DESIGN.md — SL Fire Service · "Pressure Checked"

**The idea:** the site works like the equipment it sells. It is an **instrument** (a pressure gauge that always settles to READY) plus a **signage system** (fire-equipment signs, spec labels, inspection tags).

**Two worlds:**
- **Heat:** warm soot lit by ember light. Used for the hero and the set pieces.
- **Safe:** warm white with crisp red and amber. Used for most content.

Fire only ever appears under control.

## 1. Colour

### Sampled from the logo (`references/logo.jpg`, k-means + band medians)
| Token | Hex | Sampled from | Use |
|---|---|---|---|
| `red` | `#E64106` | Base of "SL" | Primary CTA fill (white label ≥ 18.7 px bold), sign tiles, large display highlights, pictograms |
| `orange` | `#F48A09` | Gradient midpoint | Gradient stop only |
| `amber` | `#F89908` | Flame, top of "SL" | Accent; fill behind soot text (tags, chips) |
| `charcoal` | `#484848` | "Fire" | Body text on light, hairlines |
| `white` | `#FFFFFF` | Logo background | Text on soot, logo plate |

### Derived (functional only)
| Token | Hex | Use |
|---|---|---|
| `soot-950` | `#15110E` | Heat-world base |
| `soot-900` | `#2A2522` | Headings on paper, raised soot surfaces |
| `soot-800` | `#3A332E` | Soot borders and panels |
| `paper` | `#FBF7F1` | Safe-world base |
| `paper-2` | `#F3ECE2` | Panels on paper |
| `red-700` | `#B8330A` | Small red text and links on light |
| `ash` | `#B9AFA6` | Muted text on soot (8.71:1 on soot-950; 7.03:1 on soot-900) |
| `stone` | `#6B625B` | Muted text on paper (5.6:1) |
| `fire` | `#F89908 → #F48A09 → #E64106` | The logo's own gradient: scrollbar thumb, progress line, needle glow, hero rim |

### Contrast (WCAG 2.2, computed)
| Pair | Ratio | Rating |
|---|---|---|
| charcoal / white | 9.15 | AAA |
| charcoal / paper | 8.57 | AAA |
| soot-900 / paper | 14.19 | AAA |
| white / soot-950 | 18.78 | AAA |
| amber / soot-950 (both ways) | 8.54 | AAA |
| red / soot-950 | 4.58 | AA |
| white / red-700 | 5.97 | AA |
| red-700 / paper | 5.60 | AA |
| white / red | 4.10 | **Large text only** |
| red / paper | 3.84 | **Large display only** |
| amber / white | 2.20 | **Never** |

### Rules
- Red is for primary CTAs, key highlights and brand moments.
- Amber is an accent, or a fill behind dark text. It is never text on light.
- Small text never sits on `red`. Footer and tag details go on soot or amber.

## 2. Type
All three faces are OFL, from Google Fonts, self-hosted through `next/font`.

| Role | Face | Setting |
|---|---|---|
| Display | **Big Shoulders** (variable wght 100–900, opsz 10–72) | Caps, tight leading (0.86–0.95), tracking −0.005em; opsz follows size. Never carries figures |
| Body | **Atkinson Hyperlegible Next** (200–800) | 17 px base, 1.6 leading; `tabular-nums` for any figures |
| Mono | **Martian Mono** (wdth 75–112.5, wght 100–800) | Spec labels, gauge readouts, tags. Caps, +0.08em, minimum 12 px |

### Scale (fluid from 360 to 1920 px)
| Style | Size | Leading |
|---|---|---|
| display-xl | `clamp(3.5rem, 2.4rem + 6.8vw, 11.5rem)` | 0.86 |
| display-l | `clamp(2.75rem, 2rem + 4vw, 7rem)` | 0.9 |
| display-m | `clamp(2.125rem, 1.7rem + 2.2vw, 4.25rem)` | 0.95 |
| h3 | `clamp(1.375rem, 1.2rem + .8vw, 2rem)` | 1.05 |
| body-l | 1.25rem | 1.5 |
| body | 1.0625rem | 1.6 |
| small | 0.9375rem | 1.5 |
| label (mono) | 0.75rem | 1.25 |

## 3. Space, grid, radii
- **Spacing:** 4-pt steps (4 8 12 16 24 32 48 64 96 128 192). Section padding is `clamp(80px, 10vw, 176px)`.
- **Grid:** 12 columns, 24 px gutters (16 px on mobile), 1440 px max content width, 20–40 px side padding.
- **Radii:** `sign` 6 px · `card` 14 px · `pill` 999 px. No cards inside cards.

## 4. Surfaces
- **Glass is for the nav only.** `backdrop-filter` is never animated.
  - Dark: `rgb(21 17 14 / .55)`, `blur(18px) saturate(160%)`, 1 px `rgb(255 255 255 / .10)` border, inset `0 1px 0 rgb(255 255 255 / .08)`.
  - Light: `rgb(251 247 241 / .66)`, `blur(18px) saturate(180%)`, 1 px `rgb(21 17 14 / .08)` border, inset `0 1px 0 rgb(255 255 255 / .7)`.
  - Without `backdrop-filter` support: solid at .94.
- **Texture.** There is no film grain anywhere.
  - Powder-coat stipple: 5% noise, only on red sign surfaces.
  - Dot grid: 24 px spacing at 6%, only behind technical drawings.
- **Hazard stripe:** amber and soot, 45°. Used exactly twice: the hero's bottom edge and the footer sign's top edge.

## 5. Icons, pictograms, logos
- **Icons:** Phosphor only (Regular; Bold at ≤ 16 px), via the SSR entry.
- **Pictograms:** a custom set on a 48-grid with 2 px strokes, drawn originally in the ISO 7010 idiom (not copied). It covers: extinguisher, hydrant, hose box, detector, call point, valve, pump, fire classes A–F, P.A.S.S. ×4 and 8 building types.
- **Logo:**
  - Never redesigned or recoloured.
  - On dark backgrounds it always sits on a **white plate**, as the client does on its own posts.
  - The favicon and OG image use the flame mark.
- **Social marks:** theSVG `default` variants, stored locally and never recoloured.

## 6. Motion
Tokens live in `src/lib/motion.ts` and are shared by GSAP and Motion.

| Token | Value |
|---|---|
| `dur.instant / fast / base / slow / scene / needle` | .12 / .2 / .32 / .6 / .9 / 1.0 s |
| `ease.out` | `cubic-bezier(.16, 1, .3, 1)` |
| `ease.inOut` | `cubic-bezier(.65, 0, .35, 1)` |
| `ease.in` (exits only) | `cubic-bezier(.55, 0, 1, .45)` |
| `ease.needle` | CustomEase: one overshoot, then settle. The only overshoot on the site, and physically motivated |
| `spring.menu` / `spring.indicator` | {stiffness 420, damping 40} / {500, 42} |
| stagger | .04–.06 s |
| scrub | .6 desktop / .3 touch |

### Rules
- Animate only transform, opacity, clip-path and SVG stroke offsets.
- The LCP element (hero H1) is visible at first paint. Effects run *around* it.
- Every section has its own entrance. There is no generic fade-up.
- Every effect has a mobile version (`gsap.matchMedia`); none are deleted for mobile.
- **Reduced motion:** no Lenis, scrub, particles or parallax. Set pieces become static; reveals become simple fades.
- Hover reveals always have a tap equivalent. The magnetic CTA and cursor glow are for fine pointers only.

## 7. Do / don't
**Do:**
- Real facts from `src/content/site.ts`.
- Signage language: tiles, tags, mono units.
- One instrument (the gauge) reused everywhere.
- Warm soot and warm paper.
- Generous negative space.
- Asymmetric compositions.

**Don't:**
- Firefighters, fire trucks, burning buildings, rescue scenes, flame clipart.
- Gradient blobs, purple, emoji.
- Identical three-card grids, centred-everything layouts.
- Tickers, carousels, logo walls, certification badges.
- Unverified numbers or claims.
- Prices.
- Yellow text on white.
- Animating backdrop-filter.
- Fonts or ideas from thecarcare or paintitright.

## 8. Copy voice
- Short, specific, confident Indian English with Bengaluru context.
- Verbs: supply, install, test, hand over.
- Never: "elevate", "unleash", "seamless", "cutting-edge", "state-of-the-art", "your safety is our priority", "manufacture" (for extinguishers).
- Every line passes `stop-slop`.
