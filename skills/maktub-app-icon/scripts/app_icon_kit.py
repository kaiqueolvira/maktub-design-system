#!/usr/bin/env python3
"""Maktub app-icon kit: one flat glyph + a glossy recipe -> every platform's files.

Takes the same style options as glossy.py and writes:

  master/   icon.svg (with margin + shadow), icon-bleed.svg, icon-dark.svg, icon-tinted.svg, icon-small.svg
  ios/      AppIcon.appiconset (1024 light / dark / tinted + Contents.json)        — the system rounds the corners
  macos/    AppIcon.iconset (16…1024, own shape + shadow; run `iconutil -c icns` on a Mac)
  android/  mipmap-*/ic_launcher.png (48…192), adaptive background/foreground/monochrome 432 px + XML
  windows/  app.ico (16…256), Square44x44Logo, Square150x150Logo, StoreLogo
  web/      favicon.svg, favicon.ico, apple-touch-icon.png, icon-192/512, icon-maskable-512, site.webmanifest, head.html
  preview.png   one sheet with the master, the variants and the real small sizes

Below 48 px the "small" cut is used (no texture), as the Maktub rules ask.

Usage:
  python scripts/app_icon_kit.py glyph.svg --name "Meu App" --accent sky -o kit/
  python scripts/app_icon_kit.py glyph.svg --name "Player" --style orb --bezel metal --accent blue -o kit/
"""
import argparse
import json
import os
import shutil
import sys
import tempfile

sys.dont_write_bytecode = True
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import glossy  # noqa: E402
import render_png  # noqa: E402


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("glyph", help="flat glyph SVG (black on transparent)")
    ap.add_argument("-o", "--out", default="app-icon-kit")
    ap.add_argument("--name", default="App")
    ap.add_argument("--short-name")
    ap.add_argument("--only", nargs="*", choices=["ios", "macos", "android", "windows", "web"],
                    help="limit to these platforms (default: all)")
    glossy.add_args(ap)
    a = ap.parse_args()
    o = glossy.opts(a)
    plats = set(a.only or ["ios", "macos", "android", "windows", "web"])
    out = os.path.abspath(a.out)
    os.makedirs(out, exist_ok=True)

    def svg(name, **kw):
        p = os.path.join(out, "master", name)
        os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, "w", encoding="utf-8") as fh:
            fh.write(glossy.build(a.glyph, title=a.name, **{**o, **kw}))
        return p

    m = {
        "main": svg("icon.svg"),
        "small": svg("icon-small.svg", small=True),
        "bleed": svg("icon-bleed.svg", bleed=True),
        "bleed_small": svg("icon-bleed-small.svg", bleed=True, small=True),
        "dark": svg("icon-dark.svg", bleed=True, dark=True),
        "tinted": svg("icon-tinted.svg", bleed=True, grey=True),
    }
    if o["style"] != "object":
        m["back"] = svg("adaptive-background.svg", bleed=True, part="back")
        m["front"] = svg("adaptive-foreground.svg", bleed=True, part="front")
    else:
        m["back"] = None
        m["front"] = svg("adaptive-foreground.svg", bleed=True)
    m["mono"] = os.path.join(out, "master", "monochrome.svg")
    with open(m["mono"], "w", encoding="utf-8") as fh:
        fh.write(glossy.flat(a.glyph, "#FFFFFF", 0.44, a.name))

    written = []

    def png(src, rel, size, bg=None):
        p = os.path.join(out, rel)
        os.makedirs(os.path.dirname(p), exist_ok=True)
        if not render_png.render(src, p, size, size, 0.0, bg):
            sys.exit(f"could not render {rel}; backends: {render_png.available_backends() or 'none'}")
        written.append(rel)
        return p

    pick = lambda s, bleed=False: (m["bleed_small"] if bleed else m["small"]) if s < 48 else (m["bleed"] if bleed else m["main"])

    # ---------------- iOS / iPadOS
    if "ios" in plats:
        d = "ios/AppIcon.appiconset"
        png(m["bleed"], f"{d}/AppIcon-1024.png", 1024)
        png(m["dark"], f"{d}/AppIcon-dark-1024.png", 1024)
        png(m["tinted"], f"{d}/AppIcon-tinted-1024.png", 1024)
        contents = {"images": [
            {"filename": "AppIcon-1024.png", "idiom": "universal", "platform": "ios", "size": "1024x1024"},
            {"appearances": [{"appearance": "luminosity", "value": "dark"}], "filename": "AppIcon-dark-1024.png",
             "idiom": "universal", "platform": "ios", "size": "1024x1024"},
            {"appearances": [{"appearance": "luminosity", "value": "tinted"}], "filename": "AppIcon-tinted-1024.png",
             "idiom": "universal", "platform": "ios", "size": "1024x1024"}],
            "info": {"author": "maktub-app-icon", "version": 1}}
        with open(os.path.join(out, d, "Contents.json"), "w", encoding="utf-8") as fh:
            json.dump(contents, fh, indent=2)

    # ---------------- macOS
    if "macos" in plats:
        for s in (16, 32, 128, 256, 512):
            png(pick(s), f"macos/AppIcon.iconset/icon_{s}x{s}.png", s)
            png(pick(s * 2), f"macos/AppIcon.iconset/icon_{s}x{s}@2x.png", s * 2)

    # ---------------- Android
    if "android" in plats:
        for dpi, s in (("mdpi", 48), ("hdpi", 72), ("xhdpi", 96), ("xxhdpi", 144), ("xxxhdpi", 192)):
            png(m["main"], f"android/mipmap-{dpi}/ic_launcher.png", s)
        if m["back"]:
            png(m["back"], "android/mipmap-xxxhdpi/ic_launcher_background.png", 432)
        png(m["front"], "android/mipmap-xxxhdpi/ic_launcher_foreground.png", 432)
        png(m["mono"], "android/mipmap-xxxhdpi/ic_launcher_monochrome.png", 432)
        xml = ('<?xml version="1.0" encoding="utf-8"?>\n'
               '<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n'
               f'    <background android:drawable="{"@mipmap/ic_launcher_background" if m["back"] else "@android:color/white"}"/>\n'
               '    <foreground android:drawable="@mipmap/ic_launcher_foreground"/>\n'
               '    <monochrome android:drawable="@mipmap/ic_launcher_monochrome"/>\n'
               '</adaptive-icon>\n')
        p = os.path.join(out, "android/mipmap-anydpi-v26/ic_launcher.xml")
        os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, "w", encoding="utf-8") as fh:
            fh.write(xml)
        written.append("android/mipmap-anydpi-v26/ic_launcher.xml")

    # ---------------- Windows
    if "windows" in plats:
        tmp = tempfile.mkdtemp()
        try:
            sizes = (16, 24, 32, 48, 64, 128, 256)
            pngs = []
            for s in sizes:
                p = os.path.join(tmp, f"{s}.png")
                render_png.render(pick(s), p, s, s)
                pngs.append(p)
            os.makedirs(os.path.join(out, "windows"), exist_ok=True)
            render_png.write_ico(pngs, os.path.join(out, "windows/app.ico"))
            written.append("windows/app.ico")
        finally:
            shutil.rmtree(tmp, ignore_errors=True)
        png(m["small"], "windows/Square44x44Logo.png", 44)
        png(m["main"], "windows/Square150x150Logo.png", 150)
        png(m["small"], "windows/StoreLogo.png", 50)

    # ---------------- Web
    if "web" in plats:
        os.makedirs(os.path.join(out, "web"), exist_ok=True)
        shutil.copy(m["small"], os.path.join(out, "web/favicon.svg"))
        written.append("web/favicon.svg")
        tmp = tempfile.mkdtemp()
        try:
            pngs = []
            for s in (16, 32, 48):
                p = os.path.join(tmp, f"{s}.png")
                render_png.render(m["small"], p, s, s)
                pngs.append(p)
            render_png.write_ico(pngs, os.path.join(out, "web/favicon.ico"))
            written.append("web/favicon.ico")
        finally:
            shutil.rmtree(tmp, ignore_errors=True)
        png(m["bleed"], "web/apple-touch-icon.png", 180)
        png(m["main"], "web/icon-192.png", 192)
        png(m["main"], "web/icon-512.png", 512)
        png(m["bleed"], "web/icon-maskable-512.png", 512)
        manifest = {"name": a.name, "short_name": a.short_name or a.name, "icons": [
            {"src": "icon-192.png", "sizes": "192x192", "type": "image/png"},
            {"src": "icon-512.png", "sizes": "512x512", "type": "image/png"},
            {"src": "icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}]}
        with open(os.path.join(out, "web/site.webmanifest"), "w", encoding="utf-8") as fh:
            json.dump(manifest, fh, indent=2)
        with open(os.path.join(out, "web/head.html"), "w", encoding="utf-8") as fh:
            fh.write('<link rel="icon" href="/favicon.ico" sizes="48x48">\n'
                     '<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n'
                     '<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n'
                     '<link rel="manifest" href="/site.webmanifest">\n')
        written += ["web/site.webmanifest", "web/head.html"]

    # ---------------- preview sheet
    try:
        from PIL import Image
        tmp = tempfile.mkdtemp()
        try:
            def r(src, s):
                p = os.path.join(tmp, f"{len(os.listdir(tmp))}.png")
                render_png.render(src, p, s, s)
                return Image.open(p).convert("RGBA")
            W, H = 1360, 560
            sheet = Image.new("RGBA", (W, H), (236, 237, 241, 255))
            sheet.alpha_composite(r(m["main"], 480), (20, 40))
            x = 520
            for key in ("bleed", "dark", "tinted"):
                sheet.alpha_composite(r(m[key], 240), (x, 40))
                x += 270
            dark = Image.new("RGBA", (820, 220), (17, 17, 27, 255))
            sheet.alpha_composite(dark, (520, 310))
            x = 540
            for s in (128, 64, 48, 32, 16):
                im = r(pick(s), s)
                sheet.alpha_composite(im, (x, 330 + (128 - s) // 2))
                x += s + 40
            sheet.save(os.path.join(out, "preview.png"))
            written.append("preview.png")
        finally:
            shutil.rmtree(tmp, ignore_errors=True)
    except ImportError:
        print("(Pillow not installed: no preview.png)")

    print(f"wrote {len(written)} files to {out}")
    for w in written:
        print("  ", w)
    return 0


if __name__ == "__main__":
    sys.exit(main())
