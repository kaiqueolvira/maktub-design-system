#!/usr/bin/env python3
"""Maktub glossy skin: wrap a flat glyph (black SVG) into a glossy, skeuomorphic app icon (Web 2.0 / iOS 6 / Aqua era).

The glyph stays a clean flat mark (built and tested with the normal logo process). This script only adds the
"skin": plate, light, gloss, bevel and shadows — all as SVG gradients and filters, on a 1024 x 1024 canvas.

Styles (--style):
  tile    rounded or squircle plate, vertical gradient, top gloss arc, inner bevel, drop shadow   (default)
  orb     glass sphere: radial body, bottom caustic glow, top specular cap
  object  no plate: the glyph itself becomes a 3-D glossy/chrome object with a floor shadow

Glyph treatments (--glyph):
  white   white glyph lifted by a soft dark shadow          (good on saturated tiles)
  emboss  letterpress: glyph darker than the plate, light edge below
  gloss   glyph has its own gradient, inner shade and specular band (glossy candy)
  chrome  polished metal gradient with specular band
  ink     flat dark glyph

Colour: --accent <catppuccin name> (sky, mauve, green…; top = Mocha tone, bottom = Latte tone) or --top/--bottom hex.
        --glyph-color for gloss/ink glyphs (default: white for tile/orb, the accent for object).

Usage:
  python scripts/glossy.py glyph.svg -o icon.svg --accent sky
  python scripts/glossy.py glyph.svg -o icon.svg --style orb --accent blue --bezel metal
  python scripts/glossy.py glyph.svg -o icon.svg --style object --glyph gloss --accent green
  python scripts/glossy.py glyph.svg -o icon.svg --accent red --texture rays --shape squircle
  python scripts/glossy.py glyph.svg -o ios.svg --accent sky --bleed       # full-bleed square for iOS / Android
  python scripts/glossy.py glyph.svg -o icon.png --accent sky --png 512     # also render a PNG
"""
import argparse
import colorsys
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
}
MOCHA = {"base": "#11111B", "surf": "#181825", "surf2": "#1E1E2E", "ink": "#CDD6F4"}
LATTE = {"base": "#BCC0CC", "surf": "#FFFFFF", "surf2": "#E6E9EF", "ink": "#4C4F69"}

C = 1024.0  # canvas


# ----------------------------------------------------------------------------- colour helpers

def _rgb(hx):
    hx = hx.lstrip("#")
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


# ----------------------------------------------------------------------------- shapes

def squircle(x, y, size, n=5.0, steps=96):
    """Superellipse |x|^n + |y|^n = 1, as a closed path."""
    r = size / 2
    cx, cy = x + r, y + r
    pts = []
    for i in range(steps * 4):
        t = 2 * math.pi * i / (steps * 4)
        c, s = math.cos(t), math.sin(t)
        px = cx + r * math.copysign(abs(c) ** (2 / n), c)
        py = cy + r * math.copysign(abs(s) ** (2 / n), s)
        pts.append(f"{px:.1f} {py:.1f}")
    return "M" + " L".join(pts) + "Z"


def plate_path(shape, x, y, size):
    if shape == "circle":
        r = size / 2
        return (f"M{x + r:.1f} {y:.1f}A{r:.1f} {r:.1f} 0 1 1 {x + r - 0.01:.2f} {y:.1f}Z")
    if shape == "square":
        return f"M{x} {y}h{size}v{size}h{-size}Z"
    if shape == "squircle":
        return squircle(x, y, size)
    rr = size * 0.18  # classic iOS 6 / Web 2.0 corner (10/57)
    return (f"M{x + rr:.1f} {y:.1f}H{x + size - rr:.1f}A{rr:.1f} {rr:.1f} 0 0 1 {x + size:.1f} {y + rr:.1f}"
            f"V{y + size - rr:.1f}A{rr:.1f} {rr:.1f} 0 0 1 {x + size - rr:.1f} {y + size:.1f}H{x + rr:.1f}"
            f"A{rr:.1f} {rr:.1f} 0 0 1 {x:.1f} {y + size - rr:.1f}V{y + rr:.1f}A{rr:.1f} {rr:.1f} 0 0 1 {x + rr:.1f} {y:.1f}Z")


# ----------------------------------------------------------------------------- glyph placement

def place_glyph(raw, root, box_x, box_y, box_size, offset=-0.02):
    """Return (transform, carried-attrs, body) that fit the glyph's real bbox centred in the box."""
    vb = svglib.view_box(root)
    geo = svglib.document_geometry(root)
    bb = geo["bbox"] or (vb[0], vb[1], vb[0] + vb[2], vb[1] + vb[3])
    # stroked glyphs: the painted area is the path bbox grown by half the widest stroke
    sw = 0.0
    if re.search(r'stroke="(?!none)[^"]+"', raw):
        sw = max([float(x) for x in re.findall(r'stroke-width="([\d.]+)"', raw)] or [1.0]) / 2
    bb = (bb[0] - sw, bb[1] - sw, bb[2] + sw, bb[3] + sw)
    w, h = bb[2] - bb[0], bb[3] - bb[1]
    s = box_size / max(w, h)
    tx = box_x + (box_size - w * s) / 2 - bb[0] * s
    ty = box_y + (box_size - h * s) / 2 - bb[1] * s + offset * box_size
    carried = ""
    tag = re.search(r"<svg\b[^>]*>", raw)
    if tag:
        for attr in ("fill-rule", "clip-rule", "stroke-width", "stroke-linecap", "stroke-linejoin"):
            m = re.search(r'\s%s\s*=\s*"([^"]*)"' % re.escape(attr), tag.group(0))
            if m:
                carried += f' {attr}="{m.group(1)}"'
    bbox = (tx + bb[0] * s, ty + bb[1] * s, w * s, h * s)
    return f"translate({tx:.2f} {ty:.2f}) scale({s:.4f})", carried, bbox, (tx, ty, s)


class Glyph:
    def __init__(self, path, box_x, box_y, box_size):
        self.raw, self.root = svglib.load_svg(path)
        self.tf, self.carried, self.bbox, self.xf = place_glyph(self.raw, self.root, box_x, box_y, box_size)

    def ly(self, y):
        """Canvas y -> the glyph's own user space (gradients inside the glyph group live there)."""
        return (y - self.xf[1]) / self.xf[2]

    def paint(self, color, rim=0.0):
        """Glyph painted in one colour. rim > 0 adds an outline of that width (canvas px) around it."""
        src = recolor(self.raw, color)
        body = inner_markup(src)
        root_tag = re.search(r"<svg\b[^>]*>", src).group(0)
        attrs = dict(re.findall(r'\s([\w-]+)="([^"]*)"', self.carried))
        for k in ("fill", "stroke"):
            m = re.search(r'\s%s="([^"]*)"' % k, root_tag)
            if m:
                attrs[k] = m.group(1)
        if rim:
            scale = float(self.tf.split("scale(")[1][:-1])
            attrs["stroke"] = color
            attrs["stroke-width"] = f"{float(attrs.get('stroke-width', 0)) + rim / scale:.2f}"
            attrs["stroke-linejoin"] = "round"
            body = re.sub(r'\sstroke-width="[^"]*"', "", body)
        a = "".join(f' {k}="{v}"' for k, v in attrs.items())
        return f'<g transform="{self.tf}"{a}>{body}</g>'


# ----------------------------------------------------------------------------- builder

def build(glyph_path, style="tile", glyph_mode=None, accent="sky", top=None, bottom=None, glyph_color=None,
          shape=None, texture="none", gloss="arc", bezel="none", bleed=False, small=False, grey=False,
          dark=False, title=None, part="all"):
    """part: "all", "back" (plate only: Android adaptive background) or "front" (glyph + gloss: adaptive foreground)."""
    top_c, bot_c = ACCENTS.get(accent, ACCENTS["sky"])
    top_c, bot_c = top or top_c, bottom or bot_c
    if dark:  # iOS dark variant: Mocha plate, accent goes to the glyph
        glyph_color = glyph_color or top_c
        top_c, bot_c = MOCHA["surf2"], MOCHA["base"]
        if glyph_mode in (None, "white"):
            glyph_mode = "gloss"
    mid_c = mix(top_c, bot_c, 0.5)
    shape = shape or ("circle" if style == "orb" else "rounded")
    if glyph_mode is None:
        glyph_mode = "gloss" if style == "object" else "white"
    if small:
        texture = "none"

    # plate geometry
    if bleed:
        px, ps = 0.0, C
        shape_eff = "square"
    else:
        ps = C * (0.80 if style != "object" else 0.86)
        px = (C - ps) / 2
        shape_eff = shape
    py = px - (0 if bleed else C * 0.01)
    plate = plate_path(shape_eff, px, py, ps)
    if bezel != "none" and style != "object":
        inset = ps * 0.085
        body_d = plate_path(shape_eff if not bleed else shape, px + inset, py + inset, ps - 2 * inset)
        bx, bs = px + inset, ps - 2 * inset
    else:
        body_d, bx, bs = plate, px, ps
    by = bx - px + py

    gscale = {"tile": 0.56, "orb": 0.50, "object": 0.86}[style]
    if bleed and style != "object":
        gscale *= 0.86  # stay inside the platform mask's safe zone
    gsize = bs * gscale
    glyph = Glyph(glyph_path, bx + (bs - gsize) / 2, by + (bs - gsize) / 2, gsize)
    gx, gy, gw, gh = glyph.bbox

    gc = glyph_color or ("#FFFFFF" if style != "object" else None)
    d = []  # defs
    o = []  # output layers

    # ---------- shared filters
    d.append(f'<filter id="drop" x="-20%" y="-20%" width="140%" height="150%">'
             f'<feGaussianBlur in="SourceAlpha" stdDeviation="{C * 0.018:.1f}"/><feOffset dy="{C * 0.018:.1f}"/>'
             f'<feComponentTransfer><feFuncA type="linear" slope="0.45"/></feComponentTransfer>'
             f'<feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>')
    d.append(f'<filter id="gshadow" filterUnits="userSpaceOnUse" x="0" y="0" width="{C:g}" height="{C:g}">'
             f'<feGaussianBlur in="SourceAlpha" stdDeviation="{gsize * 0.018:.1f}"/><feOffset dy="{gsize * 0.03:.1f}"/>'
             f'<feComponentTransfer><feFuncA type="linear" slope="0.45"/></feComponentTransfer>'
             f'<feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>')
    k = gsize * 0.03
    d.append(f'<filter id="inner" filterUnits="userSpaceOnUse" x="0" y="0" width="{C:g}" height="{C:g}">'
             f'<feGaussianBlur in="SourceAlpha" stdDeviation="{gsize * 0.022:.1f}" result="b"/>'
             f'<feOffset in="b" dy="{-k:.1f}" result="up"/>'
             f'<feComposite in="SourceAlpha" in2="up" operator="arithmetic" k2="1" k3="-1" result="lowEdge"/>'
             f'<feFlood flood-color="#000" flood-opacity="0.4"/><feComposite in2="lowEdge" operator="in" result="sh"/>'
             f'<feOffset in="b" dy="{k:.1f}" result="down"/>'
             f'<feComposite in="SourceAlpha" in2="down" operator="arithmetic" k2="1" k3="-1" result="topEdge"/>'
             f'<feFlood flood-color="#fff" flood-opacity="0.7"/><feComposite in2="topEdge" operator="in" result="hi"/>'
             f'<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="sh"/><feMergeNode in="hi"/></feMerge></filter>')
    d.append(f'<filter id="letterpress" filterUnits="userSpaceOnUse" x="0" y="0" width="{C:g}" height="{C:g}">'
             f'<feOffset in="SourceAlpha" dy="{gsize * 0.012:.1f}" result="o"/><feFlood flood-color="#fff" flood-opacity="0.55"/>'
             f'<feComposite in2="o" operator="in" result="hi"/>'
             f'<feGaussianBlur in="SourceAlpha" stdDeviation="{gsize * 0.012:.1f}"/><feOffset dy="{gsize * 0.01:.1f}"/>'
             f'<feComposite in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="cut"/>'
             f'<feFlood flood-color="#000" flood-opacity="0.5"/><feComposite in2="cut" operator="in" result="sh"/>'
             f'<feMerge><feMergeNode in="hi"/><feMergeNode in="SourceGraphic"/><feMergeNode in="sh"/></feMerge></filter>')
    d.append(f'<clipPath id="plate"><path d="{body_d}"/></clipPath>')
    d.append(f'<mask id="gmask" maskUnits="userSpaceOnUse" x="0" y="0" width="{C:g}" height="{C:g}">{glyph.paint("#FFFFFF")}</mask>')

    # ---------- plate (tile / orb)
    if style in ("tile", "orb"):
        layers = []
        if style == "tile":
            d.append(f'<linearGradient id="body" x1="0" y1="{by:.0f}" x2="0" y2="{by + bs:.0f}" gradientUnits="userSpaceOnUse">'
                     f'<stop offset="0" stop-color="{shade(top_c, 0.04)}"/><stop offset="0.5" stop-color="{mid_c}"/>'
                     f'<stop offset="1" stop-color="{shade(bot_c, -0.04)}"/></linearGradient>')
            layers.append(f'<rect width="{C:g}" height="{C:g}" fill="url(#body)"/>')
            # soft glow behind the glyph
            d.append(f'<radialGradient id="glow" cx="{C / 2:.0f}" cy="{by + bs * 0.62:.0f}" r="{bs * 0.55:.0f}" gradientUnits="userSpaceOnUse">'
                     f'<stop offset="0" stop-color="{shade(top_c, 0.08)}" stop-opacity="0.55"/>'
                     f'<stop offset="1" stop-color="{top_c}" stop-opacity="0"/></radialGradient>')
            layers.append(f'<rect width="{C:g}" height="{C:g}" fill="url(#glow)"/>')
        else:
            d.append(f'<radialGradient id="body" cx="{C / 2:.0f}" cy="{by + bs * 0.72:.0f}" r="{bs * 0.62:.0f}" gradientUnits="userSpaceOnUse">'
                     f'<stop offset="0" stop-color="{shade(top_c, 0.02)}"/><stop offset="0.55" stop-color="{mid_c}"/>'
                     f'<stop offset="1" stop-color="{shade(bot_c, -0.08)}"/></radialGradient>')
            layers.append(f'<rect width="{C:g}" height="{C:g}" fill="url(#body)"/>')
            d.append(f'<radialGradient id="caustic" cx="{C / 2:.0f}" cy="{by + bs:.0f}" r="{bs * 0.5:.0f}" gradientUnits="userSpaceOnUse">'
                     f'<stop offset="0" stop-color="#FFFFFF" stop-opacity="0.55"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient>')
            layers.append(f'<rect width="{C:g}" height="{C:g}" fill="url(#caustic)"/>')
        # textures
        if texture == "rays":
            cx, cy = C / 2, by + bs * 0.95
            rays = []
            for i in range(24):
                a0 = math.radians(i * 15)
                a1 = math.radians(i * 15 + 7)
                R = C * 1.2
                rays.append(f"M{cx:.0f} {cy:.0f}L{cx + R * math.cos(a0):.0f} {cy + R * math.sin(a0):.0f}"
                            f"L{cx + R * math.cos(a1):.0f} {cy + R * math.sin(a1):.0f}Z")
            layers.append(f'<path d="{"".join(rays)}" fill="#FFFFFF" opacity="0.07"/>')
        elif texture == "lines":
            step = C / 128
            ln = "".join(f"M0 {y * step:.1f}h{C:g}" for y in range(0, 128, 2))
            layers.append(f'<path d="{ln}" stroke="#000" stroke-width="{step:.2f}" opacity="0.05"/>')
        elif texture == "noise":
            d.append('<filter id="noise"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7"/>'
                     '<feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.10 0"/></filter>')
            layers.append(f'<rect width="{C:g}" height="{C:g}" filter="url(#noise)"/>')
        o.append(f'<g clip-path="url(#plate)">{"".join(layers)}</g>')
    split = len(o)

    if style == "object":
        split = 0

    # ---------- glyph
    def glyph_layer():
        mode = glyph_mode
        if mode == "white":
            wc = gc or "#FFFFFF"
            d.append(f'<linearGradient id="wfill" x1="0" y1="{glyph.ly(gy):.1f}" x2="0" y2="{glyph.ly(gy + gh):.1f}" gradientUnits="userSpaceOnUse">'
                     f'<stop offset="0" stop-color="{wc}"/><stop offset="1" stop-color="{mix(wc, bot_c, 0.12)}"/></linearGradient>')
            return f'<g filter="url(#gshadow)">{glyph.paint("url(#wfill)")}</g>'
        if mode == "ink":
            return glyph.paint(glyph_color or MOCHA["surf"])
        if mode == "emboss":
            ec = gc if glyph_color else shade(bot_c, -0.12)
            return f'<g filter="url(#letterpress)">{glyph.paint(ec)}</g>'
        if mode in ("gloss", "chrome"):
            if mode == "chrome":
                # polished metal: sky above a dark horizon line, bright floor below
                stops = [(0, "#FFFFFF"), (0.3, "#C9CDD8"), (0.49, "#7F849C"), (0.51, "#45475A"), (0.72, "#BAC2DE"), (1, "#F4F5F8")]
            else:
                base = gc or top_c if style == "object" else (gc or "#FFFFFF")
                if style == "object":
                    t_, b_ = (top_c, bot_c) if not glyph_color else (shade(base, 0.12), shade(base, -0.28))
                else:
                    t_, b_ = shade(base, 0.08), shade(base, -0.22) if luminance(base) < 0.9 else mix(base, bot_c, 0.25)
                if style == "object":  # saturated body, light only at the very top
                    stops = [(0, mix(t_, b_, 0.3)), (0.45, b_), (1, shade(b_, -0.16, 0.05))]
                else:
                    stops = [(0, shade(t_, 0.08)), (0.45, mix(t_, b_, 0.55)), (1, shade(b_, -0.12, 0.05))]
            st = "".join(f'<stop offset="{p}" stop-color="{c}"/>' for p, c in stops)
            d.append(f'<linearGradient id="gfill" x1="0" y1="{glyph.ly(gy):.1f}" x2="0" y2="{glyph.ly(gy + gh):.1f}" gradientUnits="userSpaceOnUse">{st}</linearGradient>')
            d.append(f'<linearGradient id="gspec" x1="0" y1="{gy:.0f}" x2="0" y2="{gy + gh * 0.4:.0f}" gradientUnits="userSpaceOnUse">'
                     f'<stop offset="0" stop-color="#FFFFFF" stop-opacity="0.9"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0.1"/></linearGradient>')
            ry = 0.36 if style == "object" else 0.46
            spec = (f'<g mask="url(#gmask)"><ellipse cx="{gx + gw / 2:.0f}" cy="{gy:.0f}" rx="{gw * 0.66:.0f}" '
                    f'ry="{gh * ry:.0f}" fill="url(#gspec)"/></g>')
            rim = glyph.paint(mix(stops[-1][1], "#000000", 0.35), rim=gsize * 0.014)
            return (f'<g filter="url(#gshadow)"><g>{rim}</g><g filter="url(#inner)">{glyph.paint("url(#gfill)")}</g>{spec}</g>')
        return glyph.paint(gc or "#FFFFFF")

    if style == "object":
        o.append(f'<ellipse cx="{C / 2:.0f}" cy="{gy + gh + C * 0.035:.0f}" rx="{gw * 0.42:.0f}" ry="{C * 0.03:.0f}" fill="#000" opacity="0.22" filter="url(#soft)"/>')
        d.append(f'<filter id="soft" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="{C * 0.015:.0f}"/></filter>')
    o.append(f'<g clip-path="url(#plate)">{glyph_layer()}</g>' if style != "object" else glyph_layer())

    # ---------- gloss + bevel
    if style == "tile" and gloss != "none":
        d.append(f'<linearGradient id="gloss" x1="0" y1="{by:.0f}" x2="0" y2="{by + bs * 0.5:.0f}" gradientUnits="userSpaceOnUse">'
                 f'<stop offset="0" stop-color="#FFFFFF" stop-opacity="{0.55 if not dark else 0.22}"/>'
                 f'<stop offset="1" stop-color="#FFFFFF" stop-opacity="{0.10 if not dark else 0.03}"/></linearGradient>')
        if gloss == "arc":  # the iOS 6 shine: top half, lower edge a shallow arc
            ex, ey = C / 2, by + bs * 0.47 - bs * 1.6
            o.append(f'<g clip-path="url(#plate)"><ellipse cx="{ex:.0f}" cy="{ey:.0f}" rx="{bs * 1.25:.0f}" ry="{bs * 1.6:.0f}" fill="url(#gloss)"/></g>')
        else:  # Aqua lozenge highlight
            o.append(f'<g clip-path="url(#plate)"><ellipse cx="{C / 2:.0f}" cy="{by + bs * 0.2:.0f}" rx="{bs * 0.42:.0f}" ry="{bs * 0.17:.0f}" fill="url(#gloss)"/></g>')
    if style == "orb":
        d.append(f'<linearGradient id="cap" x1="0" y1="{by + bs * 0.03:.0f}" x2="0" y2="{by + bs * 0.48:.0f}" gradientUnits="userSpaceOnUse">'
                 f'<stop offset="0" stop-color="#FFFFFF" stop-opacity="0.9"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0.05"/></linearGradient>')
        o.append(f'<ellipse cx="{C / 2:.0f}" cy="{by + bs * 0.255:.0f}" rx="{bs * 0.36:.0f}" ry="{bs * 0.225:.0f}" fill="url(#cap)"/>')
    if style in ("tile", "orb"):
        # inner bevel: bright top edge, dark bottom edge, thin dark outline
        d.append(f'<linearGradient id="bevel" x1="0" y1="{by:.0f}" x2="0" y2="{by + bs:.0f}" gradientUnits="userSpaceOnUse">'
                 f'<stop offset="0" stop-color="#FFFFFF" stop-opacity="0.75"/><stop offset="0.25" stop-color="#FFFFFF" stop-opacity="0"/>'
                 f'<stop offset="0.8" stop-color="#000000" stop-opacity="0"/><stop offset="1" stop-color="#000000" stop-opacity="0.35"/></linearGradient>')
        sw = bs * 0.012
        o.append(f'<g clip-path="url(#plate)"><path d="{body_d}" fill="none" stroke="url(#bevel)" stroke-width="{sw * 2:.1f}"/></g>')
        o.append(f'<path d="{body_d}" fill="none" stroke="#000" stroke-opacity="0.28" stroke-width="{max(2, bs * 0.0035):.1f}"/>')

    # ---------- bezel (metal or dark ring around the body)
    under = ""
    if bezel != "none" and style != "object":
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
    if not bleed and style != "object":
        content = f'<g filter="url(#drop)">{content}</g>'
    if grey:
        d.append('<filter id="grey"><feColorMatrix type="saturate" values="0"/></filter>')
        content = f'<g filter="url(#grey)">{content}</g>'
    t = f"<title>{title}</title>" if title else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {C:g} {C:g}" width="{C:g}" height="{C:g}">{t}'
            f'<defs>{"".join(d)}</defs>{content}</svg>')


def flat(glyph_path, color="#FFFFFF", frac=0.48, title=None):
    """Flat one-colour glyph centred on the canvas (Android monochrome layer, tinted/template uses)."""
    size = C * frac
    g = Glyph(glyph_path, (C - size) / 2, (C - size) / 2, size)
    t = f"<title>{title}</title>" if title else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {C:g} {C:g}" width="{C:g}" height="{C:g}">{t}{g.paint(color)}</svg>'


def add_args(ap):
    ap.add_argument("--style", choices=["tile", "orb", "object"], default="tile")
    ap.add_argument("--glyph", dest="glyph_mode", choices=["white", "emboss", "gloss", "chrome", "ink"])
    ap.add_argument("--accent", default="sky", help="catppuccin accent: " + ", ".join(ACCENTS))
    ap.add_argument("--top", help="top colour (overrides accent)")
    ap.add_argument("--bottom", help="bottom colour (overrides accent)")
    ap.add_argument("--glyph-color")
    ap.add_argument("--shape", choices=["rounded", "squircle", "circle", "square"])
    ap.add_argument("--texture", choices=["none", "rays", "lines", "noise"], default="none")
    ap.add_argument("--gloss", choices=["arc", "lozenge", "none"], default="arc")
    ap.add_argument("--bezel", choices=["none", "metal", "dark"], default="none")


def opts(a):
    return dict(style=a.style, glyph_mode=a.glyph_mode, accent=a.accent, top=a.top, bottom=a.bottom,
                glyph_color=a.glyph_color, shape=a.shape, texture=a.texture, gloss=a.gloss, bezel=a.bezel)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("glyph", help="flat glyph SVG (black on transparent)")
    ap.add_argument("-o", "--out", required=True, help="output .svg (or .png with --png)")
    add_args(ap)
    ap.add_argument("--bleed", action="store_true", help="full-bleed square, no shadow (iOS, Android, maskable)")
    ap.add_argument("--small", action="store_true", help="small-size cut: drop textures")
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
