/**
 * FAQ — general guidance. EVERY answer is flagged for client review before launch.
 *
 * Sources (see research/competitors.md §5):
 * - IS 2190:2010 cl. 11.12–11.14 (inspection/maintenance), cl. 15.1.1 (recharge after use),
 *   Annex D (refill/discharge test: powder 3 yrs, CO2 5 yrs), Annex E (hydraulic test), Annex F (service life:
 *   10 yrs; CO2 15 yrs) — https://archive.org/details/gov.in.is.2190.2010
 *   IS 2190:2024 replaces it (paywalled, not read) — check the figures before launch.
 * - Karnataka State Fire & Emergency Services, NOC services — https://ksfes.karnataka.gov.in/160/no-objection-certificate/en
 * - National Building Code 2016, Part 2 cl. 12.2.5.1 (15 m / 500 m² triggers), Part 4 (fire & life safety)
 *   — https://archive.org/details/nationalbuilding01
 *
 * Refilling and AMC are NOT confirmed SL Fire Service offerings (TODO) — answers don't promise them.
 */

export type Faq = { id: string; q: string; a: string[]; needsClientReview: true };

export const faqs: Faq[] = [
  {
    id: "check",
    q: "How often should extinguishers be checked?",
    a: [
      "Give every extinguisher a quick look once a month: it should be in place, sealed, undamaged, and the gauge needle in the green or READY band.",
      "Have a trained person maintain them at least once a year. The Indian code of practice, IS 2190, sets these intervals.",
    ],
    needsClientReview: true,
  },
  {
    id: "refill",
    q: "When does an extinguisher need a refill?",
    a: [
      "Straight after any use, even a short burst. Also when the gauge needle drops out of the READY band, or the seal is broken.",
      "Under IS 2190, stored-pressure powder units are also discharged and refilled on a schedule, every three years. CO2 units go every five.",
      "Tell us what you have and we'll tell you what it needs.",
    ],
    needsClientReview: true,
  },
  {
    id: "which",
    q: "Which extinguisher should I keep at home, in an office or in a kitchen?",
    a: [
      "For most homes, shops and offices, an ABC powder extinguisher covers solids, liquids, gases and electrical fires. 2 kg to 4 kg is a common size near exits and kitchens.",
      "Server and UPS rooms are better served by CO2 or clean agent. Commercial kitchens with deep fryers need a Class F wet-chemical unit.",
      "Use the fire-class guide above, or send us a photo of the space.",
    ],
    needsClientReview: true,
  },
  {
    id: "amc",
    q: "What is an AMC, and do I need one?",
    a: [
      "An annual maintenance contract puts your fire equipment on a fixed schedule: inspections, servicing, test records and refills, handled by one team.",
      "Buildings with hydrants, pumps and alarm panels usually need one. Ask us what we can cover for your site.",
    ],
    needsClientReview: true,
  },
  {
    id: "noc",
    q: "Does my building need a fire NOC in Karnataka?",
    a: [
      "Fire NOCs and clearance certificates in Karnataka come from the Karnataka State Fire and Emergency Services.",
      "Under the National Building Code, buildings 15 m or taller, and many schools, hospitals, offices, shops, factories and warehouses above 500 m², need fire-department approval.",
      "Your architect or the department can confirm what applies to you. We can install and test the systems the approval asks for.",
    ],
    needsClientReview: true,
  },
  {
    id: "life",
    q: "How long does an extinguisher last?",
    a: [
      "IS 2190 sets a service life of 10 years from manufacture for powder, water, foam and clean-agent units, and 15 years for CO2.",
      "It also calls for regular pressure tests in between. A unit that fails a test is replaced sooner.",
    ],
    needsClientReview: true,
  },
];
