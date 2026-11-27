import type { ReactNode, SVGProps } from "react";

/**
 * Original pictogram set in the visual language of fire-equipment signs: 48-unit grid, solid shapes with
 * 2.4-unit strokes. Drawn for this project — not copies of ISO 7010 artwork.
 */
export type PictogramName =
  | "extinguisher"
  | "hydrant"
  | "alarm"
  | "detector"
  | "callpoint"
  | "pipeline"
  | "valve"
  | "hosebox"
  | "pump"
  | "panel"
  | "ball"
  | "bucket"
  | "modular"
  | "factories"
  | "pharma"
  | "hospitals"
  | "offices"
  | "schools"
  | "hotels"
  | "apartments"
  | "shops"
  | "class-A"
  | "class-B"
  | "class-C"
  | "class-D"
  | "class-E"
  | "class-F"
  | "pass-pull"
  | "pass-aim"
  | "pass-squeeze"
  | "pass-sweep"
  | "flame"
  | "check"
  | "gauge";

const S = { fill: "none", stroke: "currentColor", strokeWidth: 2.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;
const F = { fill: "currentColor" } as const;
const flameSmall = (x: number, y: number, s = 1) => (
  <path
    {...F}
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M6 0c2.6 3.2 5 5.4 5 9.2A5 5 0 0 1 1 9.4c0-2.2 1-3.8 2.2-4.9.4 1.6 1.4 2.6 2.4 2.7C5.1 4.6 5.3 2.2 6 0z"
  />
);

const glyphs: Record<PictogramName, ReactNode> = {
  extinguisher: (
    <>
      <rect {...F} x="17" y="18" width="14" height="6.2" rx="3" />
      <rect {...F} x="17" y="26.2" width="14" height="16" rx="2.6" />
      <rect {...F} x="21" y="13.2" width="6" height="5.4" rx="1" />
      <path {...S} d="M18.4 13.4h12.2l3.6-2.6" />
      <path {...S} d="M27 15.4c6.6 0 9.6 3 9.6 8.6V35" />
      <path {...F} d="M34.4 34.6h4.4l-.9 6.4h-2.6z" />
    </>
  ),
  hydrant: (
    <>
      <path {...F} d="M16.6 17.4a7.4 7.4 0 0 1 14.8 0z" />
      <rect {...F} x="21.8" y="7.4" width="4.4" height="3.4" rx="1" />
      <rect {...F} x="14.6" y="17.8" width="18.8" height="3.2" rx="1" />
      <rect {...F} x="17" y="21.6" width="14" height="17.4" />
      <rect {...F} x="10.6" y="25" width="6.4" height="5.6" rx="1.2" />
      <rect {...F} x="31" y="25" width="6.4" height="5.6" rx="1.2" />
      <rect {...F} x="13.6" y="39.6" width="20.8" height="3.4" rx="1" />
    </>
  ),
  alarm: (
    <>
      <path {...F} d="M24 9.6c-6.2 0-10.2 4.6-10.2 10.6v7.6l-3.2 4.2h26.8l-3.2-4.2v-7.6C34.2 14.2 30.2 9.6 24 9.6z" />
      <circle {...F} cx="24" cy="35.8" r="3.2" />
      <path {...S} d="M7.6 15.6c-2.4 3.6-2.4 10.2 0 13.8M40.4 15.6c2.4 3.6 2.4 10.2 0 13.8" />
    </>
  ),
  detector: (
    <>
      <circle {...S} cx="24" cy="24" r="15.4" />
      <circle {...S} cx="24" cy="24" r="9" />
      <circle {...F} cx="24" cy="24" r="3.4" />
      <circle {...F} cx="34.6" cy="13.4" r="2" />
    </>
  ),
  callpoint: (
    <>
      <rect {...S} x="8.6" y="8.6" width="30.8" height="30.8" rx="4" />
      <rect {...F} x="15.6" y="15.6" width="16.8" height="16.8" rx="2" />
    </>
  ),
  pipeline: (
    <>
      <rect {...F} x="4" y="23" width="40" height="7.4" rx="1" />
      <rect {...F} x="12.6" y="19.6" width="3.4" height="14.2" rx="1" />
      <rect {...F} x="32" y="19.6" width="3.4" height="14.2" rx="1" />
      <rect {...F} x="22.8" y="12" width="2.4" height="11" />
      <ellipse {...S} cx="24" cy="10.4" rx="7.6" ry="2.8" />
      <circle {...S} cx="24" cy="38.6" r="3.4" />
    </>
  ),
  valve: (
    <>
      <rect {...F} x="4" y="27" width="10" height="8.4" rx="1" />
      <rect {...F} x="34" y="27" width="10" height="8.4" rx="1" />
      <path {...F} d="M14 23.6h20l3.2 7.6-3.2 7.6H14l-3.2-7.6z" />
      <rect {...F} x="22.8" y="12.4" width="2.4" height="11.2" />
      <ellipse {...S} cx="24" cy="10.8" rx="9" ry="3.2" />
    </>
  ),
  hosebox: (
    <>
      <rect {...S} x="8" y="7.6" width="32" height="32.8" rx="2.4" />
      <circle {...S} cx="24" cy="22.8" r="9" />
      <circle {...F} cx="24" cy="22.8" r="3.2" />
      <rect {...F} x="12.6" y="35" width="22.8" height="2.6" rx="1" />
    </>
  ),
  pump: (
    <>
      <rect {...F} x="5.6" y="16.6" width="19.4" height="16" rx="3" />
      <rect {...F} x="25" y="21.4" width="4" height="6.4" />
      <circle {...F} cx="36" cy="24.6" r="8.2" />
      <rect {...F} x="32.8" y="8.4" width="6.4" height="9" rx="1" />
      <rect {...F} x="4" y="35" width="40" height="3.2" rx="1" />
    </>
  ),
  panel: (
    <>
      <rect {...S} x="8" y="7.6" width="32" height="32.8" rx="3" />
      <rect {...F} x="13" y="12.8" width="22" height="8.4" rx="1.2" />
      <circle {...F} cx="14.6" cy="30" r="2.2" />
      <circle {...F} cx="20.8" cy="30" r="2.2" />
      <circle {...F} cx="27.2" cy="30" r="2.2" />
      <circle {...F} cx="33.4" cy="30" r="2.2" />
    </>
  ),
  ball: (
    <>
      <circle {...F} cx="24" cy="25.4" r="14.6" />
      <path fill="none" stroke="var(--picto-bg, #E64106)" strokeWidth="2" strokeLinecap="round" d="M10.6 20.6c8.6 3 18.2 3 26.8 0M12 32.6c7.8-2.6 16.2-2.6 24 0" />
      <rect {...F} x="21.6" y="6.4" width="4.8" height="5" rx="1" />
    </>
  ),
  bucket: (
    <>
      <path {...F} d="M11.4 18.6h25.2l-3 20.4a3 3 0 0 1-3 2.6H17.4a3 3 0 0 1-3-2.6z" />
      <path {...S} d="M11 18.6c0-8.6 26-8.6 26 0" />
    </>
  ),
  modular: (
    <>
      <rect {...F} x="8" y="6.6" width="32" height="3.4" rx="1" />
      <rect {...F} x="22.4" y="10" width="3.2" height="5" />
      <circle {...F} cx="24" cy="27.4" r="12.4" />
      <path {...S} d="M24 41.6v1.6M18 42l-1 1.4M30 42l1 1.4" />
    </>
  ),
  factories: <path {...F} d="M6 41V22.6l9.2 6v-6l9.2 6v-6l9.2 6V11.6h6.4V41z" />,
  pharma: (
    <>
      <path {...S} d="M18.6 7.8h10.8M20.8 8v11.4L10.8 37.2A3.2 3.2 0 0 0 13.6 42h20.8a3.2 3.2 0 0 0 2.8-4.8L27.2 19.4V8" />
      <path {...F} d="M14.4 31.2h19.2l3 5.4a1.6 1.6 0 0 1-1.4 2.4H12.8a1.6 1.6 0 0 1-1.4-2.4z" />
    </>
  ),
  hospitals: (
    <>
      <rect {...S} x="7.6" y="11" width="32.8" height="30" rx="2" />
      <path {...F} d="M20.8 16.8h6.4v5.4h5.4v6.4h-5.4V34h-6.4v-5.4h-5.4v-6.4h5.4z" />
    </>
  ),
  offices: (
    <>
      <rect {...S} x="13.6" y="6.4" width="20.8" height="35.6" rx="1.6" />
      {[0, 1, 2, 3, 4].map((r) =>
        [0, 1, 2].map((c) => <rect key={`${r}${c}`} {...F} x={17.6 + c * 5} y={11 + r * 6} width="3" height="3.4" rx=".4" />),
      )}
    </>
  ),
  schools: (
    <>
      <path {...S} d="M6.4 20.4L24 9.4l17.6 11" />
      <rect {...S} x="10.4" y="20.4" width="27.2" height="20.8" rx="1" />
      <rect {...F} x="21" y="29.6" width="6" height="11.6" rx=".6" />
      <circle {...F} cx="24" cy="18.8" r="2.4" />
    </>
  ),
  hotels: (
    <>
      <path {...F} d="M10.8 32.8a13.2 13.2 0 0 1 26.4 0z" />
      <rect {...F} x="7.4" y="33.6" width="33.2" height="3" rx="1.4" />
      <circle {...F} cx="24" cy="16.6" r="2.4" />
      <path {...S} d="M24 41.2v.4" />
    </>
  ),
  apartments: (
    <>
      <rect {...S} x="10" y="7.6" width="28" height="34.4" rx="1.6" />
      {[0, 1, 2, 3].map((r) =>
        [0, 1].map((c) => <rect key={`${r}${c}`} {...F} x={15.4 + c * 11.2} y={12.4 + r * 6.6} width="6" height="3.8" rx=".6" />),
      )}
    </>
  ),
  shops: (
    <>
      <path {...F} d="M7 18.6l3.4-8.4h27.2l3.4 8.4z" />
      <rect {...S} x="9.4" y="18.6" width="29.2" height="22.2" rx="1" />
      <rect {...F} x="20" y="28" width="8" height="12.8" rx=".6" />
    </>
  ),
  "class-A": (
    <>
      <path {...S} strokeWidth="3.2" d="M9.6 40.4l28.8-8.2M9.6 32.2l28.8 8.2" />
      {flameSmall(18, 6, 1.1)}
    </>
  ),
  "class-B": (
    <>
      <path {...F} d="M12.6 21.4h17.2l4 4v15.2a1.6 1.6 0 0 1-1.6 1.6H12.6A1.6 1.6 0 0 1 11 40.6V23a1.6 1.6 0 0 1 1.6-1.6z" />
      <path {...S} d="M16 21.4v-4h8.4v4M33.8 24.4l5.4-5.4" />
      {flameSmall(30, 4, 0.9)}
    </>
  ),
  "class-C": (
    <>
      <rect {...F} x="16.6" y="15.4" width="14.8" height="27.6" rx="7.4" />
      <rect {...F} x="21" y="9.4" width="6" height="6.4" rx="1" />
      {flameSmall(28, 2, 0.75)}
    </>
  ),
  "class-D": (
    <>
      <path {...F} d="M8 38.4l6-11.6h20l6 11.6z" />
      <path {...S} d="M14 26.8l4-5.4h12l4 5.4" />
      {flameSmall(18.4, 4.8, 0.95)}
    </>
  ),
  "class-E": <path {...F} d="M27.4 5.4L12.6 27h10.4l-3.2 15.6L35.4 20.4H25z" />,
  "class-F": (
    <>
      <path {...F} d="M6 27.4h26.4v3.4a8.2 8.2 0 0 1-8.2 8.2H14.2A8.2 8.2 0 0 1 6 30.8z" />
      <path {...S} strokeWidth="3.2" d="M32.4 29.4h9.8" />
      {flameSmall(10, 9.6, 0.95)}
      {flameSmall(19, 7.4, 1.1)}
    </>
  ),
  "pass-pull": (
    <>
      <circle {...S} strokeWidth="2.8" cx="16" cy="24" r="7.6" />
      <path {...S} strokeWidth="2.8" d="M23.6 24h18.2M35.6 18l6.2 6-6.2 6" />
    </>
  ),
  "pass-aim": (
    <>
      <path {...F} d="M5.4 31.6l15.2-6.8 2.2 4.6-15.2 6.8z" />
      <path {...S} strokeDasharray="2.4 3.6" d="M24.6 25.6l13.6-5.6M25 28.2h14.4M24.6 30.8l13.6 5.6" />
      <path {...S} strokeWidth="2.8" d="M40.4 41.4h5" />
    </>
  ),
  "pass-squeeze": (
    <>
      <path {...S} strokeWidth="2.8" d="M7.6 16.4h25.6l6.4-4.4M7.6 31.6h24.4" />
      <path {...S} d="M22 20v6.6M18.8 23.8L22 27l3.2-3.2" />
    </>
  ),
  "pass-sweep": (
    <>
      <path {...S} strokeWidth="2.8" d="M8.4 33a15.6 15.6 0 0 1 31.2 0" />
      <path {...S} strokeWidth="2.8" d="M4.6 29.4l3.8 3.8 3.8-3.8M35.8 29.4l3.8 3.8 3.8-3.8" />
    </>
  ),
  flame: <path {...F} d="M24 4.8c5.2 6.4 10.6 10.4 10.6 18.6a10.6 10.6 0 0 1-21.2.4c0-4.4 2-7.6 4.4-9.8.8 3 2.8 5.2 5 5.4-1.2-5.2-.2-10 1.2-14.6z" />,
  check: <path {...S} strokeWidth="3.6" d="M10.4 25.2l8.8 8.8 18.4-18.4" />,
  gauge: (
    <>
      <path {...S} d="M9.4 33a15 15 0 1 1 29.2 0" />
      <path {...S} strokeWidth="3" d="M24 30.4l7.4-9.6" />
      <circle {...F} cx="24" cy="30.6" r="3" />
    </>
  ),
};

type Props = SVGProps<SVGSVGElement> & { name: PictogramName; title?: string };

export function Pictogram({ name, title, ...rest }: Props) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden={title ? undefined : true} role={title ? "img" : undefined} {...rest}>
      {title ? <title>{title}</title> : null}
      {glyphs[name]}
    </svg>
  );
}
