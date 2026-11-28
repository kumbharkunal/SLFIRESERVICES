# IMAGE_PROMPTS.md — SL Fire Service demo

The site already looks finished without these images. Each slot shows a brand-tinted placeholder until you drop a PNG in.

**How to use this file**
1. Open a **fresh ChatGPT chat** for each image.
2. Pick the aspect ratio in ChatGPT's picker (**3:2 Landscape** or **2:3 Portrait**).
3. Paste the prompt block as is.
4. Download the PNG and save it at the exact **Save path** shown.
5. Run `npm run images` (or just push). The script crops to the slot ratio around the focal point and writes the right-sized WebP and AVIF. It also runs automatically before `dev` and `build`.

If ChatGPT returns a different size, save the PNG anyway. The script crops it to the slot ratio around the listed focal point. Keep at least 1536 px on the long side.

**Notes**
- **The hero needs no image.** It's code: a gauge with embers.
- **The OG image** is generated in code too.
- **AI images are illustrative only.** The site never captions them as real projects, staff or clients.

---

## 1 · Hydrant systems
| | |
|---|---|
| **Save path** | `public/images/systems/hydrant.png` |
| **Aspect ratio / size** | 3:2 landscape · 1536 × 1024 px · PNG |
| **Where it appears** | Systems section → "Hydrant systems" panel (about 58% width on desktop, full width on mobile) |
| **Focal point** | Gloved hands on the valve, left third (x ≈ 30%, y ≈ 55%) |

```
Photorealistic editorial photograph. An Indian fire-protection technician in his thirties, wearing a white safety helmet, clear safety glasses, grey cut-resistant work gloves and a high-visibility vest over a dark work shirt, is tightening the hand wheel of a red landing valve on a red-painted wet riser pipe inside the basement parking level of a Bengaluru apartment building. A red steel hose box with its door open and a rolled canvas fire hose stands beside the riser. Concrete pillars and painted parking bays recede into soft focus. Shot on a 35 mm lens at f/2.8, at eye level, from slightly to the technician's left. His gloved hands and the valve are the sharpest point, placed on the left third of the frame. Lighting: dim cool ambient light from ceiling tubes, mixed with a warm amber work-lamp glow from the left that rims the valve, the pipe and the helmet edge. Colour palette: deep red-orange (#E64106) on the pipes, valve and hose box, warm amber (#F89908) highlights, clean white (#FFFFFF) on the helmet, and deep soot-black shadows (#15110E). Mood: calm, skilled, routine readiness; nothing is on fire. Composition: keep the right 40% of the frame quiet and darker (concrete and shadow) so text can sit over it. Aspect ratio 3:2, 1536 × 1024 pixels, landscape orientation, PNG. Exclude: any text, letters, numbers or signage lettering; logos and brand names; ISI, BIS or any other certification marks; watermarks; firefighters in turnout gear; fire trucks; flames, smoke or burning buildings; injured people; rescue scenes.
```

## 2 · Fire alarm systems
| | |
|---|---|
| **Save path** | `public/images/systems/alarm.png` |
| **Aspect ratio / size** | 3:2 landscape · 1536 × 1024 px · PNG |
| **Where it appears** | Systems section → "Fire alarm systems" panel |
| **Focal point** | Panel display and the technician's hand, right third (x ≈ 68%, y ≈ 45%) |

```
Photorealistic editorial photograph. An Indian woman technician in her late twenties, wearing a white safety helmet, safety glasses and a high-visibility vest over a light work shirt, is testing a wall-mounted fire alarm control panel in a modern Bengaluru tech-park office corridor. She presses a button on the panel's front with one finger, and a small row of amber and green indicator lights glows on the panel. A ceiling smoke detector is visible in soft focus above her. The corridor has glass partitions, warm wooden flooring and blurred desks beyond. Shot on a 50 mm lens at f/2.2, slightly from her left. The panel front and her hand are the sharpest point, on the right third of the frame. Lighting: soft daylight from tall windows on the left, plus the warm glow of the panel lights on her hand. Colour palette: red-orange (#E64106) panel housing, warm amber (#F89908) indicator light, clean white (#FFFFFF) walls and helmet, deep soot-black (#15110E) shadows in the corridor. Mood: precise, calm, everything working as it should. Composition: keep the left 40% of the frame clean (glass wall and soft daylight) for text. Aspect ratio 3:2, 1536 × 1024 pixels, landscape orientation, PNG. Exclude: any text, letters or numbers on the panel or walls; readable screen content; logos and brand names; ISI, BIS or any certification marks; watermarks; firefighters in turnout gear; fire trucks; flames, smoke or burning buildings; injured people; rescue scenes.
```

## 3 · Pipelines
| | |
|---|---|
| **Save path** | `public/images/systems/pipeline.png` |
| **Aspect ratio / size** | 3:2 landscape · 1536 × 1024 px · PNG |
| **Where it appears** | Systems section → "Pipelines" panel |
| **Focal point** | The pressure gauge on the red main, centre (x ≈ 50%, y ≈ 50%) |

```
Photorealistic editorial photograph of a clean industrial fire pump room in a Bengaluru factory. Freshly painted red-orange fire-fighting mains, flanged joints, butterfly valves with yellow hand levers, and a large round pressure gauge with a brass rim mounted on the main pipe at the centre of the frame. The gauge dial is in focus but has no readable numbers. Its needle rests in the middle of the dial. In the soft-focus background, a technician in a white helmet, safety glasses and gloves checks a valve during a pressure test. Shot on a 35 mm lens at f/4, from a low three-quarter angle along the pipe run, so the pipes lead the eye to the gauge. Lighting: warm overhead industrial light with an amber rim on the pipe edges, and deep shadows between the pipes. Colour palette: red-orange (#E64106) pipes, warm amber (#F89908) on brass and lever handles, white (#FFFFFF) helmet and specular highlights, soot-black (#15110E) shadows. Mood: engineered, solid, ready. Composition: gauge at the centre, a calmer darker area across the top quarter for text. Aspect ratio 3:2, 1536 × 1024 pixels, landscape orientation, PNG. Exclude: any text, letters, numbers or dial markings that can be read; logos and brand names; ISI, BIS or any certification marks; watermarks; firefighters in turnout gear; fire trucks; flames, smoke or burning buildings; injured people; rescue scenes.
```

## 4 · Valve and gauge macro (Why section)
| | |
|---|---|
| **Save path** | `public/images/why/valve-macro.png` |
| **Aspect ratio / size** | 2:3 portrait · 1024 × 1536 px · PNG |
| **Where it appears** | Why SL Fire Service section → left column (portrait); cropped to 4:5 on mobile |
| **Focal point** | The gauge face, upper third (x ≈ 50%, y ≈ 32%) |

```
Studio macro photograph, portrait orientation. A brass gate valve and a round pressure gauge with a polished brass bezel are mounted on a short length of red-orange fire-fighting pipe, against a dark warm soot-black background. The gauge sits in the upper third of the frame. Its glass catches a single crisp highlight, and its needle rests in the middle of the dial, with no readable numbers or text. Below it, the valve body and hand wheel fill the middle of the frame. A few soft out-of-focus ember-coloured bokeh points glow low in the background, like distant warm light, not fire. Shot on a 100 mm macro lens at f/5.6, eye level, very shallow depth falling off towards the bottom of the frame. Lighting: one large soft key light from the upper left, plus a thin warm amber rim light from behind on the right. Colour palette: red-orange (#E64106) pipe, warm amber (#F89908) brass and bokeh, pure white (#FFFFFF) specular highlights, deep soot-black (#15110E) background. Mood: precise, premium, quietly ready. Composition: generous dark negative space in the bottom quarter. Aspect ratio 2:3, 1024 × 1536 pixels, portrait orientation, PNG. Exclude: any text, letters, numbers or readable dial markings; logos and brand names; ISI, BIS or any certification marks; watermarks; flames, smoke or fire; firefighters; fire trucks; burning buildings; injured people; rescue scenes.
```

---

Status (28 Nov 2026): images 1–4 are in place.

---

## Work photos ("On the job" section)

The client has no project photos yet, so the section uses two openly licensed **sample photos** from Wikimedia Commons. The section text says they're samples, and each caption credits its author and licence and links to the source, as CC BY-SA requires.

| Save path | What | Source · licence |
|---|---|---|
| `public/images/work/sprinkler-valves.jpg` | Sprinkler valve sets in a pump room | [Kgbo, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Automatic_Fire_Sprinkler_Systems,_Brisbane,_2021.jpg) · CC BY-SA 4.0 |
| `public/images/work/pipe-welding.jpg` | Welding a joint on a steel main | [Hamid Soufi, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Gas_pipeline_welding_,_Azna_2017.jpg) · CC BY-SA 3.0 |

**To swap in the client's photos:** save them over these paths (JPEG or PNG; 4:3, at least 1400 px wide), update `src` in `src/content/images.manifest.json` if the name changes, then in `workPhotos` (`src/content/site.ts`) replace each `credit` and `url` with the real project and date. Remove "These are sample photos…" from the intro in `src/components/sections/Work.tsx` at the same time.

**Or generate matching AI images** with the two prompts below (4:3 crops of 3:2 renders). Then change the captions so they don't present AI images as real projects.

```
Photorealistic editorial photograph. Inside a covered steel-fabrication workshop on the outskirts of Bengaluru, an Indian fabricator in his forties, wearing a welding helmet flipped up, a leather apron, heavy leather gloves and safety boots, is grinding the weld seam on a red-painted mild-steel fire hydrant header pipe resting on steel stands. A small, controlled shower of orange grinding sparks falls toward the concrete floor. Behind him, lengths of red-painted pipe, flanges and a half-built pump-room manifold rest on racks under a corrugated metal roof, with soft daylight entering from an open side. Shot on a 35 mm lens at f/2.8 from waist height; the grinder, the weld seam and his gloved hands are the sharpest point, centred in the frame. Lighting: soft cool daylight from the open side mixed with the warm amber glow of the sparks. Colour palette: deep red-orange (#E64106) on the pipes, warm amber (#F89908) sparks and highlights, off-white daylight, deep soot-black shadows (#15110E). Mood: careful, skilled, unhurried craft. Keep the subject centred so the frame can be cropped to 4:3. Aspect ratio 3:2, 1536 × 1024 pixels, landscape. Exclude: any text, letters, numbers or signage; logos and brand names; certification marks; watermarks; firefighters; fire trucks; flames, smoke or burning buildings; injured people.
```

```
Photorealistic product photograph on a workshop bench. Neatly arranged fire-protection fittings on a dark steel workbench: two red cast-iron landing valves with brass outlets, three brass branch-pipe nozzles, a row of chrome and brass sprinkler heads, a coiled white canvas fire hose with brass couplings, a red hand-wheel gate valve and two pressure gauges with blank white dials and no numbers. Behind them, out of focus, a red hose box and pipe racks in a warm-lit storeroom. Shot from a 30-degree elevated angle with a 50 mm lens at f/4; the landing valves in the centre are the sharpest point, the arrangement centred in the frame. Lighting: soft warm key light from the upper left, gentle amber rim light on the brass, deep shadows. Colour palette: deep red-orange (#E64106), warm brass and amber (#F89908), chrome highlights, soot-black background (#15110E). Mood: orderly, ready to install. Keep the arrangement centred so the frame can be cropped to 4:3. Aspect ratio 3:2, 1536 × 1024 pixels, landscape. Exclude: any text, letters, numbers or markings on dials; logos and brand names; ISI, BIS or certification marks; watermarks; flames or smoke; people.
```

---

## Real photos still wanted from the client

| Save path | What | Source | Status |
|---|---|---|---|
| `public/images/work/office-abbigere.png` | Office reception with the SL Fire sign | Google Maps "By owner" photo (1728 × 2304), or the client | Pending (slot hidden until then) |
| `public/images/work/site-01.png` … `site-06.png` | Hydrant installs, pump rooms, alarm panels, fabrication | **Client.** Ideally 3:2, at least 2000 px on the long side | Ask the client |
| `references/logo-original.(svg\|ai\|pdf\|png)` | Original logo artwork | **Client** | Ask the client |

To add more site photos, add a slot to `src/content/images.manifest.json` and an entry to `workPhotos` in `src/content/site.ts`.
