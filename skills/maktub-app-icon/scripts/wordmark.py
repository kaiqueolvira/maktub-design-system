#!/usr/bin/env python3
"""Wordmark -> glyph SVG (outlined paths, no live text), ready for glossy.py.

Archetype F (word logo) and G (word + knocked-out box). Default font: Ubuntu Sans ExtraBold (the Maktub font,
Ubuntu Font Licence, in assets/fonts). Any .ttf/.otf/.woff works with --font.

  --arc N        banner curve: the word's ends grow taller and dip (N > 0, try 0.15–0.35) or bulge (N < 0)
  --tracking T   letter spacing, in em (negative = tighter)
  --box K        the last K characters go inside a rounded box, knocked out of it (archetype G)
  --colors A B   make a layered glyph: A for the word, B for the box (hex or accent names)
  --upper        upper-case the text

Usage:
  python scripts/wordmark.py "maktub" -o palavra.svg --upper --arc 0.25 --tracking -0.02
  python scripts/wordmark.py "MeuTube" -o caixa.svg --box 4 --colors graphite cherry
"""
import argparse
import math
import os
import sys

sys.dont_write_bytecode = True
HERE = os.path.dirname(os.path.abspath(__file__))
DEFAULT_FONT = os.path.join(os.path.dirname(HERE), "assets", "fonts", "ubuntu-sans-latin-800-normal.woff")


def outline(text, font_path, tracking=0.0):
    """Return (list of per-char contour lists in font units, y-down), advance width, ascent, upem."""
    from fontTools.ttLib import TTFont
    from fontTools.pens.recordingPen import RecordingPen, DecomposingRecordingPen
    f = TTFont(font_path)
    gs = f.getGlyphSet()
    cmap = f.getBestCmap()
    upem = f["head"].unitsPerEm
    hm = f["hmtx"]
    x = 0.0
    chars = []
    for ch in text:
        gname = cmap.get(ord(ch))
        if gname is None:
            continue
        pen = DecomposingRecordingPen(gs)  # composite glyphs (accents, i dot) come as components
        gs[gname].draw(pen)
        chars.append((x, pen.value))
        x += hm[gname][0] + tracking * upem
    asc = f["OS/2"].sCapHeight or upem * 0.7
    return chars, x - tracking * upem, asc, upem


def to_path(chars, warp):
    out = []
    for ox, rec in chars:
        for op, pts in rec:
            P = [warp(ox + px, py) for px, py in pts]
            if op == "moveTo":
                out.append("M%.1f %.1f" % P[0])
            elif op == "lineTo":
                out.append("L%.1f %.1f" % P[0])
            elif op == "qCurveTo":
                # TrueType: implied on-curve points between consecutive off-curve points
                offs, end = P[:-1], P[-1]
                for i, c in enumerate(offs):
                    nxt = end if i == len(offs) - 1 else ((c[0] + offs[i + 1][0]) / 2, (c[1] + offs[i + 1][1]) / 2)
                    out.append("Q%.1f %.1f %.1f %.1f" % (c[0], c[1], nxt[0], nxt[1]))
            elif op == "curveTo":
                out.append("C" + " ".join("%.1f %.1f" % p for p in P))
            elif op in ("closePath", "endPath"):
                out.append("Z")
    return "".join(out)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("text")
    ap.add_argument("-o", "--out", required=True)
    ap.add_argument("--font", default=DEFAULT_FONT)
    ap.add_argument("--arc", type=float, default=0.0)
    ap.add_argument("--tracking", type=float, default=-0.01)
    ap.add_argument("--box", type=int, default=0)
    ap.add_argument("--colors", nargs="*")
    ap.add_argument("--upper", action="store_true")
    a = ap.parse_args()
    text = a.text.upper() if a.upper else a.text
    head, tail = (text[:-a.box], text[-a.box:]) if a.box else (text, "")

    chars, width, cap, upem = outline(text, a.font, a.tracking)
    pad = upem * 0.12
    # split into word / boxed part
    nh = len([c for c in head if c.strip() or True])
    head_chars, tail_chars = chars[:len(head)], chars[len(head):]
    box_x0 = tail_chars[0][0] - pad * 0.6 if tail_chars else None
    if tail_chars:  # push the boxed word right so the box doesn't touch the first word
        shift = pad * 0.9
        tail_chars = [(x + shift, r) for x, r in tail_chars]
        box_x0 += shift
        width += shift

    cx, half = width / 2, width / 2

    def warp(x, y):
        # font y is up; SVG y is down. Banner: ends taller (scale grows with distance from centre) and lifted.
        u = (x - cx) / half if half else 0
        k = 1 + a.arc * u * u
        base = -a.arc * cap * 0.35 * u * u
        return x, -(y * k) + base

    word_d = to_path(head_chars, warp)
    parts = []
    if tail_chars:
        letters = to_path(tail_chars, warp)
        x0, x1 = box_x0, width + pad * 0.6
        top, bot = -cap - pad, pad * 0.9
        r = pad * 0.9
        box = (f"M{x0 + r:.1f} {top:.1f}H{x1 - r:.1f}Q{x1:.1f} {top:.1f} {x1:.1f} {top + r:.1f}V{bot - r:.1f}"
               f"Q{x1:.1f} {bot:.1f} {x1 - r:.1f} {bot:.1f}H{x0 + r:.1f}Q{x0:.1f} {bot:.1f} {x0:.1f} {bot - r:.1f}"
               f"V{top + r:.1f}Q{x0:.1f} {top:.1f} {x0 + r:.1f} {top:.1f}Z")
        parts = [("word", word_d), ("box", box + letters)]
    else:
        parts = [("word", word_d)]

    vb_x0, vb_x1 = -pad, (width + pad * 0.6 if tail_chars else width) + pad
    vb_y0, vb_y1 = -cap * (1 + abs(a.arc)) - pad * 2, pad * 2 + cap * abs(a.arc) * 0.5
    cols = a.colors or []
    els = []
    for i, (name, d_) in enumerate(parts):
        attrs = ""
        if cols:
            attrs = f' data-color="{cols[min(i, len(cols) - 1)]}"'
        els.append(f'<path id="{name}" fill-rule="nonzero" d="{d_}"{attrs}/>' if name == "word"
                   else f'<path id="{name}" fill-rule="evenodd" d="{d_}"{attrs}/>')
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb_x0:.0f} {vb_y0:.0f} {vb_x1 - vb_x0:.0f} {vb_y1 - vb_y0:.0f}">'
           + "".join(els) + "</svg>")
    with open(a.out, "w", encoding="utf-8") as fh:
        fh.write(svg)
    print("wrote", a.out)
    return 0


if __name__ == "__main__":
    sys.exit(main())
