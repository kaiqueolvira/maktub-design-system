#!/usr/bin/env python3
"""One PNG that compares glossy recipes side by side — what you show at the concept checkpoint.

Each recipe is "glyph.svg | key=value, key=value" using glossy.build() options
(style, glyph_mode, accent, top, bottom, glyph_color, shape, texture, gloss, bezel, dark, small).
Every cell shows the icon big plus its real 64 / 32 / 16 px renders, and a label.

Usage:
  python scripts/recipe_sheet.py -o recipes.png \\
      "a.svg | accent=sky" "a.svg | style=orb, bezel=metal, accent=blue" "b.svg | style=object, accent=green"
  python scripts/recipe_sheet.py -o recipes.png --labels "A · tile sky" "B · orb" "C · objeto" "…recipes…"
"""
import argparse
import os
import sys
import tempfile
import shutil

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import glossy  # noqa: E402
import render_png  # noqa: E402

BOOL = {"true": True, "false": False}


def parse(recipe):
    path, _, rest = recipe.partition("|")
    kw = {}
    for part in filter(None, (p.strip() for p in rest.split(","))):
        k, _, v = part.partition("=")
        v = v.strip().strip("'\"")
        if v.lower() in BOOL:
            kw[k.strip()] = BOOL[v.lower()]
        else:
            try:
                kw[k.strip()] = float(v)
            except ValueError:
                kw[k.strip()] = v
    return path.strip(), kw


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("recipes", nargs="+")
    ap.add_argument("-o", "--out", default="recipes.png")
    ap.add_argument("--labels", nargs="*")
    ap.add_argument("--cols", type=int, default=4)
    ap.add_argument("--bg", default="#ECEDF1")
    a = ap.parse_args()
    from PIL import Image, ImageDraw

    cell, big = 340, 240
    rows = (len(a.recipes) + a.cols - 1) // a.cols
    sheet = Image.new("RGBA", (a.cols * cell, rows * cell), a.bg)
    draw = ImageDraw.Draw(sheet)
    from PIL import ImageFont
    font = None
    for f in ("arial.ttf", "DejaVuSans.ttf", "Helvetica.ttc"):
        try:
            font = ImageFont.truetype(f, 15)
            break
        except OSError:
            pass
    font = font or ImageFont.load_default()
    tmp = tempfile.mkdtemp()
    try:
        for i, rec in enumerate(a.recipes):
            path, kw = parse(rec)
            x0, y0 = (i % a.cols) * cell, (i // a.cols) * cell
            for size, small in ((big, False), (64, False), (32, True), (16, True)):
                svg = os.path.join(tmp, f"{i}-{size}.svg")
                with open(svg, "w", encoding="utf-8") as fh:
                    fh.write(glossy.build(path, **{**kw, "small": small or kw.get("small", False)}))
                png = svg[:-4] + ".png"
                if not render_png.render(svg, png, size, size):
                    sys.exit("could not render; backends: %s" % (render_png.available_backends() or "none"))
                im = Image.open(png).convert("RGBA")
                if size == big:
                    sheet.alpha_composite(im, (x0 + 10, y0 + 10))
                else:
                    off = {64: 0, 32: 76, 16: 120}[size]
                    sheet.alpha_composite(im, (x0 + 260, y0 + 30 + off))
            label = (a.labels[i] if a.labels and i < len(a.labels)
                     else f"{os.path.splitext(os.path.basename(path))[0]} · " + ", ".join(f"{k}={v}" for k, v in kw.items()))
            draw.text((x0 + 14, y0 + cell - 64), label[:52], fill=(40, 42, 54, 255), font=font)
            if len(label) > 52:
                draw.text((x0 + 14, y0 + cell - 48), label[52:104], fill=(40, 42, 54, 255), font=font)
        sheet.save(a.out)
        print("wrote", a.out)
    finally:
        shutil.rmtree(tmp, ignore_errors=True)
    return 0


if __name__ == "__main__":
    sys.exit(main())
