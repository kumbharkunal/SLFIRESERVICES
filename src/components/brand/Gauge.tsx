import { cn } from "@/lib/cn";

/**
 * The brand's instrument: a fire-extinguisher-style pressure gauge whose needle always settles on READY.
 * Server-rendered and built in layers so the first-visit sweep stays cheap:
 *  - the dial is a static SVG, painted once;
 *  - the needle is its own SVG, rotated by a CSS keyframe on the element itself (a composited transform);
 *  - the RECHARGE → READY readout is HTML text that only changes opacity;
 *  - the hub and glass sit on top, static.
 * The sweep is pure CSS (globals.css → .gauge-needle), so it runs at first paint with no JavaScript.
 */

const C = 200;
const polar = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180;
  return [C + r * Math.sin(a), C - r * Math.cos(a)] as const;
};
const arc = (from: number, to: number, r: number) => {
  const [x1, y1] = polar(from, r);
  const [x2, y2] = polar(to, r);
  const large = to - from > 180 ? 1 : 0;
  return `M${x1.toFixed(2)} ${y1.toFixed(2)}A${r} ${r} 0 ${large} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
};

const ticks = Array.from({ length: 41 }, (_, i) => -120 + i * 6);

// A soft grounded shadow as a gradient: a filter here would be re-rasterised on every frame of the sweep.
const shadowStyle = { background: "radial-gradient(closest-side, rgb(0 0 0 / 0.5) 72%, rgb(0 0 0 / 0))" };

type Props = { className?: string; intro?: boolean; idPrefix?: string; decorative?: boolean; shadow?: boolean };

export function Gauge({ className, intro = true, idPrefix = "g", decorative = false, shadow = true }: Props) {
  const id = (s: string) => `${idPrefix}-${s}`;
  return (
    <div
      className={cn("gauge @container relative aspect-square", className)}
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": "Pressure gauge with its needle settled in the READY band" })}
    >
      {shadow && <div aria-hidden="true" className="absolute -inset-[8%] translate-y-[5%] rounded-full" style={shadowStyle} />}

      {/* dial (static) */}
      <svg viewBox="0 0 400 400" className="absolute inset-0 size-full" aria-hidden="true">
        <defs>
          <linearGradient id={id("bezel")} x1="0.15" y1="0" x2="0.85" y2="1">
            <stop offset="0" stopColor="#5A514A" />
            <stop offset="0.45" stopColor="#2A2522" />
            <stop offset="1" stopColor="#120E0B" />
          </linearGradient>
          <linearGradient id={id("rim")} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FBF7F1" stopOpacity="0.28" />
            <stop offset="0.5" stopColor="#FBF7F1" stopOpacity="0" />
            <stop offset="1" stopColor="#F89908" stopOpacity="0.22" />
          </linearGradient>
          <radialGradient id={id("face")} cx="0.5" cy="0.42" r="0.62">
            <stop offset="0" stopColor="#2C2622" />
            <stop offset="0.75" stopColor="#17120F" />
            <stop offset="1" stopColor="#0E0B09" />
          </radialGradient>
          <path id={id("lbl-left")} d={arc(-114, -56, 165)} />
          <path id={id("lbl-top")} d={arc(-28, 28, 165)} />
          <path id={id("lbl-right")} d={arc(56, 114, 165)} />
        </defs>

        {/* bezel + rim light */}
        <circle cx={C} cy={C} r="197" fill={`url(#${id("bezel")})`} />
        <circle cx={C} cy={C} r="196" fill="none" stroke={`url(#${id("rim")})`} strokeWidth="2" />
        <circle cx={C} cy={C} r="181" fill="#0B0907" />
        <circle cx={C} cy={C} r="176" fill={`url(#${id("face")})`} />

        {/* bands: RECHARGE · READY · OVER */}
        <path d={arc(-120, -50, 152)} fill="none" stroke="#E64106" strokeWidth="13" />
        <path d={arc(-36, 36, 152)} fill="none" stroke="#FBF7F1" strokeWidth="13" />
        <path d={arc(50, 120, 152)} fill="none" stroke="#F89908" strokeWidth="13" />

        {/* ticks */}
        <g stroke="#B9AFA6" strokeLinecap="round">
          {ticks.map((t) => {
            const major = t % 30 === 0;
            const [x1, y1] = polar(t, major ? 128 : 134);
            const [x2, y2] = polar(t, 141);
            return (
              <line
                key={t}
                x1={x1.toFixed(2)}
                y1={y1.toFixed(2)}
                x2={x2.toFixed(2)}
                y2={y2.toFixed(2)}
                strokeWidth={major ? 2.4 : 1.2}
                strokeOpacity={major ? 0.9 : 0.55}
              />
            );
          })}
        </g>

        {/* dial printing */}
        <g fontFamily="var(--font-mono)" fontSize="9.5" letterSpacing="2.4" textAnchor="middle">
          <text fill="#E64106">
            <textPath href={`#${id("lbl-left")}`} startOffset="50%">
              RECHARGE
            </textPath>
          </text>
          <text fill="#FBF7F1" fontWeight="700">
            <textPath href={`#${id("lbl-top")}`} startOffset="50%">
              READY
            </textPath>
          </text>
          <text fill="#F89908">
            <textPath href={`#${id("lbl-right")}`} startOffset="50%">
              OVER
            </textPath>
          </text>
          <text x={C} y="258" fill="#B9AFA6" fontSize="9.5" letterSpacing="2.4">
            SL FIRE SERVICE
          </text>
          <text x={C} y="272" fill="#6B625B" fontSize="7.5" letterSpacing="2">
            BENGALURU · PRESSURE CHECKED
          </text>
        </g>

        {/* readout window (its text is the HTML layer below) */}
        <rect x="150" y="291" width="100" height="27" rx="4" fill="#090706" stroke="#3A332E" />
      </svg>

      {/* readout: the window spans x 150–250, y 291–318 of the 400 box; 11-unit type = 2.75cqi */}
      <span className="absolute top-[72.75%] left-[37.5%] grid h-[6.75%] w-1/4 place-items-center font-mono text-[2.75cqi] leading-none font-bold tracking-[0.6cqi]">
        <span className={cn("col-start-1 row-start-1 pl-[0.6cqi] text-red", intro ? "gauge-readout-recharge" : "opacity-0")}>RECHARGE</span>
        <span className={cn("col-start-1 row-start-1 pl-[0.6cqi] text-amber", intro && "gauge-readout-ready")}>READY</span>
      </span>

      {/* needle: rotates about the centre of its own box, which is the hub */}
      <svg viewBox="0 0 400 400" className={cn("gauge-needle absolute inset-0 size-full", intro && "gauge-needle--intro")} aria-hidden="true">
        <polygon points="202,62 207,200 202,236 197,200" fill="#000" opacity="0.38" />
        <polygon points="200,58 205.2,200 200,233 194.8,200" fill="#FBF7F1" />
        <polygon points="200,58 202.6,102 197.4,102" fill="#E64106" />
      </svg>

      {/* hub + glass (static, above the needle) */}
      <svg viewBox="0 0 400 400" className="pointer-events-none absolute inset-0 size-full" aria-hidden="true">
        <defs>
          <radialGradient id={id("brass")} cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#FFD27A" />
            <stop offset="0.45" stopColor="#F89908" />
            <stop offset="1" stopColor="#8A3A06" />
          </radialGradient>
          <linearGradient id={id("glass")} x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0" stopColor="#FFFFFF" stopOpacity="0.13" />
            <stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>
        <circle cx={C} cy={C} r="17.5" fill={`url(#${id("brass")})`} />
        <circle cx={C} cy={C} r="6" fill="#15110E" />
        <circle cx="195" cy="194" r="3" fill="#FFF" opacity="0.35" />
        <path d="M58 168A146 146 0 0 1 228 56a170 170 0 0 0-150 128z" fill={`url(#${id("glass")})`} opacity="0.8" />
      </svg>
    </div>
  );
}

/** Small gauge used for stat dials. Needle eases to READY when its parent gets `.is-in`. */
export function MiniGauge({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={cn("mini-gauge", className)} aria-hidden="true">
      <path d="M14 70a46 46 0 0 1 92 0" fill="none" stroke="currentColor" strokeOpacity="0.18" strokeWidth="8" />
      <path d="M14 70a46 46 0 0 1 22-39.2" fill="none" stroke="#E64106" strokeWidth="8" />
      <path d="M46.6 26.4a46 46 0 0 1 26.8 0" fill="none" stroke="currentColor" strokeWidth="8" />
      <path d="M84 30.8A46 46 0 0 1 106 70" fill="none" stroke="#F89908" strokeWidth="8" />
      <g className="mini-gauge-needle">
        <polygon points="60,24 63,70 60,78 57,70" fill="currentColor" />
      </g>
      <circle cx="60" cy="70" r="6" fill="#F89908" />
    </svg>
  );
}
