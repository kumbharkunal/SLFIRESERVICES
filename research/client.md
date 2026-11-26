# SL Fire Service — client research

Researched 26 Nov 2026 by checking Instagram (logged in), IndiaMART, Google Maps, Justdial and Google `site:` searches in Chrome, plus curl.

Key:
- ✓ verified
- ◐ the client's own claim
- ✗ sources conflict
- **TODO** confirm with the client

Every business fact used on the site lives in `src/content/site.ts`, with the same status notes.

## 1. What the business is
SL Fire Service is a **fire-protection installer**: hydrant systems, fire alarm systems and pipelines. It also has an **engineering arm** (chemical equipment, structural fabrication and erection, CCTV, HVAC, plumbing and electrical) and **supplies fire-safety equipment**.

It is **not an extinguisher manufacturer**:
- The extinguishers listed on IndiaMART are the **Greatex** brand: the cylinder labels read "Greatex", and "Greate" is a truncation. Greatex is a third-party brand (greatexfire.com, also sold on Moglix, firesupplies.in and by Manglam Fire).
- The extinguisher ball is the **AFO** brand.
- IndiaMART's "Manufacturing Unit" photo shows outdoor steel fabrication of a large ring-stiffened vessel.

**Copy rule:**
- Say "supply, install and test".
- Never say "manufacture", and never present Greatex as their brand.
- "In-house fabrication" is supported by that photo and by the Google review.

## 2. Facts table

| Fact | Value | Source | Status |
|---|---|---|---|
| Trading name | SL Fire Service | All listings | ✓ |
| Instagram name | "SL Fire and engineering services" | https://www.instagram.com/sl.fireservices.in | ✓ |
| Founder | Mr. Shanth Kumar (IndiaMART: "Shantkumar (Owner)", "S Kumar, CEO") | IG Company Profile slides 2 & 6; IndiaMART profile | ✓ |
| Legal status | Proprietorship | IndiaMART factsheet | ✓ |
| GST | 29ECCPS8620C1ZH, registered 2021 | IndiaMART factsheet | ✓ |
| Staff | 11–25 | IndiaMART factsheet | ✓ (self-reported) |
| Banker | Bank of Baroda | IndiaMART factsheet | ✓ (not used on the site) |
| Phone 1 | +91 99494 24010 | IG alarm post; IG Company Profile slide 6 | ✓ |
| Phone 2 | +91 97313 77706 | Same | ✓ |
| WhatsApp | Unknown which number has it | — | **TODO**. The site defaults to phone 1 |
| IndiaMART phone | +91 80 4785 2034 ext 5335 | IndiaMART | Call-forwarding line: **not used** |
| Email | slfireservices@gmail.com | IG alarm post and Company Profile | ✓ |
| Address A | #41, Lingappa Layout, Pipeline Road, Abbigere, Bengaluru, Karnataka 560090 | IG posts (Nov 2026) | ✗ vs B. **Shown on site** (newest, client's own) |
| Address B | No 86, 87, Vijaya Lakshmi Layout, Hanuman Nilaya, Abbigere, Bengaluru, Karnataka 560090 | Google Maps; Justdial | ✗ vs A. Kept in config |
| Map pin | 13.0741893, 77.5259412 · plus code 3GFG+M9 · Google place `0x3bae2326f7dc99f5:0x26056f19a2e88033` | Google Maps | ✓ |
| Hours | Mon–Fri 9 am–6 pm; Sat & Sun closed | Google Maps | ✗ Justdial says "Open 24 hrs". **TODO** |
| Founded | 2015 ("Est. 2015", "Founded in 2015") vs 2021 (IndiaMART "Established in the year 2021", GST date) vs "8 yrs" (IndiaMART badge) | IG; IndiaMART | ✗ **Never printed** |
| Coverage | "SERVICES ACROSS INDIA" (bio) vs "Banglore services only" (caption, Company Profile post) | IG | ✗ Copy says Bengaluru |
| Self-description | "Professional Fire services Providers · Trusted by Reputed company's · Installations + engineering services · DM for services" | IG bio | ✓ |
| Positioning line | "One partner. Design to handover." | IG Company Profile slide 3 | ✓ Their words |
| Reel line | "A fire alarm gives you the one thing fire doesn't: time." | IG reel "Be safe. Be smart." | ✓ Their words |
| Stats | "35+ projects completed", "9 core services", "Bangalore HQ" | IG Company Profile slide 2 | ◐ Shown behind `showClaimedStats` |
| Clients | Manipal Hospitals, Ashok Leyland, Mylan, Aurobindo, Orchid Pharma, MRF, Wells Fargo, Gokaldas Images, Hetero | IG Company Profile slide 6 | ◐ **Never named on site**; used for segments only |
| Certifications | IndiaMART specs tick "ISI" on several items, with no BIS licence (CM/L) number | IndiaMART product pages | ✗ **Not shown** |
| Reviews | Google 5.0 (2 reviews); Justdial 5.0 (2 ratings, no text) | See §6 | ✓ |
| Facebook / LinkedIn / YouTube / website | None found | Google `site:` searches | `facebookUrl: ''` (hidden) |
| Justdial category | "Fire Brigade Services" | Justdial | Wrong category: tell the client |

## 3. Services (✓ from their own Instagram Company Profile, slides 3–5)

**Fire protection**
1. **Fire hydrants:** hydrant networks, landing valves, hose boxes and pump-room equipment, installed and commissioned.
   - Wet and dry riser systems with landing valves.
   - Yard hydrants, hose boxes and fire hoses.
   - Jockey, electric and diesel-driven pump sets.
   - Sprinklers, valves and fire-fighting accessories.
2. **Fire alarm systems:** they design, supply and install them.
   - Conventional and addressable alarm panels.
   - Smoke, heat and multi-sensor detectors.
   - Manual call points, hooters and strobe sounders.
   - Cabling, programming, testing and commissioning.
3. **Pipelines:**
   - Fire-fighting, process and utility pipelines.
   - Welding, fabrication and support work.
   - Hydro-testing, flushing and commissioning.
   - Valves, pressure gauges and fittings.

**Engineering & building services**
4. Chemical equipment: tanks, vessels and process equipment for industrial and pharma facilities.
5. Structural fabrication: steel frames, platforms and supports, built to approved drawings.
6. Structural erection: on-site erection of steel structures and sheds.
7. CCTV installations: dome and bullet cameras, recorders, cabling.
8. HVAC: ducting, air-conditioning and package units.
9. Plumbing & electrical: water supply, drainage and sumps; panels, wiring and power distribution.

**Process ("How We Work", slide 6):** Survey & plan → Supply & install → Test & commission → Handover & support.

**Not found anywhere (TODO, so not shown as services):**
- extinguisher refilling or recharging;
- AMC;
- fire audits;
- training or mock drills;
- fire NOC liaison.

## 4. Equipment (IndiaMART, https://www.indiamart.com/slfireservice/)
Specs are self-entered and several contradict each other. For example, the "ABC" units are listed as Class A only, Class B only or Class C only, and the modular unit as "Class D". The site uses only the safe facts: type, capacity, material and dimensions. Prices are never shown.

| Category | Listing | Facts used on the site |
|---|---|---|
| Fire extinguisher | "Greate" ABC 1 kg / 2 kg / 4 kg / 9 kg | ABC dry powder (the label reads "multipurpose", per IS 14609), mild-steel cylinder, stored pressure |
| | "Greate 5 Kg Dry Powder" | 5 kg dry powder. Label photo reads "multipurpose dry powder", so likely ABC: **TODO confirm** |
| | 5 kg Automatic Modular | 5 kg, about 380 mm tall, red. Agent type is unclear (listed as "Class D"): **TODO** |
| Extinguisher ball | AFO 1.3 kg | 1.3 kg, 18 cm ball, alarm of about 138–140 dB. AFO is a third-party brand, and no Indian standard covers balls |
| Control panel | Red fire control panel (2-zone) | MS body, 2 zones, 220 V |
| | Addressable fire alarm control panel | CRCA sheet, 220 V |
| | Fire pump | Listed only |
| | "Fire Alarm Control Panel (PMCAT)" | Listed under "New Items" |
| Fighting panel | MS fire-fighting panel | MS, 4 zones |
| Hydrant valve | MS fire hydrant valve | 4 inch, mild steel, 1.5 MPa working pressure |
| | Round fire hydrant valve | Listed only |
| Hose box | MS fire hose box | Mild steel, 50 mm, 2 doors, 750 × 650 × 250 mm |
| Safety bucket | MS fire safety bucket | 8 L, mild steel, red. IS 2546 specifies 10 L, so this bucket is not to that size |

The IndiaMART album was uploaded in Aug 2023 and has three photos: "Manufacturing Unit" (fabrication site), "Our Warehouse" (sprinklers and valves on a table) and one dark, unusable "Company Image".

## 5. Instagram (5 posts at 26 Nov 2026; 35 followers; no highlights or contact buttons)

| URL | Type | Content |
|---|---|---|
| https://www.instagram.com/p/Df5OfpME68S/ | Carousel, 6 slides (≈19 Nov) | Company Profile: About, Services, Fire protection systems, Engineering, How we work + Clients + contact. Caption: "DMs are appreciated for further enquiry and placing an order / Banglore services only" |
| https://www.instagram.com/p/Df-NKyiTN2P/ | Poster (≈21 Nov) | "Early detection saves lives." Fire alarm systems for factories, hospitals, offices and commercial buildings; detectors, call points, sounders, control panels. Caption: "Your safety. Our concer[n] / Order your fire alarms from SL Fire services" |
| https://www.instagram.com/reel/DgC6J5Sza1X/ | Reel | The Company Profile as video ("Est. 2015 · Bangalore, Karnataka"). Caption: "A visual presentation of what SL service is / DM for Service enquiry" |
| https://www.instagram.com/reel/DgEVUYdT3Ig/ | Reel | Animated home scene with vs without a fire alarm: "A fire alarm gives you the one thing fire doesn't: time." End card: "Be safe. Be smart." |
| https://www.instagram.com/reel/DgKQSkKp1ZD/ | Reel | "Mechanical works: pipelines · structural steel · process equipment · HVAC". "At SL Fire Service, mechanical work is the backbone of every safe, reliable facility we build." Caption: "Have a look at our mechanical works…" |

**Visual motifs:** templated navy/indigo, red and cream graphics, white rounded logo cards, mostly stock photography. The Company Profile uses a different serif "SL Fire Service" lockup with a hydrant icon, which is a template, not the logo.

## 6. Reviews (real)
- **Google Maps:** 5.0 from 2 reviews.
  - **Narasimha R.**, 5★, about Sep 2026: "Professionals in fire fighiting systems and structural fabrication for commercial, industrial ware houses, and hospitalitty sector. They have a good team for execution of the fire safety equipments. They are also doing FPS for educational institutes & schools as be Fire norms." (verbatim, typos included)
  - A second reviewer (Local Guide), 5★, about May 2026: rating only, no text.
- **Justdial:** 5.0 from 2 ratings, no written reviews.
- **Site usage:** a verbatim excerpt of the Narasimha review, first name only, with a link to Google Maps.

## 7. Brand
- **Logo:**
  - Flame mark: red-orange, orange and amber tongues with a white inner flame and a charcoal elliptical swoosh.
  - "SL" in an amber → red-orange vertical gradient.
  - "Fire" in charcoal, with the "i" drawn as an orange extinguisher topped by a small flame.
  - Letter-spaced "SERVICE" in the same gradient.
- **Logo sources:**
  - `references/logo.jpg`: 1080 × 1080, with the flame mark cut off and the last "E" clipped.
  - `references/downloaded/googlemaps/logo-full-816x499.jpg`: complete, from the Google Maps photo uploaded Apr 2026.
- **Sampled colours** (k-means and band medians from `references/logo.jpg`):

| Colour | Hex | Where sampled |
|---|---|---|
| Amber | #F89908 | "SL" top, flame |
| Orange | #F48A09 | middle of the gradient |
| Red-orange | #E64106 | "SL" base |
| Charcoal | #484848 | "Fire" |
| White | #FFFFFF | background |

The logo contains no pure red or pure yellow.

## 8. Downloads (approved by Kunal, 26 Nov 2026)

| File | Source |
|---|---|
| `references/downloaded/googlemaps/logo-full-816x499.jpg` | Google Maps listing photo (`lh3.googleusercontent.com/grass-cs/AABkmLcg…=s0`) |
| `references/downloaded/indiamart/fabrication-site-1152x864.png` | https://5.imimg.com/data5/SELLER/Default/2023/8/333895937/AX/IF/JS/55058428/asd.png |
| `references/downloaded/indiamart/equipment-display-1000x750.png` | https://5.imimg.com/data5/SELLER/Default/2023/8/333896276/JX/IC/HL/55058428/asd.png |
| Office reception photo (Google Maps "By owner", 1728 × 2304) | **Pending**: Chrome was disconnected, and Justdial and Google Maps block plain HTTP fetches |

## 9. Questions for the client
1. Which number is on WhatsApp?
2. Which address is current: #41 Lingappa Layout, Pipeline Road, or No 86–87 Vijaya Lakshmi Layout?
3. What are the opening hours?
4. What year was the business founded: 2015 or 2021?
5. Which of these do you offer: extinguisher refilling, AMC, fire audits, training, fire NOC support?
6. Are you an authorised Greatex dealer?
7. What licences or certifications do you hold (BIS CM/L numbers, fire contractor licence)?
8. May we name your clients, and use their logos?
9. Is "35+ projects" accurate today?
10. Do you have a Facebook page?
11. What powder is in the 5 kg modular unit?
12. Your Justdial listing is filed under "Fire Brigade Services". Can it be moved to fire protection / fire safety equipment?
13. Can you send the original logo files (AI, SVG, PDF or a large PNG)?
14. Can you send project photos (hydrant installations, pump rooms, alarm panels, fabrication)?
