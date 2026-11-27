"""
Logo trace, step 1/3 — composite the two raster sources and split them into colour layers.

Sources:
  references/logo.jpg                                   1080×1080, sharp wordmark, flame mark cut off
  references/downloaded/googlemaps/logo-full-816x499.jpg 816×499, complete logo, lower resolution

Registration (template match, 98.4% label agreement): scale the full logo ×2.164, then
crop pixel (x, y) == upscaled-full pixel (x + 342, y).
The wordmark comes from the crop; the flame mark and swoosh from the upscaled full logo.

Writes <out>/<layer>.png masks (black = shape) and <out>/layers.json (bbox + gradient stops).
Usage: python -I scripts/logo/segment.py <out_dir>
"""
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
OUT = Path(sys.argv[1])
OUT.mkdir(parents=True, exist_ok=True)

S, BX = 2.164, 342
full = Image.open(ROOT / "references/downloaded/googlemaps/logo-full-816x499.jpg").convert("RGB")
crop = np.asarray(Image.open(ROOT / "references/logo.jpg").convert("RGB")).astype(np.float32)
W, H = int(round(816 * S)), int(round(499 * S))
up = np.asarray(full.resize((W, H), Image.LANCZOS)).astype(np.float32)

# Composite: wordmark (crop x >= 200) from the sharp crop, the rest from the upscaled full logo.
comp = up.copy()
x0c = 200
comp[0:1080, BX + x0c : BX + 1080] = crop[:, x0c:1080]
Image.fromarray(np.clip(comp, 0, 255).astype(np.uint8)).save(OUT / "composite.png")

mx, mn = comp.max(2), comp.min(2)
sat = mx - mn
lum = comp.mean(2)

def soft(a, sigma=0.9):
    im = Image.fromarray(np.clip(a * 255, 0, 255).astype(np.uint8))
    return np.asarray(im.filter(ImageFilter.GaussianBlur(sigma))).astype(np.float32) / 255

# Coverage estimates against the white ground.
alpha_orange = soft(np.clip((sat - 20) / 200, 0, 1))
alpha_char = soft(np.clip(((255 - lum) / (255 - 72)) * (sat < 70), 0, 1))
orange = alpha_orange > 0.5
charcoal = (alpha_char > 0.5) & ~orange

# Hue (degrees) for orange pixels.
r, g, b = comp[..., 0], comp[..., 1], comp[..., 2]
hue = np.zeros_like(r)
den = np.maximum(sat, 1e-3)
m = (mx == r)
hue[m] = (60 * ((g - b) / den))[m] % 360

yy, xx = np.mgrid[0:H, 0:W]
split_x = BX + x0c            # 542 — gap between swoosh and "S"
service_y = 625               # SERVICE row starts below this (crop rows map 1:1)

layers = {
    "flame": orange & (xx < split_x),
    "swoosh": charcoal & (xx < split_x),
    "fireword": charcoal & (xx >= split_x) & (yy < service_y),
    "sl": orange & (xx >= split_x) & (xx < BX + 590) & (yy < service_y),
    "extinguisher": orange & (xx >= BX + 720) & (xx < BX + 830) & (yy >= 450) & (yy < service_y),
    "ext-flame": orange & (xx >= BX + 720) & (xx < BX + 830) & (yy < 450),
    "service": orange & (xx >= split_x) & (yy >= service_y),
}
# Flame sub-regions by hue (clusters ≈13° red, ≈28° orange, ≈37° amber).
flame = layers["flame"]
hue_s = np.asarray(Image.fromarray(np.clip(hue * 4, 0, 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5))).astype(np.float32) / 4
layers["flame-red"] = flame & (hue_s < 20.5)
layers["flame-amber"] = flame & (hue_s >= 33)

def to_hex(c):
    return "#%02X%02X%02X" % tuple(int(round(v)) for v in c)

def erode(mask, n=2):
    im = Image.fromarray((mask * 255).astype(np.uint8))
    for _ in range(n):
        im = im.filter(ImageFilter.MinFilter(3))
    return np.asarray(im) > 127

def stops(mask, axis="y", n=6):
    core = erode(mask, 2)
    if core.sum() < 50:
        core = mask
    ys, xs = np.where(mask)
    bb = [int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1]
    lo, hi = (bb[1], bb[3]) if axis == "y" else (bb[0], bb[2])
    out = []
    for i in range(n):
        t = i / (n - 1)
        c = lo + t * (hi - lo)
        win = max(3, int((hi - lo) / (n * 1.5)))
        sl = slice(int(max(lo, c - win)), int(min(hi, c + win)) + 1)
        sub = core[sl, :] if axis == "y" else core[:, sl]
        pix = comp[sl, :][sub] if axis == "y" else comp[:, sl][sub]
        if len(pix) == 0:
            continue
        out.append([round(t, 3), to_hex(np.median(pix, axis=0))])
    return bb, out

meta = {}
axes = {"swoosh": "x", "fireword": "y"}
for name, mask in layers.items():
    if mask.sum() == 0:
        print("empty layer", name)
        continue
    Image.fromarray(np.where(mask, 0, 255).astype(np.uint8)).save(OUT / f"{name}.png")
    bb, st = stops(mask, axes.get(name, "y"))
    meta[name] = {"bbox": bb, "axis": axes.get(name, "y"), "stops": st, "pixels": int(mask.sum())}
    print(f"{name:13s} bbox={bb} px={int(mask.sum()):6d} stops={st}")

# ── Wordmark layers again, supersampled 4× from the sharp crop with no blur, so thin details
#    (the extinguisher's white bands, hose and horn, the flame dot's tongues) survive the trace.
K = 4
RX0, RY0, RX1, RY1 = 230, 330, 1080, 730          # crop-space region holding the wordmark
region = Image.fromarray(crop[RY0:RY1, RX0:RX1].astype(np.uint8)).resize(((RX1 - RX0) * K, (RY1 - RY0) * K), Image.LANCZOS)
R = np.asarray(region).astype(np.float32)
rmx, rmn = R.max(2), R.min(2)
rsat, rlum = rmx - rmn, R.mean(2)
light = (rmx + rmn) / 2                       # HSL lightness
# Smoothing tuned per layer at 4×: the big glyphs need ≈0.85 px of the source to iron out JPEG
# wobble; the extinguisher keeps a lighter touch so its thin bands survive.
raw_orange = np.clip((rsat - 20) / 200, 0, 1)
raw_char = np.clip(((255 - rlum) / (255 - 72)) * (rsat < 70), 0, 1)
a_orange = soft(raw_orange, 5.5)
a_char = soft(raw_char, 5.5)
a_orange_fine = soft(raw_orange, 1.6)
r_orange = a_orange > 0.5
r_char = (a_char > 0.5) & ~r_orange
ryy, rxx = np.mgrid[0 : R.shape[0], 0 : R.shape[1]]
cx = RX0 + rxx / K            # crop-space coordinates of each supersampled pixel
cy = RY0 + ryy / K
ext_zone = (cx >= 720) & (cx < 830)
# The extinguisher's pale bands (lightness ≈ 170 vs ≈ 125 for the body) are gaps in the artwork.
bands = ext_zone & (cy >= 470) & (cy < 600) & (cx >= 752) & (light > 152) & (rsat > 60)
bands = soft(bands.astype(np.float32), 0.8) > 0.35
hi = {
    "fireword": r_char & (cy >= 398) & (cy < service_y),      # cap height starts at y≈403; drops a stray speck
    "sl": r_orange & (cx < 590) & (cy < service_y),
    "extinguisher": (a_orange_fine > 0.5) & ext_zone & (cy >= 450) & (cy < service_y) & ~bands,
    "ext-flame": (soft(raw_orange, 2.2) > 0.6) & ext_zone & (cy < 450),
    "service": r_orange & (cy >= service_y),
}
for name, mask in hi.items():
    Image.fromarray(np.where(mask, 0, 255).astype(np.uint8)).save(OUT / f"{name}.png")
    meta[name]["scale"] = K
    meta[name]["offset"] = [BX + RX0, RY0]   # up-canvas coordinates of the region's top-left
    meta[name]["pixels"] = int(mask.sum())
    print(f"{name:13s} re-segmented at {K}x, px={int(mask.sum())}")

# Overall logo bbox with padding.
allm = np.zeros((H, W), bool)
for name in ["flame", "swoosh", "fireword", "sl", "extinguisher", "ext-flame", "service"]:
    allm |= layers[name]
ys, xs = np.where(allm)
pad = 10
meta["_canvas"] = {"size": [W, H], "viewBox": [int(xs.min()) - pad, int(ys.min()) - pad,
                   int(xs.max() - xs.min()) + 2 * pad + 1, int(ys.max() - ys.min()) + 2 * pad + 1]}
print("viewBox", meta["_canvas"]["viewBox"])
(OUT / "layers.json").write_text(json.dumps(meta, indent=2))
