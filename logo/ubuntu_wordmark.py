"""Gera o wordmark "maktub" em Ubuntu Sans 500 (curvas, sem fonte viva): logo/ubuntu-wordmark.json, lido pelo gerar_kit.py.
Uso: python logo/ubuntu_wordmark.py <ubuntu-sans-latin-500-normal.woff>
"""
import sys, os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
A = os.path.dirname(os.path.abspath(__file__))
f = TTFont(sys.argv[1]); gs = f.getGlyphSet(); cmap = f.getBestCmap(); upm = f["head"].unitsPerEm
xh = f["OS/2"].sxHeight; asc = f["OS/2"].sTypoAscender
track = -0.01 * upm  # -1% como nos títulos grandes
pen = SVGPathPen(gs); bp = BoundsPen(gs); x = 0
for ch in "maktub":
    g = cmap[ord(ch)]
    gs[g].draw(TransformPen(pen, (1, 0, 0, -1, x, asc)))
    gs[g].draw(TransformPen(bp, (1, 0, 0, -1, x, asc)))
    x += gs[g].width + track
d = pen.getCommands(); w = x - track
open(os.path.join(A, "ubuntu-wordmark.json"), "w").write(
    __import__("json").dumps({"d": d, "w": w, "bbox": [round(v, 1) for v in bp.bounds], "asc": asc, "xh": xh, "upm": upm}))
print("ok", w, asc, xh)
