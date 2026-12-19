#!/usr/bin/env python3
"""Maktub glossy skin v2: a flat glyph (or a layered illustration) -> glossy, skeuomorphic app icon
(Aqua / Vista / iOS 6 / Web 2.0 era), 1024 x 1024 SVG built from gradients and filters.

Pick the ARCHETYPE first (references/estudo-arquetipos.md), then the options:

Styles (--style)
  tile    plate (rounded / squircle / circle / square), gradient, gloss arc, bevel, drop shadow   (default)
  orb     glass sphere, bottom caustic, specular cap; --bezel metal|dark for a ring
  object  no plate: the artwork itself is the 3-D thing, floor shadow
  badge   metal ring + disc + an object that BREAKS OUT of the ring (not clipped)
  (--shape seal on a tile = Web 2.0 starburst seal)

Materials (--glyph, or per piece with data-material)
  white   white, lifted by a soft shadow                 flat    one flat colour
  gloss   candy: own gradient, rim, bevel, specular      jelly   translucent gel (Aqua): see-through body,
  chrome  polished metal                                          caustic below, strong top highlight
  sticker flat fill + thick round dark outline           emboss  pressed into the plate
  satin   organic volume, no specular (petals, leaves)
  ink     flat dark (Mocha surf)

Layered glyphs: every top-level element of the glyph SVG that has data-color (hex or accent name) and/or
data-material is painted as its own piece, in file order, each casting a shadow on the pieces behind it.
That is how illustrations with several colours (two people, a fruit with leaves…) are built.

Plate textures (--texture): none, rays, lines (CRT), noise, scene (sky + rounded hill; --ground colour)
Ornaments (--ornament, one at most): none, swoosh (light ribbon), sparkle, reflection (wet floor, object/badge)

Colour: --accent <catppuccin name> or --top/--bottom; --glyph-color (hex or accent) for single-colour glyphs.

Usage:
  python scripts/glossy.py glyph.svg -o icon.svg --accent sky --png 512
  python scripts/glossy.py pessoas.svg -o icon.svg --style object --ornament swoosh
  python scripts/glossy.py fruta.svg -o icon.svg --style badge --accent graphite
  python scripts/glossy.py fantasma.svg -o icon.svg --accent yellow --glyph sticker
  python scripts/glossy.py palavra.svg -o icon.svg --accent red --glyph-scale 0.8
"""
import argparse
import colorsys
import html
import math
import os
import re
import sys

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import svglib  # noqa: E402
from export_variants import recolor, inner_markup  # noqa: E402

# Catppuccin accents: (Mocha tone, original Latte tone). Pastel on top, saturated at the bottom.
# (The Maktub tokens darken the Latte tones for text contrast; a glossy plate wants the original, vivid ones.)
ACCENTS = {
    "rosewater": ("#F5E0DC", "#DC8A78"), "flamingo": ("#F2CDCD", "#DD7878"), "pink": ("#F5C2E7", "#EA76CB"),
    "mauve": ("#CBA6F7", "#8839EF"), "red": ("#F38BA8", "#D20F39"), "maroon": ("#EBA0AC", "#E64553"),
    "peach": ("#FAB387", "#FE640B"), "yellow": ("#F9E2AF", "#DF8E1D"), "green": ("#A6E3A1", "#40A02B"),
    "teal": ("#94E2D5", "#179299"), "sky": ("#89DCEB", "#04A5E5"), "sapphire": ("#74C7EC", "#209FB5"),
    "blue": ("#89B4FA", "#1E66F5"), "lavender": ("#B4BEFE", "#7287FD"),
    # neutrals for metal / dark plates
    "graphite": ("#6C7086", "#181825"), "silver": ("#F4F5F8", "#9CA0B0"),
    # extra glossy-era tones (vivid, not Catppuccin): lime, sun, cherry
    "lime": ("#D4F27A", "#5DA80B"), "sun": ("#FFF27A", "#F5B400"), "cherry": ("#FF7A7A", "#C00018"),
    "amber": ("#FFC233", "#E06A00"), "leaf": ("#7CC24A", "#2E6B12"),
}
MOCHA = {"base": "#11111B", "surf": "#181825", "surf2": "#1E1E2E", "ink": "#CDD6F4"}
OUTLINE = "#1E1E2E"  # Mocha surf2: the sticker outline

C = 1024.0  # canvas


# ----------------------------------------------------------------------------- colour helpers

def _rgb(hx):
    hx = hx.lstrip("#")
    if len(hx) == 3:
        hx = "".join(c * 2 for c in hx)
    return tuple(int(hx[i:i + 2], 16) / 255 for i in (0, 2, 4))


def _hex(r, g, b):
    return "#%02X%02X%02X" % tuple(max(0, min(255, round(v * 255))) for v in (r, g, b))


def mix(a, b, t):
    ra, rb = _rgb(a), _rgb(b)
    return _hex(*[x + (y - x) * t for x, y in zip(ra, rb)])


def shade(hx, dl=0.0, ds=0.0):
    h, l, s = colorsys.rgb_to_hls(*_rgb(hx))
    return _hex(*colorsys.hls_to_rgb(h, max(0, min(1, l + dl)), max(0, min(1, s + ds))))


def luminance(hx):
    return svglib.relative_luminance(hx)


def pair(color):
    """A colour (hex or accent name) -> (light top, saturated bottom)."""
    if color in ACCENTS:
        return ACCENTS[color]
    c = svglib.normalize_color(color) or "#888888"
    return shade(c, 0.14), shade(c, -0.12, 0.05)


# ----------------------------------------------------------------------------- shapes

def squircle(x, y, size, n=5.0, steps=96):
    r = size / 2
    cx, cy = x + r, y + r
    pts = []
    for i in range(steps * 4):
        t = 2 * math.pi * i / (steps * 4)
        c, s = math.cos(t), math.sin(t)
        pts.append(f"{cx + r * math.copysign(abs(c) ** (2 / n), c):.1f} {cy + r * math.copysign(abs(s) ** (2 / n), s):.1f}")
    return "M" + " L".join(pts) + "Z"


def seal(x, y, size, n=20, depth=0.075):
    """Web 2.0 starburst seal: a circle with n soft scallops."""
    r = size / 2
    cx, cy = x + r, y + r
    pts = []
    for i in range(n * 2):
        a = math.pi * i / n - math.pi / 2
        rr = r if i % 2 == 0 else r * (1 - depth)
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    d = []
    for i in range(len(pts)):
        p0, p1 = pts[i], pts[(i + 1) % len(pts)]
        m = ((p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2)
        d.append(("M" if i == 0 else "") + (f"{m[0]:.1f} {m[1]:.1f}" if i == 0 else f"Q{p0[0]:.1f} {p0[1]:.1f} {m[0]:.1f} {m[1]:.1f}"))
    p0 = pts[0]
    m = ((pts[-1][0] + p0[0]) / 2, (pts[-1][1] + p0[1]) / 2)
    return "".join(d) + "Z"


def plate_path(shape, x, y, size):
    if shape == "seal":
        return seal(x, y, size)
    if shape == "circle":
        r = size / 2
        return f"M{x + r:.1f} {y:.1f}A{r:.1f} {r:.1f} 0 1 1 {x + r - 0.01:.2f} {y:.1f}Z"
    if shape == "square":
        return f"M{x:.1f} {y:.1f}h{size:.1f}v{size:.1f}h{-size:.1f}Z"
    if shape == "squircle":
        return squircle(x, y, size)
    rr = size * 0.18  # classic iOS 6 / Web 2.0 corner (10/57)
    return (f"M{x + rr:.1f} {y:.1f}H{x + size - rr:.1f}A{rr:.1f} {rr:.1f} 0 0 1 {x + size:.1f} {y + rr:.1f}"
            f"V{y + size - rr:.1f}A{rr:.1f} {rr:.1f} 0 0 1 {x + size - rr:.1f} {y + size:.1f}H{x + rr:.1f}"
            f"A{rr:.1f} {rr:.1f} 0 0 1 {x:.1f} {y + size - rr:.1f}V{y + rr:.1f}A{rr:.1f} {rr:.1f} 0 0 1 {x + rr:.1f} {y:.1f}Z")


# ----------------------------------------------------------------------------- glyph & pieces

CARRY = ("fill-rule", "clip-rule", "stroke-width", "stroke-linecap", "stroke-linejoin", "fill", "stroke")


def _stroke_pad(raw):
    if re.search(r'stroke="(?!none)[^"]+"', raw):
        return max([float(x) for x in re.findall(r'stroke-width="([\d.]+)"', raw)] or [1.0]) / 2
    return 0.0


def _bbox(raw):
    root = _parse(raw)
    geo = svglib.document_geometry(root)
    vb = svglib.view_box(root)
    bb = geo["bbox"] or (vb[0], vb[1], vb[0] + vb[2], vb[1] + vb[3])
    p = _stroke_pad(raw)
    return (bb[0] - p, bb[1] - p, bb[2] + p, bb[3] + p)


def _parse(raw):
    import xml.etree.ElementTree as ET
    return ET.fromstring(raw)


class Piece:
    """One paintable part of the glyph, sharing the glyph's placement transform."""

    def __init__(self, raw, xf, color=None, material=None, idx=0):
        self.raw, self.xf, self.color, self.material, self.idx = raw, xf, color, material, idx
        tx, ty, s = xf
        b = _bbox(raw)
        self.bbox = (tx + b[0] * s, ty + b[1] * s, (b[2] - b[0]) * s, (b[3] - b[1]) * s)

    @property
    def tf(self):
        tx, ty, s = self.xf
        return f"translate({tx:.2f} {ty:.2f}) scale({s:.4f})"

    def ly(self, y):
        return (y - self.xf[1]) / self.xf[2]

    def paint(self, color):
        src = recolor(self.raw, color)
        body = inner_markup(src)
        tag = re.search(r"<svg\b[^>]*>", src).group(0)
        a = ""
        for k in CARRY:
            m = re.search(r'\s%s="([^"]*)"' % k, tag)
            if m:
                a += f' {k}="{m.group(1)}"'
        return f'<g transform="{self.tf}"{a}>{body}</g>'


class Glyph:
    def __init__(self, path, box_x, box_y, box_size, offset=-0.02):
        raw, root = svglib.load_svg(path)
        raw = re.sub(r"<\?xml[^>]*\?>", "", raw)
        bb = _bbox(raw)
        w, h = bb[2] - bb[0], bb[3] - bb[1]
        s = box_size / max(w, h)
        tx = box_x + (box_size - w * s) / 2 - bb[0] * s
        ty = box_y + (box_size - h * s) / 2 - bb[1] * s + offset * box_size
        self.xf = (tx, ty, s)
        self.bbox = (tx + bb[0] * s, ty + bb[1] * s, w * s, h * s)
        tag = re.search(r"<svg\b[^>]*>", raw).group(0)
        body = inner_markup(raw)
        kids = _top_children(body)
        layered = any(re.search(r"\bdata-(color|material)=", k) for k in kids)
        self.whole = Piece(raw, self.xf)
        if layered:
            self.pieces = []
            for i, k in enumerate(kids):
                col = re.search(r'\bdata-color="([^"]*)"', k)
                mat = re.search(r'\bdata-material="([^"]*)"', k)
                self.pieces.append(Piece(f"{tag}{k}</svg>", self.xf, col and col.group(1), mat and mat.group(1), i))
        else:
            self.pieces = [self.whole]
        self.layered = layered


def _top_children(body):
    """Split markup into top-level elements (skip <defs>, <title>, comments)."""
    out, i, n = [], 0, len(body)
    body = re.sub(r"<!--.*?-->", "", body, flags=re.S)
    body = re.sub(r"<(defs|title|desc)\b.*?</\1>", "", body, flags=re.S)
    tok = re.compile(r"<(/?)([\w:-]+)[^>]*?(/?)>", re.S)
    depth, start = 0, None
    for m in tok.finditer(body):
        closing, selfclose = m.group(1) == "/", m.group(3) == "/"
        if not closing and depth == 0:
            start = m.start()
        if closing:
            depth -= 1
        elif not selfclose:
            depth += 1
        if depth == 0 and start is not None:
            out.append(body[start:m.end()])
            start = None
    return out


# ----------------------------------------------------------------------------- builder

class Ctx:
    def __init__(self):
        self.defs, self.n = [], 0

    def uid(self, p):
        self.n += 1
        return f"{p}{self.n}"


def _filters(ctx, gsize):
    k = gsize * 0.03
    ctx.defs.append(f'<filter id="gshadow" filterUnits="userSpaceOnUse" x="0" y="0" width="{C:g}" height="{C:g}">'
                    f'<feGaussianBlur in="SourceAlpha" stdDeviation="{gsize * 0.02:.1f}"/><feOffset dy="{gsize * 0.03:.1f}"/>'
                    f'<feComponentTransfer><feFuncA type="linear" slope="0.45"/></feComponentTransfer>'
                    f'<feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>')
    ctx.defs.append(f'<filter id="inner" filterUnits="userSpaceOnUse" x="0" y="0" width="{C:g}" height="{C:g}">'
                    f'<feGaussianBlur in="SourceAlpha" stdDeviation="{gsize * 0.022:.1f}" result="b"/>'
                    f'<feOffset in="b" dy="{-k:.1f}" result="up"/>'
                    f'<feComposite in="SourceAlpha" in2="up" operator="arithmetic" k2="1" k3="-1" result="lowEdge"/>'
                    f'<feFlood flood-color="#000" flood-opacity="0.4"/><feComposite in2="lowEdge" operator="in" result="sh"/>'
                    f'<feOffset in="b" dy="{k:.1f}" result="down"/>'
                    f'<feComposite in="SourceAlpha" in2="down" operator="arithmetic" k2="1" k3="-1" result="topEdge"/>'
                    f'<feFlood flood-color="#fff" flood-opacity="0.35"/><feComposite in2="topEdge" operator="in" result="hi"/>'
                    f'<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="sh"/><feMergeNode in="hi"/></feMerge></filter>')
    ctx.defs.append(f'<filter id="letterpress" filterUnits="userSpaceOnUse" x="0" y="0" width="{C:g}" height="{C:g}">'
                    f'<feOffset in="SourceAlpha" dy="{gsize * 0.012:.1f}" result="o"/><feFlood flood-color="#fff" flood-opacity="0.55"/>'
                    f'<feComposite in2="o" operator="in" result="hi"/>'
                    f'<feGaussianBlur in="SourceAlpha" stdDeviation="{gsize * 0.012:.1f}"/><feOffset dy="{gsize * 0.01:.1f}"/>'
                    f'<feComposite in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="cut"/>'
                    f'<feFlood flood-color="#000" flood-opacity="0.5"/><feComposite in2="cut" operator="in" result="sh"/>'
                    f'<feMerge><feMergeNode in="hi"/><feMergeNode in="SourceGraphic"/><feMergeNode in="sh"/></feMerge></filter>')


def _outline(ctx, color, r, opacity=1.0):
    """Round outline (blur + threshold, not feMorphology: a square dilate cuts every sharp tip)."""
    fid = ctx.uid("ol")
    std = max(r / 1.65, 0.5)
    ctx.defs.append(f'<filter id="{fid}" filterUnits="userSpaceOnUse" x="0" y="0" width="{C:g}" height="{C:g}">'
                    f'<feGaussianBlur in="SourceAlpha" stdDeviation="{std:.2f}"/>'
                    f'<feComponentTransfer result="d"><feFuncA type="linear" slope="20" intercept="-1"/></feComponentTransfer>'
                    f'<feFlood flood-color="{color}" flood-opacity="{opacity}"/><feComposite in2="d" operator="in" result="o"/>'
                    f'<feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter>')
    return fid


def _erode(ctx, r):
    """Shape shrunk by ~r px with round corners: the contour-following highlight is built from it."""
    fid = ctx.uid("er")
    std = max(r / 1.65, 0.5)
    ctx.defs.append(f'<filter id="{fid}" filterUnits="userSpaceOnUse" x="0" y="0" width="{C:g}" height="{C:g}">'
                    f'<feGaussianBlur in="SourceAlpha" stdDeviation="{std:.2f}"/>'
                    f'<feComponentTransfer result="e"><feFuncA type="linear" slope="20" intercept="-18.5"/></feComponentTransfer>'
                    f'<feGaussianBlur in="e" stdDeviation="{std * 0.35:.2f}" result="es"/>'
                    f'<feFlood flood-color="#FFFFFF"/><feComposite in2="es" operator="in"/></filter>')
    return fid


def _grad(ctx, p, stops):
    gid = ctx.uid("g")
    x, y, w, h = p.bbox
    st = "".join(f'<stop offset="{o}" stop-color="{c}"' + (f' stop-opacity="{a}"' if a is not None else "") + "/>"
                 for o, c, a in [(s + (None,))[:3] for s in stops])
    ctx.defs.append(f'<linearGradient id="{gid}" x1="0" y1="{p.ly(y):.2f}" x2="0" y2="{p.ly(y + h):.2f}" '
                    f'gradientUnits="userSpaceOnUse">{st}</linearGradient>')
    return gid


def _rgrad(ctx, p, stops, fx=0.38, fy=0.28, rr=0.95):
    """Volume shading: light from the upper left, falling off to a darker rim (in the glyph's own space)."""
    gid = ctx.uid("r")
    x, y, w, h = p.bbox
    tx, ty, s = p.xf
    cx, cy, r = (x + w * fx - tx) / s, (y + h * fy - ty) / s, max(w, h) * rr / s
    st = "".join(f'<stop offset="{o}" stop-color="{c}"' + (f' stop-opacity="{a}"' if a is not None else "") + "/>"
                 for o, c, a in [(q + (None,))[:3] for q in stops])
    ctx.defs.append(f'<radialGradient id="{gid}" cx="{cx:.2f}" cy="{cy:.2f}" r="{r:.2f}" '
                    f'gradientUnits="userSpaceOnUse">{st}</radialGradient>')
    return gid


def _mask(ctx, p):
    mid = ctx.uid("m")
    ctx.defs.append(f'<mask id="{mid}" maskUnits="userSpaceOnUse" x="0" y="0" width="{C:g}" height="{C:g}">{p.paint("#FFFFFF")}</mask>')
    return mid


def _highlight(ctx, p, gsize, strength=0.85, reach=0.5):
    """Glossy highlight that follows the contour: the shape, shrunk, faded from the top down."""
    x, y, w, h = p.bbox
    if min(w, h) < gsize * 0.12:  # thin parts (stems, lines): a highlight would wash them out
        return ""
    er = _erode(ctx, max(gsize * 0.03, min(w, h) * 0.11))
    fm = ctx.uid("hf")
    ctx.defs.append(f'<linearGradient id="{fm}g" x1="0" y1="{y:.0f}" x2="0" y2="{y + h * reach:.0f}" gradientUnits="userSpaceOnUse">'
                    f'<stop offset="0" stop-color="#FFF" stop-opacity="{strength}"/><stop offset="1" stop-color="#FFF" stop-opacity="0"/></linearGradient>'
                    f'<mask id="{fm}" maskUnits="userSpaceOnUse" x="0" y="0" width="{C:g}" height="{C:g}">'
                    f'<rect width="{C:g}" height="{C:g}" fill="url(#{fm}g)"/></mask>')
    return f'<g mask="url(#{fm})"><g filter="url(#{er})">{p.paint("#FFFFFF")}</g></g>'


def _spec(ctx, p, mid, strength=0.9, depth=0.40):
    x, y, w, h = p.bbox
    sid = ctx.uid("s")
    ctx.defs.append(f'<linearGradient id="{sid}" x1="0" y1="{y:.0f}" x2="0" y2="{y + h * depth:.0f}" gradientUnits="userSpaceOnUse">'
                    f'<stop offset="0" stop-color="#FFFFFF" stop-opacity="{strength}"/>'
                    f'<stop offset="1" stop-color="#FFFFFF" stop-opacity="{strength * 0.1:.2f}"/></linearGradient>')
    return (f'<g mask="url(#{mid})"><ellipse cx="{x + w / 2:.0f}" cy="{y:.0f}" rx="{w * 0.66:.0f}" ry="{h * depth:.0f}" '
            f'fill="url(#{sid})"/></g>')


def _base(color, fallback="sky"):
    return svglib.normalize_color(color) if color and color not in ACCENTS else None


def material(ctx, p, mat, color, plate_bottom, gsize, shadow=True):
    """Paint one piece with a material. color: hex or accent name (or None for the material default).

    Light model (one light, upper left): radial body shading (bright upper-left, darker rim), a highlight that
    follows the shape's own contour, a soft cast shadow. No black outlines (they read as clip-art)."""
    wrap = (lambda s: f'<g filter="url(#gshadow)">{s}</g>') if shadow else (lambda s: s)
    if mat == "flat":
        return wrap(p.paint(_base(color) or pair(color or "graphite")[1]))
    if mat == "ink":
        return p.paint(_base(color) or MOCHA["surf"])
    if mat == "white":
        wc = _base(color) or "#FFFFFF"
        gid = _grad(ctx, p, [(0, wc), (0.6, mix(wc, plate_bottom, 0.06)), (1, mix(wc, plate_bottom, 0.18))])
        return wrap(f'<g filter="url(#inner)">{p.paint(f"url(#{gid})")}</g>')
    if mat == "emboss":
        ec = _base(color) or shade(plate_bottom, -0.12)
        return f'<g filter="url(#letterpress)">{p.paint(ec)}</g>'
    t, b = pair(color or "sky")
    if mat == "sticker":
        ol = _outline(ctx, OUTLINE, gsize * 0.032)
        fill = _base(color) or ("#FFFFFF" if not color else t)
        gid = _rgrad(ctx, p, [(0, fill), (0.7, fill), (1, mix(fill, plate_bottom, 0.25))], 0.4, 0.3, 1.0)
        return wrap(f'<g filter="url(#{ol})">{p.paint(f"url(#{gid})")}</g>' + _highlight(ctx, p, gsize, 0.45, 0.35))
    if mat == "petal":  # radial from the centre of the piece: dark at the base, bright at the tips
        gid = _rgrad(ctx, p, [(0, shade(b, -0.2, 0.05)), (0.4, b), (0.85, mix(t, b, 0.35)), (1, mix(t, b, 0.2))], 0.5, 0.5, 0.52)
        return wrap(p.paint(f"url(#{gid})") + _highlight(ctx, p, gsize, 0.18, 0.3))
    if mat == "satin":  # organic, soft: volume without specular (petals, leaves, skin)
        gid = _rgrad(ctx, p, [(0, mix(t, b, 0.3)), (0.55, mix(t, b, 0.8)), (1, shade(b, -0.12, 0.05))], 0.4, 0.3, 1.05)
        x_, y_, w_, h_ = p.bbox
        body = p.paint(f"url(#{gid})")
        if min(w_, h_) >= gsize * 0.12:  # the bevel blur is sized for the whole glyph: thin parts would wash out
            body = f'<g filter="url(#inner)">{body}</g>'
        return wrap(body + _highlight(ctx, p, gsize, 0.3, 0.3))
    if mat == "jelly":
        x, y, w, h = p.bbox
        body = _rgrad(ctx, p, [(0, shade(t, 0.12), 0.55), (0.55, mix(t, b, 0.6), 0.78), (1, shade(b, -0.12, 0.1), 0.98)], 0.5, 0.25, 1.0)
        mid = _mask(ctx, p)
        ca = ctx.uid("c")
        ctx.defs.append(f'<radialGradient id="{ca}" cx="{x + w / 2:.0f}" cy="{y + h * 0.95:.0f}" r="{max(w, h) * 0.5:.0f}" gradientUnits="userSpaceOnUse">'
                        f'<stop offset="0" stop-color="{shade(t, 0.22, 0.15)}" stop-opacity="0.95"/>'
                        f'<stop offset="1" stop-color="{t}" stop-opacity="0"/></radialGradient>')
        rim = _outline(ctx, shade(b, -0.15), gsize * 0.006, 0.55)
        sh = ctx.uid("js")
        ctx.defs.append(f'<filter id="{sh}" filterUnits="userSpaceOnUse" x="0" y="0" width="{C:g}" height="{C:g}">'
                        f'<feGaussianBlur in="SourceAlpha" stdDeviation="{gsize * 0.03:.1f}"/><feOffset dy="{gsize * 0.05:.1f}"/>'
                        f'<feComponentTransfer><feFuncA type="linear" slope="0.5"/></feComponentTransfer>'
                        f'<feFlood flood-color="{b}"/><feComposite operator="in" in2="SourceGraphic"/>'
                        f'</filter>')
        shadow_l = f'<g filter="url(#{sh})">{p.paint("#000")}</g>' if shadow else ""
        return (shadow_l + f'<g filter="url(#{rim})">{p.paint(f"url(#{body})")}</g>'
                f'<g mask="url(#{mid})"><rect x="{x:.0f}" y="{y:.0f}" width="{w:.0f}" height="{h:.0f}" fill="url(#{ca})"/></g>'
                + _highlight(ctx, p, gsize, 0.95, 0.5))
    # gloss / chrome
    if mat == "chrome":
        gid = _grad(ctx, p, [(0, "#FFFFFF"), (0.3, "#C9CDD8"), (0.49, "#7F849C"), (0.51, "#45475A"), (0.72, "#BAC2DE"), (1, "#F4F5F8")])
        rim = _outline(ctx, "#45475A", gsize * 0.006, 0.6)
        return wrap(f'<g filter="url(#{rim})"><g filter="url(#inner)">{p.paint(f"url(#{gid})")}</g></g>'
                    + _highlight(ctx, p, gsize, 0.8, 0.45))
    gid = _rgrad(ctx, p, [(0, mix(t, b, 0.35)), (0.5, b), (1, shade(b, -0.16, 0.05))], 0.38, 0.28, 1.0)
    return wrap(f'<g filter="url(#inner)">{p.paint(f"url(#{gid})")}</g>' + _highlight(ctx, p, gsize, 0.7, 0.34))


def sparkle(cx, cy, r):
    k = r * 0.18
    return (f"M{cx:.0f} {cy - r:.0f}Q{cx + k:.0f} {cy - k:.0f} {cx + r:.0f} {cy:.0f}Q{cx + k:.0f} {cy + k:.0f} {cx:.0f} {cy + r:.0f}"
            f"Q{cx - k:.0f} {cy + k:.0f} {cx - r:.0f} {cy:.0f}Q{cx - k:.0f} {cy - k:.0f} {cx:.0f} {cy - r:.0f}Z")


def build(glyph_path, style="tile", glyph_mode=None, accent="sky", top=None, bottom=None, glyph_color=None,
          shape=None, texture="none", gloss="arc", bezel="none", bleed=False, small=False, grey=False,
          dark=False, title=None, part="all", ornament="none", glyph_scale=None, ground=None, glyph_dy=0.0):
    """part: "all", "back" (plate only: Android adaptive background) or "front" (artwork + gloss)."""
    top_c, bot_c = ACCENTS.get(accent, ACCENTS["sky"])
    top_c, bot_c = top or top_c, bottom or bot_c
    if dark:  # dark variant: Mocha plate, accent goes to the glyph
        if not glyph_color:
            glyph_color = top_c if (top or accent not in ACCENTS) else accent
        top_c, bot_c = MOCHA["surf2"], MOCHA["base"]
        if glyph_mode in (None, "white"):
            glyph_mode = "gloss"
    mid_c = mix(top_c, bot_c, 0.5)
    if style == "badge":
        shape, bezel = "circle", (bezel if bezel != "none" else "metal")
    shape = shape or ("circle" if style == "orb" else "rounded")
    mode_given = glyph_mode is not None
    if glyph_mode is None:
        glyph_mode = "gloss" if style in ("object", "badge") else "white"
    if small:
        texture = "none" if texture != "scene" else texture
        ornament = "none" if ornament in ("sparkle", "reflection") else ornament

    plated = style != "object"
    # plate geometry
    if bleed:
        px, ps, shape_eff = 0.0, C, "square"
    else:
        ps = C * (0.80 if plated else 0.86)
        if style == "badge":
            ps = C * 0.78
        px = (C - ps) / 2
        shape_eff = shape
    py = px - (0 if bleed else C * 0.01)
    if style == "badge" and not bleed:
        py += C * 0.04  # leave room above for the object breaking out
    plate = plate_path(shape_eff, px, py, ps)
    if bezel != "none" and plated:
        inset = ps * (0.085 if style != "badge" else 0.07)
        body_d = plate_path(shape_eff if not bleed else shape, px + inset, py + inset, ps - 2 * inset)
        bx, bs = px + inset, ps - 2 * inset
    else:
        body_d, bx, bs = plate, px, ps
    by = bx - px + py

    default_scale = {"tile": 0.56, "orb": 0.50, "object": 0.86, "badge": 0.95}[style]
    gscale = glyph_scale or default_scale
    if bleed and style in ("tile", "orb"):
        gscale *= 0.86
    gsize = bs * gscale
    gy0 = by + (bs - gsize) / 2
    if style == "badge":
        gy0 = by + bs * 0.5 - gsize * 0.58  # sits a bit high, top breaks out of the ring
    gy0 += glyph_dy * bs  # move the artwork (a macro scene crops it at the bottom edge)
    glyph = Glyph(glyph_path, bx + (bs - gsize) / 2, gy0, gsize)
    gx, gy, gw, gh = glyph.bbox

    ctx = Ctx()
    d = ctx.defs
    o = []
    d.append(f'<filter id="drop" filterUnits="userSpaceOnUse" x="0" y="0" width="{C:g}" height="{C:g}">'
             f'<feGaussianBlur in="SourceAlpha" stdDeviation="{C * 0.018:.1f}"/><feOffset dy="{C * 0.018:.1f}"/>'
             f'<feComponentTransfer><feFuncA type="linear" slope="0.45"/></feComponentTransfer>'
             f'<feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>')
    d.append(f'<filter id="soft" filterUnits="userSpaceOnUse" x="0" y="0" width="{C:g}" height="{C:g}"><feGaussianBlur stdDeviation="{C * 0.015:.0f}"/></filter>')
    d.append(f'<filter id="glow" filterUnits="userSpaceOnUse" x="0" y="0" width="{C:g}" height="{C:g}"><feGaussianBlur stdDeviation="{C * 0.012:.0f}"/></filter>')
    _filters(ctx, gsize)
    d.append(f'<clipPath id="plate"><path d="{body_d}"/></clipPath>')

    # ---------- plate
    if plated:
        layers = []
        if texture == "scene":
            # MACRO PHOTO, not a landscape: deep sky, sun flare in the upper left, a blurred field below
            # (shallow depth of field), bokeh discs and a vignette. The subject is big and cropped by the plate.
            gnd = pair(ground or "lime")
            d.append(f'<linearGradient id="body" x1="0" y1="{by:.0f}" x2="0" y2="{by + bs:.0f}" gradientUnits="userSpaceOnUse">'
                     f'<stop offset="0" stop-color="{shade(bot_c, -0.12, 0.05)}"/><stop offset="0.45" stop-color="{bot_c}"/>'
                     f'<stop offset="0.7" stop-color="{mix(top_c, "#FFFFFF", 0.35)}"/><stop offset="1" stop-color="{mix(top_c, "#FFFFFF", 0.55)}"/></linearGradient>')
            layers.append(f'<rect width="{C:g}" height="{C:g}" fill="url(#body)"/>')
            d.append(f'<filter id="dof" filterUnits="userSpaceOnUse" x="0" y="0" width="{C:g}" height="{C:g}"><feGaussianBlur stdDeviation="{bs * 0.035:.0f}"/></filter>')
            d.append(f'<filter id="bok" filterUnits="userSpaceOnUse" x="0" y="0" width="{C:g}" height="{C:g}"><feGaussianBlur stdDeviation="{bs * 0.006:.1f}"/></filter>')
            # blurred field: a few soft green masses near the bottom, out of focus
            d.append(f'<linearGradient id="field" x1="0" y1="{by + bs * 0.62:.0f}" x2="0" y2="{by + bs:.0f}" gradientUnits="userSpaceOnUse">'
                     f'<stop offset="0" stop-color="{gnd[0]}"/><stop offset="1" stop-color="{shade(gnd[1], -0.12)}"/></linearGradient>')
            field = "".join(f'<ellipse cx="{bx + bs * cx_:.0f}" cy="{by + bs * cy_:.0f}" rx="{bs * rx_:.0f}" ry="{bs * ry_:.0f}"/>'
                            for cx_, cy_, rx_, ry_ in ((0.1, 0.92, 0.35, 0.22), (0.55, 0.98, 0.5, 0.24), (0.95, 0.88, 0.3, 0.2)))
            layers.append(f'<g fill="url(#field)" filter="url(#dof)">{field}</g>')
            # sun flare upper left
            d.append(f'<radialGradient id="sun" cx="{bx + bs * 0.12:.0f}" cy="{by + bs * 0.1:.0f}" r="{bs * 0.6:.0f}" gradientUnits="userSpaceOnUse">'
                     f'<stop offset="0" stop-color="#FFFFFF" stop-opacity="1"/><stop offset="0.12" stop-color="#FFFBE0" stop-opacity="0.85"/>'
                     f'<stop offset="0.45" stop-color="#FFFBE0" stop-opacity="0.18"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>')
            layers.append(f'<rect width="{C:g}" height="{C:g}" fill="url(#sun)"/>')
            # bokeh: soft discs of light, bigger and fainter the closer they are
            bk = ((0.78, 0.18, 0.07, 0.35), (0.9, 0.42, 0.045, 0.3), (0.66, 0.08, 0.035, 0.4), (0.15, 0.55, 0.06, 0.22),
                  (0.3, 0.78, 0.08, 0.18), (0.85, 0.7, 0.05, 0.25), (0.08, 0.32, 0.03, 0.35))
            layers.append("".join(f'<circle cx="{bx + bs * x_:.0f}" cy="{by + bs * y_:.0f}" r="{bs * r_:.0f}" fill="#FFFFFF" '
                                  f'fill-opacity="{a_}" stroke="#FFFFFF" stroke-opacity="{a_ * 0.8:.2f}" stroke-width="{bs * 0.004:.1f}" filter="url(#bok)"/>'
                                  for x_, y_, r_, a_ in bk))
            # vignette
            d.append(f'<radialGradient id="vig" cx="{bx + bs * 0.5:.0f}" cy="{by + bs * 0.45:.0f}" r="{bs * 0.75:.0f}" gradientUnits="userSpaceOnUse">'
                     f'<stop offset="0.6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.28"/></radialGradient>')
            vignette = f'<rect width="{C:g}" height="{C:g}" fill="url(#vig)"/>'
        elif style == "orb" or style == "badge":
            d.append(f'<radialGradient id="body" cx="{C / 2:.0f}" cy="{by + bs * 0.72:.0f}" r="{bs * 0.62:.0f}" gradientUnits="userSpaceOnUse">'
                     f'<stop offset="0" stop-color="{shade(top_c, 0.02)}"/><stop offset="0.55" stop-color="{mid_c}"/>'
                     f'<stop offset="1" stop-color="{shade(bot_c, -0.08)}"/></radialGradient>')
            layers.append(f'<rect width="{C:g}" height="{C:g}" fill="url(#body)"/>')
            d.append(f'<radialGradient id="caustic" cx="{C / 2:.0f}" cy="{by + bs:.0f}" r="{bs * 0.5:.0f}" gradientUnits="userSpaceOnUse">'
                     f'<stop offset="0" stop-color="#FFFFFF" stop-opacity="0.45"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>')
            layers.append(f'<rect width="{C:g}" height="{C:g}" fill="url(#caustic)"/>')
        else:
            d.append(f'<linearGradient id="body" x1="0" y1="{by:.0f}" x2="0" y2="{by + bs:.0f}" gradientUnits="userSpaceOnUse">'
                     f'<stop offset="0" stop-color="{shade(top_c, 0.04)}"/><stop offset="0.5" stop-color="{mid_c}"/>'
                     f'<stop offset="1" stop-color="{shade(bot_c, -0.04)}"/></linearGradient>')
            layers.append(f'<rect width="{C:g}" height="{C:g}" fill="url(#body)"/>')
            d.append(f'<radialGradient id="bglow" cx="{C / 2:.0f}" cy="{by + bs * 0.62:.0f}" r="{bs * 0.55:.0f}" gradientUnits="userSpaceOnUse">'
                     f'<stop offset="0" stop-color="{shade(top_c, 0.08)}" stop-opacity="0.35"/>'
                     f'<stop offset="1" stop-color="{top_c}" stop-opacity="0"/></radialGradient>')
            layers.append(f'<rect width="{C:g}" height="{C:g}" fill="url(#bglow)"/>')
        if texture == "rays":
            cx, cy = C / 2, by + bs * 0.95
            rays = "".join(f"M{cx:.0f} {cy:.0f}L{cx + C * 1.2 * math.cos(math.radians(i * 15)):.0f} {cy + C * 1.2 * math.sin(math.radians(i * 15)):.0f}"
                           f"L{cx + C * 1.2 * math.cos(math.radians(i * 15 + 7)):.0f} {cy + C * 1.2 * math.sin(math.radians(i * 15 + 7)):.0f}Z"
                           for i in range(24))
            layers.append(f'<path d="{rays}" fill="#FFFFFF" opacity="0.07"/>')
        elif texture == "lines":
            step = C / 128
            ln = "".join(f"M0 {y * step:.1f}h{C:g}" for y in range(0, 128, 2))
            layers.append(f'<path d="{ln}" stroke="#000" stroke-width="{step:.2f}" opacity="0.05"/>')
        elif texture == "noise":
            d.append('<filter id="noise"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7"/>'
                     '<feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.10 0"/></filter>')
            layers.append(f'<rect width="{C:g}" height="{C:g}" filter="url(#noise)"/>')
        o.append(f'<g clip-path="url(#plate)">{"".join(layers)}</g>')
        if style == "badge":  # the disc's glass cap goes UNDER the object
            d.append(f'<linearGradient id="cap" x1="0" y1="{by + bs * 0.03:.0f}" x2="0" y2="{by + bs * 0.48:.0f}" gradientUnits="userSpaceOnUse">'
                     f'<stop offset="0" stop-color="#FFFFFF" stop-opacity="0.55"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0.03"/></linearGradient>')
            o.append(f'<ellipse cx="{C / 2:.0f}" cy="{by + bs * 0.255:.0f}" rx="{bs * 0.38:.0f}" ry="{bs * 0.22:.0f}" fill="url(#cap)"/>')
    split = len(o)

    # ---------- artwork
    if style == "object":
        o.append(f'<ellipse cx="{gx + gw / 2:.0f}" cy="{min(gy + gh + C * 0.035, C * 0.97):.0f}" rx="{gw * 0.42:.0f}" ry="{C * 0.03:.0f}" '
                 f'fill="#000" opacity="0.22" filter="url(#soft)"/>')
    art = []
    for p in glyph.pieces:
        mat = p.material or ("gloss" if (p.color and not mode_given) else glyph_mode)
        col = p.color or glyph_color or ((accent if accent in ACCENTS and not top else None) if style in ("object", "badge") else None)
        if mat in ("gloss", "jelly") and col is None:
            col = accent if accent in ACCENTS and not (top or bottom) else None
            if col is None:  # custom plate colours
                t_, b_ = top_c, bot_c
                col = b_
        art.append(material(ctx, p, mat, col, bot_c, gsize, shadow=(texture != "scene")))
    art_s = "".join(art)
    if ornament == "reflection" and style in ("object", "badge"):
        fl = gy + gh
        rid = ctx.uid("rf")
        d.append(f'<linearGradient id="{rid}g" x1="0" y1="{fl:.0f}" x2="0" y2="{fl + gh * 0.45:.0f}" gradientUnits="userSpaceOnUse">'
                 f'<stop offset="0" stop-color="#FFF" stop-opacity="0.35"/><stop offset="1" stop-color="#FFF" stop-opacity="0"/></linearGradient>'
                 f'<mask id="{rid}" maskUnits="userSpaceOnUse" x="0" y="0" width="{C:g}" height="{C:g}"><rect width="{C:g}" height="{C:g}" fill="url(#{rid}g)"/></mask>')
        o.append(f'<g mask="url(#{rid})"><g transform="translate(0 {2 * fl + C * 0.01:.0f}) scale(1 -1)">{art_s}</g></g>')
    o.append(f'<g clip-path="url(#plate)">{art_s}</g>' if style in ("tile", "orb") else art_s)
    if plated and texture == "scene":
        o.append(f'<g clip-path="url(#plate)">{vignette}</g>')

    # ---------- gloss + bevel on plates
    if style == "tile" and gloss != "none" and texture != "scene":
        d.append(f'<linearGradient id="gloss" x1="0" y1="{by:.0f}" x2="0" y2="{by + bs * 0.5:.0f}" gradientUnits="userSpaceOnUse">'
                 f'<stop offset="0" stop-color="#FFFFFF" stop-opacity="{0.42 if not dark else 0.18}"/>'
                 f'<stop offset="1" stop-color="#FFFFFF" stop-opacity="{0.05 if not dark else 0.02}"/></linearGradient>')
        if gloss == "arc":
            o.append(f'<g clip-path="url(#plate)"><ellipse cx="{C / 2:.0f}" cy="{by + bs * 0.47 - bs * 1.6:.0f}" rx="{bs * 1.25:.0f}" ry="{bs * 1.6:.0f}" fill="url(#gloss)"/></g>')
        else:
            o.append(f'<g clip-path="url(#plate)"><ellipse cx="{C / 2:.0f}" cy="{by + bs * 0.2:.0f}" rx="{bs * 0.42:.0f}" ry="{bs * 0.17:.0f}" fill="url(#gloss)"/></g>')
    if style == "tile" and texture == "scene":  # a scene gets a soft glass sheen, not the hard arc
        d.append(f'<linearGradient id="gloss" x1="0" y1="{by:.0f}" x2="0" y2="{by + bs * 0.4:.0f}" gradientUnits="userSpaceOnUse">'
                 f'<stop offset="0" stop-color="#FFFFFF" stop-opacity="0.35"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient>')
        o.append(f'<g clip-path="url(#plate)"><rect x="{bx:.0f}" y="{by:.0f}" width="{bs:.0f}" height="{bs * 0.4:.0f}" fill="url(#gloss)"/></g>')
    if style == "orb":
        d.append(f'<linearGradient id="cap" x1="0" y1="{by + bs * 0.03:.0f}" x2="0" y2="{by + bs * 0.48:.0f}" gradientUnits="userSpaceOnUse">'
                 f'<stop offset="0" stop-color="#FFFFFF" stop-opacity="0.9"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0.05"/></linearGradient>')
        o.append(f'<ellipse cx="{C / 2:.0f}" cy="{by + bs * 0.255:.0f}" rx="{bs * 0.36:.0f}" ry="{bs * 0.225:.0f}" fill="url(#cap)"/>')

    # ---------- ornaments
    if ornament == "swoosh":
        sx0, sy0 = (bx if plated else gx) - bs * 0.02, by + bs * 0.86
        sx1, sy1 = (bx + bs if plated else gx + gw) + bs * 0.02, by + bs * 0.42
        cx_, cy_ = bx + bs * 0.45, by + bs * 0.98
        th = bs * 0.07
        sw_d = (f"M{sx0:.0f} {sy0:.0f}Q{cx_:.0f} {cy_:.0f} {sx1:.0f} {sy1:.0f}"
                f"Q{cx_ + bs * 0.05:.0f} {cy_ - th * 2.2:.0f} {sx0:.0f} {sy0:.0f}Z")
        d.append(f'<linearGradient id="sw" x1="{sx0:.0f}" y1="0" x2="{sx1:.0f}" y2="0" gradientUnits="userSpaceOnUse">'
                 f'<stop offset="0" stop-color="#FFF6C8" stop-opacity="0"/><stop offset="0.35" stop-color="#FFF6C8" stop-opacity="0.95"/>'
                 f'<stop offset="0.7" stop-color="#FFD54A"/><stop offset="1" stop-color="#FF9E1B" stop-opacity="0.2"/></linearGradient>')
        sw = f'<path d="{sw_d}" fill="url(#sw)" filter="url(#glow)" opacity="0.8"/><path d="{sw_d}" fill="url(#sw)"/>'
        o.append(f'<g clip-path="url(#plate)">{sw}</g>' if plated else sw)
    elif ornament == "sparkle":
        sx, sy = gx + gw * 0.92, gy + gh * 0.08
        st = sparkle(sx, sy, gsize * 0.12) + sparkle(sx + gsize * 0.12, sy + gsize * 0.16, gsize * 0.05)
        o.append(f'<path d="{st}" fill="#FFFFFF" filter="url(#glow)"/><path d="{st}" fill="#FFFFFF"/>')

    if plated:
        d.append(f'<linearGradient id="bevel" x1="0" y1="{by:.0f}" x2="0" y2="{by + bs:.0f}" gradientUnits="userSpaceOnUse">'
                 f'<stop offset="0" stop-color="#FFFFFF" stop-opacity="0.75"/><stop offset="0.25" stop-color="#FFFFFF" stop-opacity="0"/>'
                 f'<stop offset="0.8" stop-color="#000000" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity="0.35"/></linearGradient>')
        bevel = (f'<g clip-path="url(#plate)"><path d="{body_d}" fill="none" stroke="url(#bevel)" stroke-width="{bs * 0.024:.1f}"/></g>'
                 f'<path d="{body_d}" fill="none" stroke="#000" stroke-opacity="0.28" stroke-width="{max(2, bs * 0.0035):.1f}"/>')
        if style == "badge":
            o.insert(split, bevel)  # under the object
        else:
            o.append(bevel)

    under = ""
    if bezel != "none" and plated:
        if bezel == "metal":
            d.append(f'<linearGradient id="ring" x1="0" y1="{py:.0f}" x2="0" y2="{py + ps:.0f}" gradientUnits="userSpaceOnUse">'
                     f'<stop offset="0" stop-color="#FFFFFF"/><stop offset="0.45" stop-color="#C9CDD8"/>'
                     f'<stop offset="0.55" stop-color="#9CA0B0"/><stop offset="1" stop-color="#EEF0F4"/></linearGradient>')
        else:
            d.append(f'<linearGradient id="ring" x1="0" y1="{py:.0f}" x2="0" y2="{py + ps:.0f}" gradientUnits="userSpaceOnUse">'
                     f'<stop offset="0" stop-color="#585B70"/><stop offset="1" stop-color="#11111B"/></linearGradient>')
        d.append(f'<linearGradient id="groove" x1="0" y1="{by:.0f}" x2="0" y2="{by + bs:.0f}" gradientUnits="userSpaceOnUse">'
                 f'<stop offset="0" stop-color="#000" stop-opacity="0.45"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0.8"/></linearGradient>')
        under = (f'<path d="{plate}" fill="url(#ring)"/>'
                 f'<path d="{plate}" fill="none" stroke="#000" stroke-opacity="0.3" stroke-width="3"/>'
                 f'<path d="{body_d}" fill="none" stroke="url(#groove)" stroke-width="{ps * 0.012:.1f}"/>')

    if part == "back":
        content = under + "".join(o[:split])
    elif part == "front":
        content = "".join(o[split:])
    else:
        content = under + "".join(o)
    if not bleed and plated:
        content = f'<g filter="url(#drop)">{content}</g>'
    if grey:
        d.append('<filter id="grey"><feColorMatrix type="saturate" values="0"/></filter>')
        content = f'<g filter="url(#grey)">{content}</g>'
    t = f"<title>{html.escape(title)}</title>" if title else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {C:g} {C:g}" width="{C:g}" height="{C:g}">{t}'
            f'<defs>{"".join(d)}</defs>{content}</svg>')


def flat(glyph_path, color="#FFFFFF", frac=0.48, title=None):
    """Flat one-colour artwork centred on the canvas (Android monochrome layer, template uses)."""
    size = C * frac
    g = Glyph(glyph_path, (C - size) / 2, (C - size) / 2, size)
    t = f"<title>{html.escape(title)}</title>" if title else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {C:g} {C:g}" width="{C:g}" height="{C:g}">{t}{g.whole.paint(color)}</svg>'


def add_args(ap):
    ap.add_argument("--style", choices=["tile", "orb", "object", "badge"], default="tile")
    ap.add_argument("--glyph", dest="glyph_mode", choices=["white", "emboss", "gloss", "chrome", "ink", "flat", "jelly", "sticker", "satin", "petal"])
    ap.add_argument("--accent", default="sky", help="accent: " + ", ".join(ACCENTS))
    ap.add_argument("--top", help="top colour (overrides accent)")
    ap.add_argument("--bottom", help="bottom colour (overrides accent)")
    ap.add_argument("--glyph-color")
    ap.add_argument("--shape", choices=["rounded", "squircle", "circle", "square", "seal"])
    ap.add_argument("--texture", choices=["none", "rays", "lines", "noise", "scene"], default="none")
    ap.add_argument("--ground", help="scene ground colour (hex or accent)")
    ap.add_argument("--gloss", choices=["arc", "lozenge", "none"], default="arc")
    ap.add_argument("--bezel", choices=["none", "metal", "dark"], default="none")
    ap.add_argument("--ornament", choices=["none", "swoosh", "sparkle", "reflection"], default="none")
    ap.add_argument("--glyph-scale", type=float, help="artwork size as a fraction of the plate (wordmarks: ~0.8; macro scene: >1)")
    ap.add_argument("--glyph-dy", type=float, default=0.0, help="move the artwork down by this fraction of the plate")


def opts(a):
    return dict(style=a.style, glyph_mode=a.glyph_mode, accent=a.accent, top=a.top, bottom=a.bottom,
                glyph_color=a.glyph_color, shape=a.shape, texture=a.texture, gloss=a.gloss, bezel=a.bezel,
                ornament=a.ornament, glyph_scale=a.glyph_scale, ground=a.ground, glyph_dy=a.glyph_dy)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("glyph", help="glyph SVG: black on transparent, or layered with data-color / data-material")
    ap.add_argument("-o", "--out", required=True, help="output .svg (or .png with --png)")
    add_args(ap)
    ap.add_argument("--bleed", action="store_true", help="full-bleed square, no shadow (iOS, Android, maskable)")
    ap.add_argument("--small", action="store_true", help="small-size cut: drop textures and fine ornaments")
    ap.add_argument("--dark", action="store_true", help="dark variant: Mocha plate, accent on the glyph")
    ap.add_argument("--grey", action="store_true", help="greyscale (tinted variant base)")
    ap.add_argument("--title")
    ap.add_argument("--png", type=int, help="also render a PNG at this size")
    a = ap.parse_args()
    svg = build(a.glyph, bleed=a.bleed, small=a.small, dark=a.dark, grey=a.grey, title=a.title, **opts(a))
    out_svg = a.out if a.out.lower().endswith(".svg") else os.path.splitext(a.out)[0] + ".svg"
    with open(out_svg, "w", encoding="utf-8") as fh:
        fh.write(svg)
    print("wrote", out_svg)
    if a.png:
        import render_png
        png = os.path.splitext(a.out)[0] + ".png"
        if render_png.render(out_svg, png, a.png, a.png):
            print("wrote", png)
        else:
            print("could not render PNG; backends:", render_png.available_backends())
            return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
