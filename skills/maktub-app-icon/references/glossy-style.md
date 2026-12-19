# Glossy style: the recipe

The Maktub app-icon look is the **glossy, skeuomorphic era** (Mac OS X Aqua, Windows Vista/7, iOS 1–6, Web 2.0):
plates that look like candy or glass, a bright gloss on the top half, a bevel you could press, and objects with
real light. This file describes the look in words and values, so it can be rebuilt by hand or by `glossy.py`.

> Style only. The user's reference board shows famous brand icons of that era. Study the **techniques** (light,
> gloss, bevel, shadow), never the marks, names, shapes or exact colour pairs of those brands. A new icon must not
> be mistaken for any of them: run the familiarity test from `testing-checklist.md`.

## 1. The two layers of the job

1. **Glyph** = the idea. Built flat, black, on a 256 grid, with the normal logo process (`SKILL.md` Phases 1–5).
   It must work alone in one colour at 16 px. Gloss never rescues a weak glyph.
2. **Skin** = the era. Plate, gradient, gloss, bevel and shadows, added by `glossy.py`. The skin is a recipe, not
   hand drawing, so every app of the family shares the same light.

## 2. One light, for every icon

- Light comes **from above**, slightly in front. Everything follows: top edges bright, bottom edges dark, shadows
  fall straight down.
- Light is **white**; shadows are **black at low opacity**, never a darker hue of the plate (that looks muddy).
- Highlights sit on the **top half**; the bottom half may carry a soft **bounce/caustic** glow (orbs).

## 3. The three plates (`--style`)

| Style | Looks like | Layers, back to front |
|---|---|---|
| `tile` | the classic rounded tile | drop shadow · vertical gradient (pastel → saturated) · soft glow behind the glyph · optional texture · glyph · **gloss arc** over the top half · inner bevel (white top edge, dark bottom edge) · 1 px dark outline |
| `orb` | a glass button / sphere | drop shadow · optional metal bezel ring with a groove · radial body (light low-centre, dark rim) · bottom caustic · glyph · **specular cap** (white oval at the top, 90 % → 5 %) · bevel · outline |
| `object` | a 3-D thing without a plate (candy fruit, chrome logo, glossy people) | floor shadow (blurred ellipse) · rim outline · body gradient (light top → saturated → dark bottom) · inner bevel (white top edge, dark low edge) · specular band on the top third |

Plate geometry on the 1024 canvas: plate = 80 % of the canvas (object: 86 %), lifted 1 % for the shadow.
Glyph = 56 % of the plate (orb 50 %), centred on its real bounding box and raised 2 % (optical centre).
Corner of `rounded` = 18 % of the plate (the 10/57 ratio of the era); `squircle` = superellipse n = 5.

## 4. Gloss (`--gloss`)

- `arc` (default): white gradient 55 % → 10 % filling the top of the plate; its lower edge is a **very shallow
  arc** at ~47 % height (an ellipse much wider than the plate). This is the signature shine.
- `lozenge`: a smaller white oval near the top (Aqua button highlight).
- `none`: for icons that must look matte (rare in this style).

On dark plates (`--dark`) the gloss drops to 22 % → 3 %, otherwise it reads as grey fog.

## 5. Glyph treatments (`--glyph`)

| Treatment | When | Built from |
|---|---|---|
| `white` | default on saturated tiles | white → 12 % plate-tint gradient, soft shadow 3 % of glyph size below |
| `emboss` | quiet, "pressed into" look | glyph darker than the plate, 1 px white line under it, inner shadow on top |
| `gloss` | candy glyph; dark variant; objects | own gradient, dark rim, inner bevel, specular band |
| `chrome` | metal | sky / dark horizon at 50 % / bright floor gradient + specular |
| `ink` | yellow or very light plates where white fails contrast | flat dark (Mocha `surf`) |

## 6. Colour

- `--accent` takes the 14 Catppuccin names. The plate runs from the **Mocha tone** (pastel, top) to the **original
  Latte tone** (saturated, bottom), so the gradient is built from the Maktub palette instead of loose hex values.
  (The Maktub tokens darken Latte for text contrast; the plate uses Catppuccin's original Latte hex for vivid colour.)
- `graphite` and `silver` are neutral plates for metal/pro tools.
- `--top/--bottom` override with any pair, for apps that must match an existing brand colour.
- Contrast: glyph vs. the plate's **middle** colour ≥ 3:1 (white on yellow/rosewater usually fails, so use `ink`).

## 7. Textures (`--texture`)

Use at most one, at low opacity, and drop it below 48 px (`--small`; the kit does this automatically).
- `rays`: 24 soft white rays from the bottom centre (7 %), a sunburst behind the glyph.
- `lines`: CRT scanlines (5 %), the Maktub terminal nod.
- `noise`: fine grain (10 %), for paper/leather-ish plates.

## 8. Variants

- **Bleed** (`--bleed`): full square, no outer shadow, glyph shrunk to stay inside the platform mask (iOS, Android
  adaptive, maskable web). The system draws the corners.
- **Dark** (`--dark`): Mocha plate, accent moves to a glossy glyph (iOS 18 dark icon).
- **Tinted** (`--grey`): greyscale of the bleed icon; iOS tints it.
- **Monochrome**: flat white glyph only (Android themed icons) — `glossy.flat()`.
- **Small**: no texture; below 32 px prefer the plate + glyph only and check the glyph still reads.

## 9. Red flags for this style

- Gloss on top of a glyph that does not work flat.
- Two light directions (a shadow going right on one icon and down on another).
- Shadows in a darker hue of the plate instead of black at low opacity.
- More than one texture, or texture visible at 32 px.
- Chrome or gloss so strong the glyph silhouette disappears.
- Anything recognisable as a brand icon from the reference board.
