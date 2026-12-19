"""Gota de gel (glossy) + "maktub" em Ubuntu Sans. Uso: python logo/glossy/lockup.py"""
import os, re, sys
A = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(A))
import gerar_kit as k
src = open(os.path.join(A, "gota-gel.svg"), encoding="utf-8").read()
inner = re.sub(r"^<svg[^>]*>|</svg>\s*$", "", src.strip()).replace("<title>Maktub</title>", "")
gel = f'<svg x="-34" y="-30" width="324" height="324" viewBox="0 0 1024 1024">{inner}</svg>'
s = 0.36 * 256 / k.XH
for nome, cor in {"escuro": k.MOCHA_INK, "claro": k.LATTE_INK}.items():
    w = 284 + k.WW * s
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} 256"><title>Maktub</title>{gel}'
           f'{k.wordmark(cor, 284, 128 - k.XH_MEIO * s, s)}</svg>\n')
    open(os.path.join(A, f"maktub-gel-horizontal-{nome}.svg"), "w", encoding="utf-8", newline="\n").write(svg)
print("ok")
