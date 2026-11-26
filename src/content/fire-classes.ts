import type { FireClassId } from "./site";

/**
 * Fire classes and suitable agents — general guidance for the explorer.
 *
 * Sources (see research/competitors.md §5):
 * - IS 2190:2010, Selection, installation and maintenance of first-aid fire extinguishers,
 *   cl. 10 and Table 3 — https://archive.org/details/gov.in.is.2190.2010
 *   (IS 2190:2024 is the current edition; paywalled, not read — re-check before launch.)
 * - IS 15683:2018, Portable fire extinguishers — performance and construction
 *   (adds Class F; class E pictogram for energised electrical) — https://archive.org/details/gov.in.is.15683.2018
 * - IS 14609 — ABC (mono-ammonium phosphate) dry powder — https://archive.org/details/gov.in.is.14609.1999
 * - No Indian standard was found for extinguisher balls or modular units.
 *
 * `range` links to equipment ids in site.ts. Only items whose agent is known are linked.
 * The client should review this file before launch.
 */

export type FireClass = {
  id: FireClassId;
  name: string;
  what: string;
  examples: string;
  use: string[];
  never: string[];
  range: string[];
  ask?: string;
};

export const fireClasses: FireClass[] = [
  {
    id: "A",
    name: "Solids",
    what: "Ordinary combustibles that leave ash.",
    examples: "Wood, paper, cloth, cardboard, plastics",
    use: ["ABC dry powder", "Water or foam", "Fire bucket (water) for small fires"],
    never: [],
    range: ["abc", "ball", "bucket"],
  },
  {
    id: "B",
    name: "Liquids",
    what: "Flammable liquids and liquefiable solids.",
    examples: "Petrol, diesel, paint, thinner, solvents",
    use: ["ABC dry powder", "Foam", "Sand for small spills"],
    never: ["Water jets: they spread burning liquid"],
    range: ["abc", "bucket"],
  },
  {
    id: "C",
    name: "Gases",
    what: "Flammable gases from a leak or line.",
    examples: "LPG, PNG, acetylene",
    use: ["Shut off the gas supply first", "ABC dry powder for what is left burning"],
    never: ["Putting out a gas flame while gas is still flowing"],
    range: ["abc"],
  },
  {
    id: "D",
    name: "Metals",
    what: "Burning metals, mostly in workshops and plants.",
    examples: "Magnesium, aluminium swarf, sodium",
    use: ["Special metal-fire powder (IS 11833)"],
    never: ["Water", "Ordinary ABC powder"],
    range: [],
    ask: "Not in our listed range. Ask us for a metal-fire option.",
  },
  {
    id: "E",
    name: "Live electrical",
    what: "Fires in powered equipment, before it is switched off.",
    examples: "Panels, DB boxes, motors, UPS rooms",
    use: ["Isolate the power if you safely can", "ABC dry powder", "CO2 or clean agent for sensitive electronics"],
    never: ["Water or foam on live equipment"],
    range: ["abc"],
    ask: "For server and UPS rooms, ask us about CO2 or clean agent.",
  },
  {
    id: "F",
    name: "Cooking oil",
    what: "Hot oil and fat fires in kitchens.",
    examples: "Deep fryers, kadai oil, restaurant ranges",
    use: ["Wet chemical (Class F) extinguisher", "Fire blanket for small pans", "Turn off the heat"],
    never: ["Water: it can make burning oil explode"],
    range: [],
    ask: "Not in our listed range. Ask us for a kitchen (Class F) option.",
  },
];

/** P.A.S.S. — how to use a portable extinguisher. General guidance printed on most labels. */
export const pass = [
  { id: "pull", word: "Pull", body: "Pull the safety pin." },
  { id: "aim", word: "Aim", body: "Aim at the base of the fire." },
  { id: "squeeze", word: "Squeeze", body: "Squeeze the handle." },
  { id: "sweep", word: "Sweep", body: "Sweep side to side." },
] as const;
