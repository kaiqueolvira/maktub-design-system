"""Lava lamp do Maktub em vetor, pra seguir o tema no FigCraft.

A forma das gotas é a mesma do shader do site (site/src/scripts/walls.js) num quadro parado
(o do movimento reduzido). Ela não depende do tema. Só as cores mudam, e elas vão pras
variáveis lava/1, lava/2 e lava/3 da coleção Paleta: o tom da cor principal, 24 graus pra
trás e 24 pra frente, como o site faz.

Saída: lava_vetor.json com as cores por paleta e os caminhos SVG de cada cor, no tamanho
do celular (390x844) e do computador (1280x800)."""
import colorsys, json, math, os
import numpy as np
from skimage import measure
from scipy.ndimage import gaussian_filter

import gerar_lava as g

AQUI = os.path.dirname(os.path.abspath(__file__))


def campo(w, hh):
    """Repete a conta do shader e devolve o campo f e o peso de cada cor."""
    ys, xs = np.mgrid[0:hh, 0:w].astype(np.float64)
    ys = hh - 1 - ys
    uvx, uvy = (xs + 0.5) / w, (ys + 0.5) / hh
    a = w / hh
    px, py = uvx * a, uvy
    f = np.zeros_like(px); pesos = [np.zeros_like(px) for _ in range(3)]
    for i in range(11):
        fi = float(i)
        sp = .16 + .15 * g.h(fi * 7.13 + 1.); ph = g.h(fi * 3.31 + 2.) * 6.2831
        y = .5 + .62 * math.sin(g.T * sp + ph)
        x = (.08 + .84 * g.h(fi * 1.77 + 3.)) * a + .05 * math.sin(g.T * sp * 1.6 + ph * 1.3)
        r = .05 + .05 * g.h(fi * 5.93 + 4.)
        dx = px - x; dy = (py - y) * (.8 + .25 * math.cos(g.T * sp + ph))
        k = r * r / np.maximum(dx * dx + dy * dy, 1e-5)
        f += k; pesos[int(fi % 3)] += k
    yb = uvy + .035; pb = .05 / yb; f += pb; pesos[0] += pb
    yt = 1.02 - uvy; pt = .012 / yt; f += pt; pesos[1] += pt
    return f, pesos


def caminhos(mascara, escala):
    m = gaussian_filter(mascara.astype(float), 1.2)
    m = np.pad(m, 1)
    partes = []
    for c in measure.find_contours(m, 0.5):
        c = measure.approximate_polygon(c, 0.6)
        if len(c) < 4:
            continue
        pts = [((x - 1) / escala, (y - 1) / escala) for y, x in c]
        partes.append("M" + " L".join(f"{x:.1f} {y:.1f}" for x, y in pts) + " Z")
    return " ".join(partes)


def forma(w, hh, escala=2):
    f, pesos = campo(w * escala, hh * escala)
    dentro = f >= 1.0
    dono = np.argmax(np.stack(pesos), axis=0)
    return [caminhos(dentro & (dono == k), escala) for k in range(3)]


def cores():
    meta = json.load(open(g.VARS, encoding="utf-8"))["meta"]
    v = meta["variables"]
    out = {}
    for modo in meta["variableCollections"]["C:pal"]["modes"]:
        mid = modo["modeId"]
        wacc = np.array([v["V:C:pal:principal"]["valuesByMode"][mid][c] for c in "rgb"])
        hue = colorsys.rgb_to_hls(*wacc)[0] * 360
        hx = lambda rgb: "#" + "".join(f"{round(c * 255):02X}" for c in rgb)
        out[modo["name"]] = [hx(g.hsl(hue, 1, .52)), hx(g.hsl(hue - 24, 1, .5)), hx(g.hsl(hue + 24, 1, .55))]
    return out


if __name__ == "__main__":
    dados = {"cores": cores(), "celular": forma(390, 844), "computador": forma(1280, 800)}
    json.dump(dados, open(os.path.join(AQUI, "lava_vetor.json"), "w", encoding="utf-8"), ensure_ascii=False)
    for k in ("celular", "computador"):
        print(k, [len(p) for p in dados[k]])
