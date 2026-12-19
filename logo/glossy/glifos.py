"""Glifos em camadas pro motor glossy (skills/maktub-app-icon). Uso: python logo/glossy/glifos.py"""
import math, os, re, sys
A = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(A))
from gerar_kit import metaball, smooth  # mesma matemática da gota aprovada

def blob(blobs, thr):
    return smooth(metaball(blobs, thr))

gota = re.search(r'd="([^"]+)"', open(os.path.join(A, "..", "simbolo", "maktub-simbolo-preto.svg")).read()).group(1)

def out(nome, corpo):
    open(os.path.join(A, nome), "w", encoding="utf-8", newline="\n").write(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">{corpo}</svg>\n')

# 1 · a gota aprovada, peça única
out("g1-gota.svg", f'<path d="{gota}"/>')

# 2 · lâmpada de lava: vidro, gotas dentro, tampa e base de metal (de trás pra frente)
vidro = "M106 44H150C158 44 162 48 164 56L194 172C196 180 192 186 184 186H72C64 186 60 180 62 172L92 56C94 48 98 44 106 44Z"
gotas = blob([(118, 150, 26), (142, 120, 16)], 1.1) + blob([(136, 80, 14)], 1.0)
out("g2-lampada.svg",
    f'<g data-color="#45475A" data-material="jelly"><path d="{vidro}"/></g>'
    f'<g data-color="sky" data-material="gloss"><path d="{gotas}"/></g>'
    '<g data-color="silver" data-material="chrome"><path d="M104 20H152C156 20 158 22 158 26V46H98V26C98 22 100 20 104 20Z"/>'
    '<path d="M64 182H192L172 232C170 236 168 238 164 238H92C88 238 86 236 84 232Z"/></g>')

# 3 · gotas de lava se separando (pra ir dentro do orbe): grande Sky embaixo, pequena Teal subindo
out("g3-gotas.svg",
    f'<g data-color="sky" data-material="gloss"><path d="{blob([(108, 160, 52), (156, 128, 34)], 1.12)}"/></g>'
    f'<g data-color="teal" data-material="gloss"><path d="{blob([(170, 58, 26)], 1.0)}"/></g>')
print("ok")
