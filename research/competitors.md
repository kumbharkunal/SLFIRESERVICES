# Category, inspiration and positioning research

Researched 26 Nov 2026. The pages were checked with curl and the Awwwards MCP. The WebSearch and WebFetch tools were erroring at the time.

## 1. Category scan

### Indian fire-safety brands
| Brand | Does well | Weak |
|---|---|---|
| Ceasefire (ceasefire.in) | Clear range ladder: extinguishers → suppression → hydrants → alarms → services. Memorable stat ("a product sold every 61 seconds") | Built on Wix; "WORLD CERTIFIED" as the hero |
| Safex Fire (safexfire.com) | "What brings you here?" routes visitors by need | Canva-style images; generic "PROTECT EVERYTHING YOU LOVE" |
| Kanex Fire (kanexfire.com) | Refilling, industries served, buy online | 6-banner hero carousel; "UL Approved" banner |
| NewAge Fire Protection (newagefireprotection.com) | Full systems list (hydrant, sprinkler, foam, deluge, water mist, gas) | 3 slider libraries; product cut-outs that are still `-removebg-preview.png` files; `dummy.png` placeholders |
| HD Fire Protect (hdfire.com) | Cleanest valve and sprinkler product photography; "serving 90 countries" | Heavy page builder; "Combat Flames with Confidence" twice |
| Minimax India (minimax.com/in/en) | Tidy navigation | A copy of the global site with nothing local |
| Firex, Agni, Usha Fire | — | Parked, for sale or unavailable |

### Global brands
| Brand | Does well | Weak |
|---|---|---|
| Kidde | Room-by-room house picker | Retail promotions crowd the page |
| KiddeFenwal | Speaks to critical industries | Carousel; generic "Protecting Industries Worldwide" |
| Ansul | Fire School and field-testing stories | Certification news as the hero; carousels; sister-brand logo wall |
| Amerex | One brand idea ("Quality is Behind the Diamond"); Learning Center | Thin homepage |
| Gielle | Regional network | Flag-icon row; dated |
| Viking | New products up front | Rotating banner; news as the hero |
| Hochiki Europe | Speaks to installers first; "How to Buy" | Stock "man in hard hat" photo; certification block |
| Apollo | "Find the right product for you, fast" | Shutterstock imagery |
| Bosch fire | Interactive "Fire System Explorer" | Off-topic stock (an astronaut with a tablet) |

**Awards:** no fire-safety brand site has won anything on Awwwards. IDEX, Express Fire and Nationwide Fire Extinguishers were nominees only.

**Award-level industrial references:** Terminal Industries (SOTD, Sep 2025), Q-Industrial (SOTD, Jun 2024), The New Industrials (HM, Jul 2025), EFLA Engineers (HM, Jan 2024), Anduril (HM, 2020).

### Clichés (with evidence)
- **Slider heroes:** Kanex, NewAge, HD, Viking, Ansul, KiddeFenwal.
- **Certificates as the headline:** Ceasefire, Kanex, Ansul, Hochiki.
- **Client and logo walls:** Ansul, Kanex, NewAge.
- **Stock or cut-out imagery:** Hochiki, Apollo, Bosch, NewAge.
- **Page-builder bloat:** HD, NewAge, Safex, Apollo, Ceasefire.
- **"Saving lives / combat flames" copy:** Ceasefire, Kanex, HD.
- **Flame clipart, red gradients and firefighter heroes:** common in the category, and excluded by the brief anyway.

### Gaps to beat
1. Help choosing equipment. Kidde, Apollo, Bosch and Safex do it; nobody does it simply for a small local supplier. → **fire-class explorer**
2. Real, specific photography. → real photos and illustrative AI only where needed, with no captions claiming projects.
3. Proof of readiness (tags, test dates, pressure). Nobody shows it. → **gauge + inspection-tag system**
4. Service is always a side section, never an easy ask. → **WhatsApp-first quoting, prefilled per product**

### Positioning SL Fire Service can own (verified)
**"One Bengaluru crew from survey to handover."** Their own process, their own words ("One partner. Design to handover.") and the Google review ("good team for execution") all support it. It covers the systems that must work on the worst day (hydrants, alarms, pipelines) and the equipment that goes with them. Not claimed: manufacturing, certifications, pan-India coverage, named clients.

## 2. Inspiration (principles only; no layouts, code or assets)
| Reference | Source | Technique borrowed | Where it lands |
|---|---|---|---|
| https://terminal-industries.com | Awwwards SOTD | Visitors pick their own scale | "Who we protect" directory by building type |
| https://www.q-industrial.com | Awwwards SOTD | The catalogue starts from the use or risk | Fire-class explorer before products |
| https://recent.design/i/danf4d1-tachometer-react-component | recent.design | A spring needle that overshoots and settles; the zone carries the meaning | Hero gauge, nav gauge, stat dials |
| https://recent.design/i/h5wdwir-apple-hardware-dimension-drawings | recent.design | Flat technical views with exact metric dimensions | Equipment line drawings |
| https://genjutsu.athevon.dev/examples/pottery-firing | genjutsu | One pinned section where each stage takes over; reduced motion shows the full list | Process inspection tag |
| https://genjutsu.athevon.dev/examples/nocturne | genjutsu | Page lighting tied to scroll | Embers cool into daylight |
| https://annnimate.com/animations/horizon-gradient | annnimate | The dark/light boundary is the light source | Hero exit rim in the logo gradient |
| https://www.unsection.com/section/baseten-compliance-certifications-feature-section | unsection | Credentials as a calm text grid, not a badge wall | Trust strip |
| https://www.seesaw.website/websites/ep-133 | seesaw | An exact-unit spec list as brand voice | Mono spec labels |
| https://recent.design/i/3pa6ojq-sauna-agency-mist-effect | recent.design | Haze that clears once | Embers' smoke-out (no screen wipe) |

**Not evaluated:**
- motionsites.ai and jitter.video: their lists load only in a browser.
- SiteInspire: returned HTTP 429.
- toolfolio, screensdesign and thinkingods: nothing relevant.

## 3. Do not repeat (Kunal's demos)
**thecarcare.vercel.app**
- Fonts: Archivo, Geist Mono, Anek Devanagari.
- Palette: cream #F7F3EC, navy #0B1838, blue #4066AF.
- Hero: a light split hero, with the car in a rounded frame and a studio-lamp light sweep.

**paintitright.vercel.app**
- Fonts: Hubot Sans, Mona Sans.
- Palette: near-black #08090B, signal red #EC0609.
- Hero: a full-bleed dark photo with grain and a huge bottom-left title, plus a first-visit "primer → spray" wipe intro.

**Shared patterns**
- **Nav and footer:** a floating glass nav pill, a "Book on WhatsApp" pill, a giant footer wordmark (outline/fill; chrome with a reflection).
- **Sections:** before/after sliders; tilting bento with glare; numbered steps joined by a drawn line; label/value spec rows; a brand ticker; "from ₹" cards; FAQ followed by a map; a dated offer box.
- **Motion:** fade-up on everything, tilt and magnetic buttons, a custom cursor, a scroll progress bar, sheen sweeps.

**This build:** the brief requires the glass pill, a giant wordmark, a magnetic CTA, a cursor glow and a progress line. Each is executed differently:
- The pill carries a live gauge.
- The wordmark is a fire-point sign panel.
- The glow is ember light on dark sections only.
- The progress line uses the logo's own gradient.

## 4. Typography (OFL, Google Fonts; none used in either demo)
| Role | Choice | Notes |
|---|---|---|
| Display | **Big Shoulders**, variable 100–900, opsz 10–72 | Chicago civic and wayfinding signage roots; condensed; no tabular figures, so it never carries numbers |
| Body | **Atkinson Hyperlegible Next**, variable 200–800 | Braille Institute legibility face; tabular figures available |
| Mono | **Martian Mono**, variable width 75–112.5 | Spec labels, gauge readouts, tags |

**Alternatives considered:**
- Saira (variable width), Barlow Condensed with Overpass and Overpass Mono, Sofia Sans Extra Condensed.
- Panchang: ITF, Fontshare, extended, no tabular figures.

## 5. Standards and regulation (sources for the fire-class explorer and FAQ)
- **Current editions** (BIS portal):
  - IS 2190:2024 (selection, installation and maintenance of first-aid fire extinguishers). Paywalled and not read; the figures below come from **IS 2190:2010**.
  - IS 15683:2018 (portable extinguishers).
  - IS 2546:1974 (fire bucket: 10 L galvanised MS, red outside, white inside).
- **Fire classes:**
  - IS 2190:2010 defines A (organic solids), B (flammable liquids), C (gases) and D (metals).
  - IS 15683:2018 adds **F** (cooking oils and fats) and an "E" pictogram for energised electrical equipment.
  - Live electrical: dry powder, CO2 (without a metal horn) or clean agent (IS 2190:2010 cl. 10.2). Water, foam and mist only if the unit passed the electrical test (IS 15683 cl. 8.8).
- **Agents** (IS 2190:2010, Table 3 and cl. 10):

| Agent | Suitable for | Notes |
|---|---|---|
| ABC powder (IS 14609, mono-ammonium phosphate) | A, B, C, electrical | Reduces visibility in confined spaces; B fires can re-ignite |
| BC powder (IS 4308) | B, C, electrical | Not for A |
| CO2 | B, C, electrical | Not suitable for A; preferred for sensitive electronics |
| Water / water mist | A | |
| Foam / AFFF | A, B | |
| Clean agent | A, B, C, electrical | |
| Wet chemical | F | |
| Special powder (IS 11833) | D | |

- **Extinguisher balls and modular units:** no IS standard found. Don't claim BIS marking.
- **Maintenance** (IS 2190:2010; check against the 2024 edition):
  - Inspection at least monthly (cl. 11.12); quarterly maintenance (11.13); thorough annual inspection (11.14).
  - Recharge after any use (15.1.1).
  - Refill / discharge test (Annex D): stored-pressure water and foam every 2 years; **powder every 3 years**; **CO2**, clean agent and cartridge types every 5 years.
  - Hydraulic test (Annex E): every 3 years for water, foam, stored-pressure powder and clean agent; **CO2 every 5 years**.
  - Service life (Annex F): **10 years** for water, foam, powder and clean agent; **15 years for CO2**.
- **Karnataka fire NOC:**
  - Authority: Karnataka State Fire and Emergency Services (KSFES), under the Karnataka Fire Force Act, 1964, and the Rules of 1971.
  - Services: NOC, clearance certificate and renewals (https://ksfes.karnataka.gov.in/160/no-objection-certificate/en).
  - NBC 2016 Part 2 cl. 12.2.5.1: buildings **15 m or taller**, and listed occupancies (educational, assembly, institutional, business, mercantile, industrial, storage, hazardous, mixed) over **500 m²**, need fire-authority approval, with Part 4 referenced.
  - Karnataka-specific thresholds, validity and fees were not verified, so the FAQ stays general.
- **Emergency numbers:** 101 (fire) and 112 (ERSS). KSFES homepage: "Emergency Services Helpline number: 101 and 112".
