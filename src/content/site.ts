/**
 * Every SL Fire Service business fact lives in this file.
 * Full sources and notes: research/client.md (researched 26 Nov 2026).
 *
 * Status tags used in comments:
 *   VERIFIED      — seen on a primary source (their Instagram, IndiaMART factsheet, Google Maps)
 *   CLIENT-CLAIM  — the client's own published claim, not independently verified
 *   CONFLICT      — sources disagree; the value shown is our best choice
 *   TODO          — confirm with the client before launch
 */

export type FireClassId = "A" | "B" | "C" | "D" | "E" | "F";

/* ─────────────────────────────── Flags ─────────────────────────────── */

export const flags = {
  /** Keep the demo out of search engines until the client approves. */
  noindex: true,
  /** "35+ projects" and "9 services" come from their own Instagram Company Profile (CLIENT-CLAIM). */
  showClaimedStats: true,
  /** Real reviews only (see `reviews`). */
  showReviews: true,
  /** Facebook: no page found (Google site: search, 26 Nov 2026). Empty URL hides the icon. */
  facebookUrl: "",
  /** The 5 kg automatic modular unit's agent type is unconfirmed (IndiaMART says "Class D"). TODO */
  showModularInExplorer: false,
} as const;

/* ───────────────────────────── Identity ───────────────────────────── */

export const business = {
  name: "SL Fire Service", // VERIFIED (IG, IndiaMART, Google Maps, Justdial)
  instagramName: "SL Fire and engineering services", // VERIFIED (IG display name)
  founder: "Shanth Kumar", // VERIFIED (IG Company Profile; IndiaMART "Shantkumar (Owner)")
  legalStatus: "Proprietorship", // VERIFIED (IndiaMART factsheet)
  gst: "29ECCPS8620C1ZH", // VERIFIED (IndiaMART factsheet; registered 2021)
  // CONFLICT: founded 2015 (IG) vs 2021 (IndiaMART/GST) vs "8 yrs" badge — never printed. TODO
  foundedYear: null as number | null,
  city: "Bengaluru",
  area: "Abbigere",
  // CONFLICT: bio says "SERVICES ACROSS INDIA", a caption says "Banglore services only". Copy says Bengaluru.
  coverage: "Bengaluru",
  /** Their own words — IG Company Profile slide 3. VERIFIED */
  positioningLine: "One partner. Design to handover.",
  /** Their own words — IG reel "Be safe. Be smart.". VERIFIED */
  alarmLine: "A fire alarm gives you the one thing fire doesn't: time.",
  copyrightYear: 2026,
} as const;

/* ───────────────────────────── Contact ───────────────────────────── */

export const phones = [
  // VERIFIED: IG alarm poster + Company Profile slide 6.
  { id: "primary", e164: "+919949424010", display: "+91 99494 24010" },
  { id: "secondary", e164: "+919731377706", display: "+91 97313 77706" },
] as const;

/** TODO: confirm which number has WhatsApp. Defaults to the primary number. */
export const whatsappNumber = "919949424010";

export const email = "slfireservices@gmail.com"; // VERIFIED (IG)

export const address = {
  // CONFLICT — Address A: their own Instagram posts (Nov 2026, newest). Shown on the site. TODO
  lines: ["#41, Lingappa Layout, Pipeline Road", "Abbigere, Bengaluru 560090"],
  oneLine: "#41, Lingappa Layout, Pipeline Road, Abbigere, Bengaluru, Karnataka 560090",
  // CONFLICT — Address B: Google Maps + Justdial listing. Kept for reference. TODO
  alt: "No 86, 87, Vijaya Lakshmi Layout, Hanuman Nilaya, Abbigere, Bengaluru, Karnataka 560090",
  // VERIFIED (Google Maps pin)
  geo: { lat: 13.0741893, lng: 77.5259412 },
  plusCode: "3GFG+M9 Bengaluru",
  mapsUrl: "https://maps.google.com/?cid=2739718104222826547",
  // NOTE: the pin is Google's listing location (Address B). TODO confirm once the address conflict is settled.
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=13.0741893,77.5259412",
} as const;

/** Google Maps lists Mon–Fri 9–6, Sat–Sun closed; Justdial says 24 hrs. CONFLICT — TODO */
export const hours = {
  summary: "Mon to Fri, 9 am to 6 pm",
  detail: [
    { days: "Monday to Friday", time: "9:00 am to 6:00 pm" },
    { days: "Saturday and Sunday", time: "Closed" },
  ],
  note: "Hours from their Google listing",
} as const;

export const links = {
  instagram: "https://www.instagram.com/sl.fireservices.in", // VERIFIED
  instagramHandle: "@sl.fireservices.in",
  indiamart: "https://www.indiamart.com/slfireservice/", // VERIFIED
  googleReviews: "https://maps.google.com/?cid=2739718104222826547",
  facebook: flags.facebookUrl,
} as const;

/** India emergency numbers. VERIFIED: KSFES homepage lists 101 and 112. */
export const emergency = [
  { number: "101", label: "Fire" },
  { number: "112", label: "All emergencies" },
] as const;

/* ───────────────────────────── Navigation ───────────────────────────── */

export const nav = [
  { id: "systems", label: "Systems" },
  { id: "equipment", label: "Equipment" },
  { id: "fire-classes", label: "Fire classes" },
  { id: "process", label: "How we work" },
  { id: "contact", label: "Contact" },
] as const;

/* ───────────────────────────── Trust strip ───────────────────────────── */

export const trust = [
  { label: "Based in", value: "Abbigere, Bengaluru 560090" }, // VERIFIED (all listings)
  { label: "GST registered", value: business.gst }, // VERIFIED
  { label: "Scope", value: "Survey to handover, one team" }, // VERIFIED (IG "How We Work")
  { label: "Founder-run", value: business.founder }, // VERIFIED
  { label: "We install", value: "Hydrants · Alarms · Pipelines" }, // VERIFIED (IG services)
] as const;

/* ───────────────────────────── Systems (services) ───────────────────────────── */
// VERIFIED: IG Company Profile slides 3–5 (their own scope lists, lightly edited for length).

export type SystemId = "hydrant" | "alarm" | "pipeline";

export const systems: {
  id: SystemId;
  name: string;
  short: string;
  lead: string;
  scope: string[];
  image: string;
}[] = [
  {
    id: "hydrant",
    name: "Hydrant systems",
    short: "Hydrants",
    lead: "Complete hydrant and fire-fighting water systems, from the pump room to the yard, installed and commissioned.",
    scope: [
      "Wet and dry risers with landing valves",
      "Yard hydrants, hose boxes and fire hoses",
      "Jockey, electric and diesel pump sets",
      "Sprinklers, valves and fire-fighting accessories",
    ],
    image: "systems-hydrant",
  },
  {
    id: "alarm",
    name: "Fire alarm systems",
    short: "Alarms",
    lead: business.alarmLine,
    scope: [
      "Conventional and addressable alarm panels",
      "Smoke, heat and multi-sensor detectors",
      "Manual call points, hooters and strobes",
      "Cabling, programming, testing and commissioning",
    ],
    image: "systems-alarm",
  },
  {
    id: "pipeline",
    name: "Pipelines",
    short: "Pipelines",
    lead: "Fire-fighting, process and utility pipework, built for pressure and easy maintenance.",
    scope: [
      "Fire-fighting, process and utility lines",
      "Welding, fabrication and supports",
      "Hydro-testing, flushing and commissioning",
      "Valves, pressure gauges and fittings",
    ],
    image: "systems-pipeline",
  },
];

/** VERIFIED: IG Company Profile slide 3, "Engineering & building services". */
export const engineering = [
  { name: "Chemical equipment", note: "Tanks, vessels and process equipment for industrial and pharma sites" },
  { name: "Structural fabrication", note: "Steel frames, platforms and supports to approved drawings" },
  { name: "Structural erection", note: "Steel structures and sheds erected on site" },
  { name: "CCTV", note: "Cameras, recorders and cabling" },
  { name: "HVAC", note: "Ducting, air-conditioning and package units" },
  { name: "Plumbing & electrical", note: "Water supply, drainage, sumps, panels and wiring" },
] as const;

/* ───────────────────────────── Process ───────────────────────────── */
// VERIFIED: IG Company Profile slide 6, "How We Work".

export const process = [
  {
    id: "survey",
    title: "Survey & plan",
    body: "We study the site, agree the scope and fix a schedule before any work starts.",
    tag: "SURVEYED",
  },
  {
    id: "install",
    title: "Supply & install",
    body: "Our crews fit the hydrants, panels, pipework and equipment we supply.",
    tag: "INSTALLED",
  },
  {
    id: "test",
    title: "Test & commission",
    body: "Every system is checked under pressure and on alarm before handover.",
    tag: "TESTED",
  },
  {
    id: "handover",
    title: "Handover & support",
    body: "You get the documents, a walkthrough, and a team that picks up the phone.",
    tag: "HANDED OVER",
  },
] as const;

/* ───────────────────────────── Equipment ───────────────────────────── */
// VERIFIED: IndiaMART listings (https://www.indiamart.com/slfireservice/). Brands (Greatex, AFO), prices,
// "ISI" ticks and IndiaMART's contradictory fire-class/rating fields are deliberately NOT shown.
// Fire classes below come from the standards map in fire-classes.ts (IS 2190 / IS 15683), not IndiaMART.

export type DrawingId =
  | "extinguisher"
  | "modular"
  | "ball"
  | "bucket"
  | "panel"
  | "panel-addressable"
  | "pump-panel"
  | "pump"
  | "valve"
  | "hosebox";

export type EquipmentItem = {
  id: string;
  group: "Extinguishers" | "Alarm panels" | "Hydrant & pump";
  name: string;
  agent: string;
  capacities?: string[];
  classes?: FireClassId[];
  specs: { k: string; v: string }[];
  dims?: string;
  drawing: DrawingId;
  pass?: boolean;
  quoteName: string;
};

export const equipment: EquipmentItem[] = [
  {
    id: "abc",
    group: "Extinguishers",
    name: "ABC powder extinguisher",
    agent: "ABC dry powder · stored pressure",
    // 5 kg comes from the "5 kg dry powder" listing; its label reads "multipurpose dry powder" (ABC). TODO confirm
    capacities: ["1 kg", "2 kg", "4 kg", "5 kg", "9 kg"],
    classes: ["A", "B", "C", "E"],
    specs: [
      { k: "Agent", v: "Mono-ammonium phosphate powder" },
      { k: "Cylinder", v: "Mild steel, red" },
      { k: "Use on", v: "Solids, liquids, gases, live electrical" },
    ],
    drawing: "extinguisher",
    pass: true,
    quoteName: "ABC powder extinguisher",
  },
  {
    id: "modular",
    group: "Extinguishers",
    name: "Automatic modular extinguisher",
    agent: "Dry powder · fixed, automatic",
    capacities: ["5 kg"],
    specs: [
      { k: "Mounting", v: "Fixed above the risk" },
      { k: "Height", v: "About 380 mm" },
      { k: "Works", v: "On its own, in heat" },
    ],
    drawing: "modular",
    quoteName: "Automatic modular extinguisher, 5 kg",
  },
  {
    id: "ball",
    group: "Extinguishers",
    name: "Fire extinguisher ball",
    agent: "Dry powder · throw or mount",
    capacities: ["1.3 kg"],
    classes: ["A"],
    specs: [
      { k: "Size", v: "18 cm ball" },
      { k: "Use", v: "Throw it, or mount it over a risk" },
      { k: "Signal", v: "Loud alarm when it bursts" },
    ],
    drawing: "ball",
    quoteName: "Fire extinguisher ball, 1.3 kg",
  },
  {
    id: "bucket",
    group: "Extinguishers",
    name: "Fire bucket",
    agent: "Sand or water · mild steel",
    capacities: ["8 L"],
    classes: ["A"],
    specs: [
      { k: "Body", v: "Mild steel, red" },
      { k: "Holds", v: "8 litres" },
      { k: "Use", v: "Sand for small spills, water for solids" },
    ],
    drawing: "bucket",
    quoteName: "Fire bucket, 8 L",
  },
  {
    id: "panel-conventional",
    group: "Alarm panels",
    name: "Conventional alarm panel",
    agent: "2-zone · mild-steel cabinet",
    specs: [
      { k: "Zones", v: "2" },
      { k: "Supply", v: "220 V, single phase" },
      { k: "Display", v: "Digital" },
    ],
    dims: "13 × 9 × 4 in",
    drawing: "panel",
    quoteName: "Conventional fire alarm panel, 2-zone",
  },
  {
    id: "panel-addressable",
    group: "Alarm panels",
    name: "Addressable alarm panel",
    agent: "Addressable · CRCA cabinet",
    specs: [
      { k: "Tells you", v: "Exactly which device triggered" },
      { k: "Supply", v: "220 V" },
      { k: "Display", v: "Digital" },
    ],
    dims: "16 × 10 in",
    drawing: "panel-addressable",
    quoteName: "Addressable fire alarm panel",
  },
  {
    id: "valve",
    group: "Hydrant & pump",
    name: "Hydrant valve",
    agent: "Mild steel · round",
    specs: [
      { k: "Size", v: "4 in" },
      { k: "Working pressure", v: "1.5 MPa" },
      { k: "Material", v: "Mild steel" },
    ],
    drawing: "valve",
    quoteName: "Hydrant valve, 4 in",
  },
  {
    id: "hosebox",
    group: "Hydrant & pump",
    name: "Hose box",
    agent: "Mild steel · two doors",
    specs: [
      { k: "Hose", v: "50 mm" },
      { k: "Doors", v: "2" },
      { k: "Material", v: "Mild steel" },
    ],
    dims: "750 × 650 × 250 mm",
    drawing: "hosebox",
    quoteName: "Hose box, 50 mm, 2-door",
  },
  {
    id: "pump-panel",
    group: "Hydrant & pump",
    name: "Fire-fighting panel",
    agent: "Mild-steel cabinet · 4 zones",
    specs: [
      { k: "Zones", v: "4" },
      { k: "Supply", v: "220 V" },
      { k: "Body", v: "Mild steel, red" },
    ],
    drawing: "pump-panel",
    quoteName: "Fire-fighting panel (MS)",
  },
  {
    id: "pump",
    group: "Hydrant & pump",
    name: "Fire pump sets",
    agent: "Electric · diesel · jockey",
    specs: [
      { k: "Types", v: "Electric, diesel, jockey" },
      { k: "For", v: "Hydrant and sprinkler mains" },
      { k: "Includes", v: "Supply, install, commission" },
    ],
    drawing: "pump",
    quoteName: "Fire pump set",
  },
];

/* ───────────────────────────── Sectors ───────────────────────────── */
// Segments only — never client names. Evidence: IG client list (CLIENT-CLAIM), IG alarm poster,
// Google review (warehouses, hospitality, schools). "Usually needs" is general guidance, not a claim.

export const sectors = [
  { id: "factories", name: "Factories & warehouses", needs: "Yard hydrants · pump room · ABC 9 kg" },
  { id: "pharma", name: "Pharma & chemical plants", needs: "Hydrant mains · process pipelines · addressable alarms" },
  { id: "hospitals", name: "Hospitals", needs: "Addressable alarms · wet risers · hose boxes" },
  { id: "offices", name: "Offices & tech parks", needs: "Addressable alarms · landing valves · ABC 4 kg" },
  { id: "schools", name: "Schools & colleges", needs: "Alarm zones · ABC 4 kg · fire buckets" },
  { id: "hotels", name: "Hotels & commercial kitchens", needs: "Alarms · risers · ask us about Class F" },
  { id: "apartments", name: "Apartments", needs: "Wet risers · hose boxes · common-area detection" },
  { id: "shops", name: "Shops & showrooms", needs: "ABC 2 and 4 kg · extinguisher balls · alarm panel" },
] as const;

/* ───────────────────────────── Why ───────────────────────────── */

export const why = [
  { title: "One team, survey to handover", source: "IG 'How We Work'" }, // VERIFIED
  { title: "Fire protection plus our own fabrication", source: "IG services; IndiaMART album; Google review" }, // VERIFIED
  { title: "Equipment and installation from the same people", source: "IndiaMART range + IG scope" }, // VERIFIED
  { title: "Tested and commissioned before we hand over", source: "IG services" }, // VERIFIED
  { title: "Based in Abbigere, north Bengaluru", source: "All listings" }, // VERIFIED
  { title: "Founder-run, by Shanth Kumar", source: "IG; IndiaMART" }, // VERIFIED
] as const;

/** CLIENT-CLAIM: IG Company Profile slide 2. Hidden when flags.showClaimedStats is false. TODO confirm */
export const stats = [
  { value: 35, suffix: "+", label: "Projects completed" },
  { value: 9, suffix: "", label: "Services under one roof" },
] as const;

/* ───────────────────────────── Reviews ───────────────────────────── */
// VERIFIED real reviews only. Quoted verbatim (typos kept).

export const reviews = [
  {
    name: "Narasimha",
    source: "Google review",
    rating: 5,
    when: "2026",
    text: "Professionals in fire fighiting systems and structural fabrication for commercial, industrial ware houses, and hospitalitty sector. They have a good team for execution of the fire safety equipments.",
    url: links.googleReviews,
  },
] as const;

/* ───────────────────────────── Instagram ───────────────────────────── */

export const instagramPosts = [
  { url: "https://www.instagram.com/reel/DgKQSkKp1ZD/", type: "Reel", title: "Mechanical works: pipelines, steel, HVAC", when: "Nov 2026" },
  { url: "https://www.instagram.com/reel/DgEVUYdT3Ig/", type: "Reel", title: "Be safe. Be smart.", when: "Nov 2026" },
  { url: "https://www.instagram.com/reel/DgC6J5Sza1X/", type: "Reel", title: "Company profile, in two minutes", when: "Nov 2026" },
  { url: "https://www.instagram.com/p/Df-NKyiTN2P/", type: "Post", title: "Early detection saves lives", when: "Nov 2026" },
  { url: "https://www.instagram.com/p/Df5OfpME68S/", type: "Post", title: "Company profile", when: "Nov 2026" },
] as const;

/* ───────────────────────────── Work photos ───────────────────────────── */
// TODO(client): replace with SL Fire Service's own project photos. The client has none to send yet
// (28 Nov 2026), so these are openly licensed sample photos from Wikimedia Commons, credited as their
// CC BY-SA licences require (author, licence, link; resized to 1800 × 1350). The section says they are
// samples, so no visitor reads them as SL's own sites. The IndiaMART photos used before were removed
// by Kunal on 28 Nov; they are still in git history (public/images/work/*.png) if wanted back.

export const workPhotos = [
  {
    slot: "work-equipment",
    caption: "Sprinkler valve sets in a pump room",
    credit: "Kgbo · CC BY-SA 4.0",
    url: "https://commons.wikimedia.org/wiki/File:Automatic_Fire_Sprinkler_Systems,_Brisbane,_2021.jpg",
  },
  {
    slot: "work-fabrication",
    caption: "Welding a joint on a steel main",
    credit: "Hamid Soufi · CC BY-SA 3.0",
    url: "https://commons.wikimedia.org/wiki/File:Gas_pipeline_welding_,_Azna_2017.jpg",
  },
] as const;

/* ───────────────────────────── WhatsApp ───────────────────────────── */

export function whatsappUrl(message?: string) {
  const text = message ?? "Hi SL Fire Service, I'd like a quote.";
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export function quoteMessage(item: string, capacity?: string) {
  const what = capacity ? `${item}, ${capacity}` : item;
  return `Hi SL Fire Service, please quote for: ${what}. Quantity: `;
}

export const telHref = (e164: string) => `tel:${e164}`;
