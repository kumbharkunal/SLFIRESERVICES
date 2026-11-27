/**
 * Motion tokens shared by GSAP and Motion (see DESIGN.md §6).
 * GSAP eases are registered under the same names in lib/gsap.ts ("slOut", "slInOut", "slIn", "slNeedle").
 */
export const dur = {
  instant: 0.12,
  fast: 0.2,
  base: 0.32,
  slow: 0.6,
  scene: 0.9,
  needle: 1.0,
} as const;

/** cubic-bezier control points (Motion accepts these arrays directly). */
export const ease = {
  out: [0.16, 1, 0.3, 1],
  inOut: [0.65, 0, 0.35, 1],
  in: [0.55, 0, 1, 0.45],
} as const satisfies Record<string, readonly [number, number, number, number]>;

export const spring = {
  menu: { type: "spring", stiffness: 420, damping: 40, mass: 1 },
  indicator: { type: "spring", stiffness: 500, damping: 42, mass: 1 },
  press: { type: "spring", stiffness: 700, damping: 34, mass: 0.6 },
} as const;

export const stagger = { tight: 0.04, base: 0.06 } as const;
export const scrub = { desktop: 0.6, touch: 0.3 } as const;

/** Media queries used with gsap.matchMedia() everywhere, so every effect has a mobile and a reduced variant. */
export const mq = {
  desktop: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 1023.98px) and (prefers-reduced-motion: no-preference)",
  reduce: "(prefers-reduced-motion: reduce)",
} as const;
