#!/usr/bin/env node
/**
 * Image pipeline — turns the PNGs you drop in into right-sized WebP + AVIF.
 *
 *   npm run images            (also runs automatically before `dev` and `build`)
 *   npm run images -- --force (rebuild everything)
 *
 * For each slot in src/content/images.manifest.json:
 *   • PNG/JPEG at public/<src>     → crop to the slot ratio around its focal point, resize to maxWidth,
 *                                     write <name>.<hash>.webp + .avif next to it (new hash, new URL).
 *   • PNG missing                  → render a brand-tinted placeholder to the same outputs,
 *                                     so the site always looks finished.
 * Results (size, blur placeholder, placeholder flag) go to src/content/images.generated.json.
 */
import sharp from "sharp";
import { createHash } from "node:crypto";
import { readFile, writeFile, stat, access, rm } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const force = process.argv.includes("--force");
const manifestPath = path.join(root, "src/content/images.manifest.json");
const generatedPath = path.join(root, "src/content/images.generated.json");
const PLACEHOLDER_VERSION = "ph-v3";

const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
let previous = {};
try {
  previous = JSON.parse(await readFile(generatedPath, "utf8"));
} catch {}

const exists = async (p) => {
  try {
    await access(p);
    return true;
  } catch {
    return false;
  }
};

/* Simple line pictograms for placeholders (48-unit grid, drawn as strokes). */
const PICTOS = {
  hydrant:
    "M18 40h12M20 40V20a4 4 0 0 1 4-4 4 4 0 0 1 4 4v20M16 26h4M28 26h4M22 12h4M24 12V9M19 16h10",
  alarm:
    "M10 30a14 14 0 0 1 28 0M14 30a10 10 0 0 1 20 0M18 30a6 6 0 0 1 12 0M8 34h32M24 30v-2",
  pipeline:
    "M6 18h20a4 4 0 0 1 4 4v20M6 26h12a4 4 0 0 1 4 4v12M30 12v6M26 12h8M38 22h4v12h-4",
  gauge:
    "M24 40a16 16 0 1 1 0-32 16 16 0 0 1 0 32ZM24 24l8-8M14 30l2-1M34 30l-2-1M24 12v3M13 18l2 2M35 18l-2 2",
};

function placeholderSvg(w, h, picto, focal) {
  const [fx, fy] = focal;
  const gx = Math.round(w * fx);
  const gy = Math.round(h * fy);
  const size = Math.round(Math.min(w, h) * 0.34);
  const s = size / 48;
  const dots = [];
  const step = Math.round(Math.max(w, h) / 46);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#211B17"/>
      <stop offset="1" stop-color="#110D0B"/>
    </linearGradient>
    <radialGradient id="ember" cx="${fx}" cy="${Math.min(0.95, fy + 0.35)}" r="0.75">
      <stop offset="0" stop-color="#F48A09" stop-opacity="0.42"/>
      <stop offset="0.35" stop-color="#E64106" stop-opacity="0.16"/>
      <stop offset="1" stop-color="#15110E" stop-opacity="0"/>
    </radialGradient>
    <pattern id="dots" width="${step}" height="${step}" patternUnits="userSpaceOnUse">
      <circle cx="${step / 2}" cy="${step / 2}" r="${Math.max(1, step / 22)}" fill="#FBF7F1" fill-opacity="0.07"/>
    </pattern>
  </defs>
  <rect width="100%" height="100%" fill="url(#bg)"/>
  <rect width="100%" height="100%" fill="url(#ember)"/>
  <rect width="100%" height="100%" fill="url(#dots)"/>
  <g transform="translate(${gx - size / 2} ${gy - size / 2}) scale(${s})" fill="none" stroke="#FBF7F1" stroke-opacity="0.22" stroke-width="${1.4 / Math.max(s / 6, 1)}" stroke-linecap="round" stroke-linejoin="round">
    <path d="${PICTOS[picto] ?? PICTOS.gauge}"/>
  </g>
  ${dots.join("")}
</svg>`;
}

async function blurOf(buffer) {
  const tiny = await sharp(buffer).resize(16).webp({ quality: 40 }).toBuffer();
  return `data:image/webp;base64,${tiny.toString("base64")}`;
}

const result = {};
let changed = 0;

// Outputs carry a short content hash (<name>.<hash>.webp / .avif). Swapping an image therefore always gives
// it a new URL, so no image cache (next/image, Vercel's optimiser, browsers) can keep serving the old one.
const publicFile = (publicPath) => path.join(root, "public", publicPath.replace(/^\//, ""));
const avifOf = (publicWebp) => publicWebp.replace(/\.webp$/, ".avif");

for (const [slot, s] of Object.entries(manifest)) {
  const srcPath = path.join(root, "public", s.src);
  // Sources may be PNG (AI images) or JPEG (photos).
  const sourceExt = /\.(png|jpe?g)$/i;
  const hasSource = await exists(srcPath);
  const [rw, rh] = s.ratio;

  const signature = hasSource
    ? `src:${(await stat(srcPath)).mtimeMs}:${(await stat(srcPath)).size}:${rw}x${rh}:${s.focal.join(",")}:${s.maxWidth}`
    : `${PLACEHOLDER_VERSION}:${rw}x${rh}:${s.focal.join(",")}:${s.pictogram}`;

  const prev = previous[slot];
  if (
    !force &&
    prev &&
    prev.signature === signature &&
    (await exists(publicFile(prev.src))) &&
    (await exists(publicFile(avifOf(prev.src))))
  ) {
    result[slot] = prev;
    continue;
  }

  let pipeline;
  let width;
  let height;
  if (hasSource) {
    const img = sharp(srcPath, { failOn: "none" }).rotate();
    const meta = await img.metadata();
    const W = meta.width;
    const H = meta.height;
    // Largest crop of the target ratio, centred on the focal point.
    let cw = W;
    let ch = Math.round((W * rh) / rw);
    if (ch > H) {
      ch = H;
      cw = Math.round((H * rw) / rh);
    }
    const left = Math.min(Math.max(Math.round(W * s.focal[0] - cw / 2), 0), W - cw);
    const top = Math.min(Math.max(Math.round(H * s.focal[1] - ch / 2), 0), H - ch);
    width = Math.min(s.maxWidth, cw);
    height = Math.round((width * rh) / rw);
    pipeline = img.extract({ left, top, width: cw, height: ch }).resize(width, height, { kernel: "lanczos3" });
  } else {
    width = Math.min(s.maxWidth, 1600);
    height = Math.round((width * rh) / rw);
    pipeline = sharp(Buffer.from(placeholderSvg(width, height, s.pictogram, s.focal)));
  }

  const master = await pipeline.toBuffer();
  const hash = createHash("sha1").update(master).digest("hex").slice(0, 8);
  const publicWebp = "/" + s.src.replace(sourceExt, `.${hash}.webp`);
  await sharp(master).webp({ quality: 80, effort: 5 }).toFile(publicFile(publicWebp));
  await sharp(master).avif({ quality: 52, effort: 4 }).toFile(publicFile(avifOf(publicWebp)));
  // Remove the outputs this image replaces (older hashed names, or the pre-hash <name>.webp/.avif).
  const stale = new Set([prev?.src, "/" + s.src.replace(sourceExt, ".webp")].filter((p) => p && p !== publicWebp));
  for (const old of stale) for (const f of [old, avifOf(old)]) await rm(publicFile(f), { force: true });
  result[slot] = {
    src: publicWebp,
    width,
    height,
    blurDataURL: await blurOf(master),
    placeholder: !hasSource,
    signature,
  };
  changed++;
  console.log(`[images] ${slot}: ${hasSource ? "processed" : "placeholder"} → ${width}×${height}`);
}

await writeFile(generatedPath, JSON.stringify(result, null, 2) + "\n");
console.log(`[images] ${changed} updated, ${Object.keys(result).length - changed} unchanged`);
