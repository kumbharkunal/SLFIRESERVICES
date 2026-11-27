import type { DrawingId } from "@/content/site";

/**
 * Technical line drawings for the equipment label cards (viewBox 0 0 200 260).
 * Original artwork. Dimension callouts appear only where the client's listing gives real figures.
 * Stroked elements carry `data-draw` so they can be drawn on with DrawSVG; fills carry `data-fill`.
 */

const INK = "var(--color-soot-900)";
const s = { fill: "none", stroke: INK, strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "data-draw": "" } as const;
const thin = { ...s, strokeWidth: 1, strokeOpacity: 0.55 } as const;

/* ── Extinguisher silhouettes per capacity (MorphSVG targets) ── */
export const EXT_CAPS = ["1 kg", "2 kg", "4 kg", "5 kg", "9 kg"] as const;
const EXT_DIMS: Record<string, [number, number]> = {
  "1 kg": [44, 104],
  "2 kg": [52, 122],
  "4 kg": [62, 146],
  "5 kg": [66, 156],
  "9 kg": [80, 176],
};
const BASE = 238;
export function extBody(cap: string) {
  const [w, h] = EXT_DIMS[cap] ?? EXT_DIMS["4 kg"];
  const x0 = 100 - w / 2;
  const x1 = 100 + w / 2;
  const yt = BASE - h;
  const rt = w * 0.4;
  const rb = 7;
  const f = (n: number) => n.toFixed(1);
  return `M${f(x0)} ${f(yt + rt)}A${f(rt)} ${f(rt)} 0 0 1 ${f(x0 + rt)} ${f(yt)}L${f(x1 - rt)} ${f(yt)}A${f(rt)} ${f(rt)} 0 0 1 ${f(x1)} ${f(yt + rt)}L${f(x1)} ${f(BASE - rb)}A${rb} ${rb} 0 0 1 ${f(x1 - rb)} ${BASE}L${f(x0 + rb)} ${BASE}A${rb} ${rb} 0 0 1 ${f(x0)} ${f(BASE - rb)}Z`;
}
export function extBand(cap: string) {
  const [w, h] = EXT_DIMS[cap] ?? EXT_DIMS["4 kg"];
  const x0 = 100 - w / 2 + 6;
  const yt = BASE - h;
  const y0 = yt + h * 0.34;
  const y1 = yt + h * 0.66;
  return `M${x0.toFixed(1)} ${y0.toFixed(1)}H${(200 - x0).toFixed(1)}V${y1.toFixed(1)}H${x0.toFixed(1)}Z`;
}
export function extHose(cap: string) {
  const [w, h] = EXT_DIMS[cap] ?? EXT_DIMS["4 kg"];
  const yt = BASE - h;
  const xr = 100 + w / 2;
  return `M108 ${(yt - 14).toFixed(1)}C${(xr + 26).toFixed(1)} ${(yt - 12).toFixed(1)} ${(xr + 22).toFixed(1)} ${(yt + 30).toFixed(1)} ${(xr + 20).toFixed(1)} ${(BASE - 46).toFixed(1)}`;
}
export function extHeadY(cap: string) {
  const [, h] = EXT_DIMS[cap] ?? EXT_DIMS["4 kg"];
  return BASE - h;
}

function Extinguisher({ cap }: { cap: string }) {
  const yt = extHeadY(cap);
  const [w] = EXT_DIMS[cap] ?? EXT_DIMS["4 kg"];
  const xr = 100 + w / 2;
  return (
    <>
      <path className="ext-body" d={extBody(cap)} fill="#E64106" data-fill="" />
      <path className="ext-body-line" d={extBody(cap)} {...s} />
      <path className="ext-band" d={extBand(cap)} fill="#FBF7F1" stroke={INK} strokeWidth="1.2" data-fill="" />
      <g className="ext-head" transform={`translate(0 ${yt})`}>
        <rect x="92" y="-16" width="16" height="16" rx="2" {...s} />
        <path {...s} d="M86 -20h30l14 -8" />
        <path {...s} d="M88 -14h-8" />
        <circle cx="100" cy="-26" r="6" {...s} />
        <path {...s} d="M100 -26l3 -3" />
      </g>
      <path className="ext-hose" d={extHose(cap)} {...s} strokeWidth="2.4" />
      <path className="ext-horn" d={`M${(xr + 15).toFixed(1)} ${BASE - 46}h10l-2 16h-6z`} fill="#2A2522" data-fill="" />
      <path {...thin} strokeDasharray="3 4" d="M30 238h140" />
    </>
  );
}

function Dim({ x1, y1, x2, y2, label, vertical = false }: { x1: number; y1: number; x2: number; y2: number; label: string; vertical?: boolean }) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return (
    <g>
      <path {...thin} d={`M${x1} ${y1}L${x2} ${y2}`} />
      {vertical ? (
        <path {...thin} d={`M${x1 - 4} ${y1}h8M${x2 - 4} ${y2}h8`} />
      ) : (
        <path {...thin} d={`M${x1} ${y1 - 4}v8M${x2} ${y2 - 4}v8`} />
      )}
      <text
        x={vertical ? mx + 8 : mx}
        y={vertical ? my + 3 : my - 7}
        textAnchor={vertical ? "start" : "middle"}
        fontFamily="var(--font-mono)"
        fontSize="8"
        letterSpacing="0.8"
        fill="var(--color-stone)"
      >
        {label}
      </text>
    </g>
  );
}

export function EquipmentDrawing({ id, cap }: { id: DrawingId; cap?: string }) {
  let body: React.ReactNode = null;
  switch (id) {
    case "extinguisher":
      body = <Extinguisher cap={cap ?? "4 kg"} />;
      break;
    case "modular":
      body = (
        <>
          <path {...s} d="M40 30h120" strokeWidth="3" />
          <path {...s} d="M100 30v26M86 56h28" />
          <circle cx="100" cy="122" r="58" fill="#E64106" data-fill="" />
          <circle cx="100" cy="122" r="58" {...s} />
          <path {...s} d="M58 104c28 8 56 8 84 0M56 136c30 9 58 9 88 0" strokeOpacity="0.7" />
          <path {...s} d="M100 180v14M94 194h12l-2 8h-8z" />
          <Dim x1={172} y1={30} x2={172} y2={202} label="≈ 380 mm" vertical />
        </>
      );
      break;
    case "ball":
      body = (
        <>
          <circle cx="100" cy="136" r="66" fill="#E64106" data-fill="" />
          <circle cx="100" cy="136" r="66" {...s} />
          <path {...s} d="M36 120c40 14 88 14 128 0M38 160c38-12 86-12 124 0" />
          <path {...s} d="M100 70V52M88 52h24" />
          <Dim x1={34} y1={220} x2={166} y2={220} label="Ø 18 cm" />
        </>
      );
      break;
    case "bucket":
      body = (
        <>
          <path d="M58 92h84l-10 128a8 8 0 0 1-8 7H76a8 8 0 0 1-8-7z" fill="#E64106" data-fill="" />
          <path {...s} d="M58 92h84l-10 128a8 8 0 0 1-8 7H76a8 8 0 0 1-8-7z" />
          <path {...s} d="M56 92c0-56 88-56 88 0" />
          <path {...s} d="M62 112h76" strokeOpacity="0.6" />
          <text x="100" y="170" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fontWeight="700" letterSpacing="1.5" fill="#FBF7F1">8 L</text>
        </>
      );
      break;
    case "panel":
    case "panel-addressable": {
      const tall = id === "panel-addressable";
      body = (
        <>
          <rect x="40" y={tall ? 50 : 70} width="120" height={tall ? 170 : 140} rx="6" fill="#E64106" data-fill="" />
          <rect x="40" y={tall ? 50 : 70} width="120" height={tall ? 170 : 140} rx="6" {...s} />
          <rect x="54" y={tall ? 66 : 86} width="92" height={tall ? 46 : 32} rx="3" fill="#15110E" data-fill="" />
          <path {...s} d={`M62 ${tall ? 80 : 98}h48M62 ${tall ? 92 : 108}h30`} stroke="#F89908" />
          {(tall ? [130, 146, 162] : [134, 150]).map((y) =>
            [64, 84, 104, 124].map((x) => <circle key={`${x}${y}`} cx={x} cy={y} r={tall ? 5 : 4.5} {...s} />),
          )}
          {tall ? (
            <Dim x1={40} y1={236} x2={160} y2={236} label="16 × 10 in" />
          ) : (
            <Dim x1={40} y1={226} x2={160} y2={226} label="13 × 9 × 4 in" />
          )}
        </>
      );
      break;
    }
    case "pump-panel":
      body = (
        <>
          <rect x="52" y="34" width="96" height="196" rx="5" fill="#E64106" data-fill="" />
          <rect x="52" y="34" width="96" height="196" rx="5" {...s} />
          <path {...s} d="M100 34v196" strokeOpacity="0.6" />
          {[64, 100, 136].map((y) => (
            <g key={y}>
              <circle cx="76" cy={y} r="9" {...s} />
              <circle cx="124" cy={y} r="5" {...s} />
            </g>
          ))}
          <path {...s} d="M68 176h16M116 176h16M68 196h16M116 196h16" />
        </>
      );
      break;
    case "pump":
      body = (
        <>
          <rect x="24" y="114" width="86" height="64" rx="8" fill="#E64106" data-fill="" />
          <rect x="24" y="114" width="86" height="64" rx="8" {...s} />
          {[130, 146, 162].map((y) => (
            <path key={y} {...s} d={`M34 ${y}h66`} strokeOpacity="0.5" />
          ))}
          <path {...s} d="M110 136h16v20h-16" />
          <circle cx="150" cy="146" r="28" fill="#E64106" data-fill="" />
          <circle cx="150" cy="146" r="28" {...s} />
          <circle cx="150" cy="146" r="8" {...s} />
          <path {...s} d="M140 118V84h20v34" />
          <path {...s} d="M134 84h32" strokeWidth="3" />
          <path {...s} d="M178 146h14" strokeWidth="3" />
          <path {...s} d="M14 190h172" strokeWidth="3" />
          <path {...s} d="M30 178v12M104 178v12M136 174v16M164 174v16" />
        </>
      );
      break;
    case "valve":
      body = (
        <>
          <path d="M60 150l14-24h52l14 24-14 24H74z" fill="#E64106" data-fill="" />
          <path {...s} d="M60 150l14-24h52l14 24-14 24H74z" />
          <path {...s} d="M30 138h30v24H30zM140 138h30v24h-30z" />
          <path {...s} d="M24 132v36M176 132v36" strokeWidth="3" />
          <path {...s} d="M100 126V78" />
          <ellipse cx="100" cy="72" rx="34" ry="10" {...s} strokeWidth="2.2" />
          <path {...s} d="M66 72h68M100 62v20" strokeOpacity="0.6" />
          <Dim x1={24} y1={206} x2={176} y2={206} label="4 in · 1.5 MPa" />
        </>
      );
      break;
    case "hosebox":
      body = (
        <>
          <rect x="34" y="52" width="132" height="150" rx="4" fill="#E64106" data-fill="" />
          <rect x="34" y="52" width="132" height="150" rx="4" {...s} />
          <path {...s} d="M100 52v150" />
          <rect x="44" y="64" width="46" height="126" rx="2" {...s} strokeOpacity="0.6" />
          <rect x="110" y="64" width="46" height="126" rx="2" {...s} strokeOpacity="0.6" />
          <circle cx="133" cy="112" r="17" {...s} />
          <circle cx="133" cy="112" r="6" {...s} />
          <path {...s} d="M54 160c10-6 20-6 30 0" />
          <Dim x1={34} y1={222} x2={166} y2={222} label="750 × 650 × 250 mm" />
        </>
      );
      break;
  }
  return (
    <svg viewBox="0 0 200 260" className="equipment-drawing h-full w-full overflow-visible" aria-hidden="true">
      {body}
    </svg>
  );
}
