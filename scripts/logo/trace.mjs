#!/usr/bin/env node
/**
 * Logo trace, steps 2 and 3:
 *   2. Trace each layer mask with potrace and rebuild the SVG, using the gradients sampled by segment.py.
 *   3. Compare against the source: per-layer IoU at 1× and a 400% overlay for visual checks.
 *
 * Usage: node scripts/logo/trace.mjs <seg_dir> [--out public/brand]
 */
import potrace from "potrace";
import sharp from "sharp";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const seg = process.argv[2];
const outIdx = process.argv.indexOf("--out");
const outDir = outIdx > 0 ? process.argv[outIdx + 1] : null;
const meta = JSON.parse(await readFile(path.join(seg, "layers.json"), "utf8"));
const [W, H] = meta._canvas.size;
const [vx, vy, vw, vh] = meta._canvas.viewBox;

const ORDER = ["flame", "flame-red", "flame-amber", "swoosh", "fireword", "sl", "extinguisher", "ext-flame", "service"];
const MARK = ["flame", "flame-red", "flame-amber", "swoosh"];

const params = {
  turdSize: 6,
  alphaMax: 1.0,
  optCurve: true,
  optTolerance: 0.25,
  threshold: 128,
  blackOnWhite: true,
};

function trace(file, extra = {}) {
  return new Promise((resolve, reject) => {
    const p = new potrace.Potrace({ ...params, ...extra });
    p.loadImage(file, (err) => {
      if (err) return reject(err);
      const tag = p.getPathTag();
      const d = /d="([^"]+)"/.exec(tag)?.[1];
      resolve(d);
    });
  });
}

/** Potrace emits absolute M/C/L commands only, so every number pair is an (x, y) point. */
function transformPath(d, ox, oy, s) {
  let i = 0;
  return d.replace(/-?\d*\.?\d+(?:e-?\d+)?/gi, (num) => {
    const v = parseFloat(num);
    const out = i % 2 === 0 ? ox + v / s : oy + v / s;
    i++;
    return (Math.round(out * 100) / 100).toString();
  });
}

const paths = {};
const localPaths = {};
for (const name of ORDER) {
  const m = meta[name];
  const s = m.scale ?? 1;
  const fine = name === "extinguisher" || name === "ext-flame";
  const local = await trace(path.join(seg, `${name}.png`), s > 1 ? { turdSize: 60, optTolerance: fine ? 0.8 : 2.4 } : {});
  localPaths[name] = local;
  paths[name] = s > 1 ? transformPath(local, m.offset[0], m.offset[1], s) : local;
}

function gradient(name) {
  const { bbox, axis, stops } = meta[name];
  const [x0, y0, x1, y1] = bbox;
  const coords =
    axis === "x"
      ? `x1="${x0}" y1="${(y0 + y1) / 2}" x2="${x1}" y2="${(y0 + y1) / 2}"`
      : `x1="${(x0 + x1) / 2}" y1="${y0}" x2="${(x0 + x1) / 2}" y2="${y1}"`;
  return `<linearGradient id="sl-${name}" gradientUnits="userSpaceOnUse" ${coords}>${stops
    .map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`)
    .join("")}</linearGradient>`;
}

function build(names, viewBox, title) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox.join(" ")}" role="img" aria-label="${title}">
<title>${title}</title>
<defs>${names.map(gradient).join("")}</defs>
${names.map((n) => `<path fill="url(#sl-${n})" fill-rule="evenodd" d="${paths[n]}"/>`).join("\n")}
</svg>
`;
}

const logo = build(ORDER, [vx, vy, vw, vh], "SL Fire Service");
const markBox = (() => {
  const xs = [], ys = [];
  for (const n of MARK) {
    const [a, b, c, d] = meta[n].bbox;
    xs.push(a, c);
    ys.push(b, d);
  }
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const size = Math.max(x1 - x0, y1 - y0) + 16;
  return [Math.round((x0 + x1) / 2 - size / 2), Math.round((y0 + y1) / 2 - size / 2), size, size];
})();
const mark = build(MARK, markBox, "SL Fire Service flame mark");

await writeFile(path.join(seg, "logo.svg"), logo);
await writeFile(path.join(seg, "mark.svg"), mark);
if (outDir) {
  await mkdir(outDir, { recursive: true });
  await writeFile(path.join(outDir, "logo.svg"), logo);
  await writeFile(path.join(outDir, "mark.svg"), mark);
}

/* ── Compare: per-layer IoU at 1×, plus composite render diff ── */
async function renderLayerMask(name) {
  const { width: mw, height: mh } = await sharp(path.join(seg, `${name}.png`)).metadata();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${mw}" height="${mh}" viewBox="0 0 ${mw} ${mh}"><rect width="100%" height="100%" fill="#fff"/><path fill="#000" fill-rule="evenodd" d="${localPaths[name]}"/></svg>`;
  return sharp(Buffer.from(svg)).greyscale().raw().toBuffer();
}
async function loadMask(name) {
  return sharp(path.join(seg, `${name}.png`)).greyscale().raw().toBuffer();
}
let report = [];
for (const name of ORDER) {
  const a = await renderLayerMask(name);
  const b = await loadMask(name);
  let inter = 0, uni = 0;
  for (let i = 0; i < a.length; i++) {
    const pa = a[i] < 128, pb = b[i] < 128;
    if (pa && pb) inter++;
    if (pa || pb) uni++;
  }
  report.push({ layer: name, iou: +(inter / uni).toFixed(4) });
}
console.table(report);

// Full-colour render vs composite (white background), mean abs error inside the logo bbox.
const fullSvg = logo.replace(`viewBox="${vx} ${vy} ${vw} ${vh}"`, `width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"`).replace("<defs>", `<rect width="100%" height="100%" fill="#fff"/><defs>`);
const rendered = await sharp(Buffer.from(fullSvg)).removeAlpha().raw().toBuffer();
const comp = await sharp(path.join(seg, "composite.png")).removeAlpha().raw().toBuffer();
let err = 0, n = 0;
for (let y = vy; y < vy + vh; y++) {
  for (let x = vx; x < vx + vw; x++) {
    const i = (y * W + x) * 3;
    err += Math.abs(rendered[i] - comp[i]) + Math.abs(rendered[i + 1] - comp[i + 1]) + Math.abs(rendered[i + 2] - comp[i + 2]);
    n += 3;
  }
}
console.log("mean abs colour error (0-255) inside logo box:", (err / n).toFixed(2));

// 400% overlays: original | trace, for three regions.
const regions = {
  flame: [225, 330, 320, 380],
  sl: [590, 398, 330, 210],
  ext: [1075, 385, 90, 225],
};
const renderedPng = await sharp(Buffer.from(fullSvg)).png().toBuffer();
for (const [name, [x, y, w, h]] of Object.entries(regions)) {
  const a = await sharp(path.join(seg, "composite.png")).extract({ left: x, top: y, width: w, height: h }).resize(w * 4, h * 4, { kernel: "nearest" }).png().toBuffer();
  const b = await sharp(renderedPng).extract({ left: x, top: y, width: w, height: h }).resize(w * 4, h * 4, { kernel: "nearest" }).png().toBuffer();
  await sharp({ create: { width: w * 8 + 16, height: h * 4, channels: 3, background: "#888" } })
    .composite([{ input: a, left: 0, top: 0 }, { input: b, left: w * 4 + 16, top: 0 }])
    .png()
    .toFile(path.join(seg, `compare-${name}-400.png`));
}
// Difference overlay of the whole logo (trace drawn at 50% over the original).
const diffFull = await sharp(path.join(seg, "composite.png"))
  .composite([{ input: renderedPng, blend: "difference" }])
  .png()
  .toBuffer();
await sharp(diffFull)
  .extract({ left: vx, top: vy, width: vw, height: vh })
  .png()
  .toFile(path.join(seg, "compare-difference.png"));
console.log("wrote", seg);
