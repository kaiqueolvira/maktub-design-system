"""Gera o kit da logo do Maktub (conceito 07, gota de lava).

Uso: python logo/gerar_kit.py
Tudo sai em logo/ (SVG). Os PNG e o .ico saem com render_png.py da skill logo-design (ver README).
"""
import math, os

AQUI = os.path.dirname(os.path.abspath(__file__))

# ---- cores (MAKTUB.md seção 5) ----
SKY_MOCHA, SKY_LATTE = "#89DCEB", "#006EAB"
MOCHA_BG, MOCHA_SURF, MOCHA_INK = "#11111B", "#181825", "#CDD6F4"
LATTE_BG, LATTE_SURF, LATTE_INK = "#EFF1F5", "#FFFFFF", "#4C4F69"
TEAL_MOCHA, SAPPHIRE_MOCHA = "#94E2D5", "#74C7EC"
TEAL_LATTE = "#00757C"


# ---- a gota: duas metaballs, contorno suavizado em curvas ----
def metaball(blobs, thr, n=56):
    tw = sum(r * r for *_, r in blobs)
    cx = sum(x * r * r for x, _, r in blobs) / tw
    cy = sum(y * r * r for _, y, r in blobs) / tw
    f = lambda x, y: sum(r * r / max((x - a) ** 2 + (y - b) ** 2, 1e-9) for a, b, r in blobs)
    pts = []
    for i in range(n):
        t = 2 * math.pi * i / n
        lo, hi = 0.0, 400.0
        for _ in range(50):
            m = (lo + hi) / 2
            lo, hi = (m, hi) if f(cx + m * math.cos(t), cy + m * math.sin(t)) > thr else (lo, m)
        pts.append((cx + lo * math.cos(t), cy + lo * math.sin(t)))
    return pts


def fit(pts, box=256, margin=20, oy=-3):
    """Centraliza no quadrado (um pouco acima do centro: centro óptico)."""
    xs, ys = [p[0] for p in pts], [p[1] for p in pts]
    w, h = max(xs) - min(xs), max(ys) - min(ys)
    s = (box - 2 * margin) / max(w, h)
    ox = (box - w * s) / 2 - min(xs) * s
    oyy = (box - h * s) / 2 - min(ys) * s + oy
    return [(x * s + ox, y * s + oyy) for x, y in pts]


def smooth(pts):
    """Catmull-Rom fechado -> Bézier cúbica."""
    n = len(pts)
    d = f"M{pts[0][0]:.1f} {pts[0][1]:.1f}"
    for i in range(n):
        p0, p1, p2, p3 = pts[i - 1], pts[i], pts[(i + 1) % n], pts[(i + 2) % n]
        c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
        c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
        d += f"C{c1[0]:.1f} {c1[1]:.1f} {c2[0]:.1f} {c2[1]:.1f} {p2[0]:.1f} {p2[1]:.1f}"
    return d + "Z"


# marca principal: gota grande embaixo à esquerda, menor subindo à direita
GOTA = smooth(fit(metaball([(100, 156, 62), (172, 88, 42)], thr=1.15)))
# corte pequeno (16-32 px): a mesma forma ocupando mais o quadro (o pescoço precisa continuar visível)
GOTA_P = smooth(fit(metaball([(100, 156, 62), (172, 88, 42)], thr=1.15), margin=8, oy=0))


def svg(body, vb="0 0 256 256", extra=""):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}"{extra}><title>Maktub</title>{body}</svg>\n'


# ---- wordmark "maktub": letras próprias em traço redondo (centro do traço) ----
W = 22  # traço
WORD = " ".join([
    "M0 90V25a25 25 0 0 1 50 0v65M50 25a25 25 0 0 1 50 0v65",                 # m
    "M188 45m-45 0a45 45 0 1 0 90 0a45 45 0 1 0-90 0M233 0v90",                 # a
    "M280 -52V90M280 58L336 2M302 38L338 90",                                   # k
    "M384 -34V56a34 34 0 0 0 34 34h6M362 0h52",                                 # t
    "M464 0v45a45 45 0 0 0 90 0M554 0v90",                                      # u
    "M600 -52V90M645 45m-45 0a45 45 0 1 0 90 0a45 45 0 1 0-90 0",               # b
])
# extensão com o traço: x -11..701, y -63..101
WX0, WY0, WW, WH = -11, -63, 712, 164


def wordmark(cor, x=0.0, y=0.0, s=1.0):
    return (f'<g transform="translate({x:.1f} {y:.1f}) scale({s:.4f}) translate({-WX0} {-WY0})">'
            f'<path d="{WORD}" fill="none" stroke="{cor}" stroke-width="{W}" stroke-linecap="round" stroke-linejoin="round"/></g>')


def simbolo(cor, d=GOTA):
    return f'<path fill="{cor}" d="{d}"/>'


def horizontal(cor_s, cor_w):
    # símbolo 256 de altura; wordmark com x-height ~ 45% do símbolo
    s = 0.8  # x-height alinhada ao centro do símbolo
    return svg(simbolo(cor_s) + wordmark(cor_w, 280, 128 - (45 - WY0) * s, s),
               vb=f"0 0 {280 + WW * s:.0f} 256")


def empilhado(cor_s, cor_w):
    s = 0.5
    ww = WW * s
    wide = max(256, ww)
    return svg(f'<g transform="translate({(wide - 256) / 2:.1f} 0)">{simbolo(cor_s)}</g>'
               + wordmark(cor_w, (wide - ww) / 2, 268, s), vb=f"0 0 {wide:.0f} {268 + WH * s:.0f}")


ARQS = {}
VARIANTES = {
    "preto": ("#000000", "#000000"),
    "branco": ("#FFFFFF", "#FFFFFF"),
    "escuro": (SKY_MOCHA, MOCHA_INK),   # pra fundo escuro (Mocha)
    "claro": (SKY_LATTE, LATTE_INK),    # pra fundo claro (Latte)
    "sky": (SKY_LATTE, SKY_LATTE),      # uma cor só
}
for nome, (cs, cw) in VARIANTES.items():
    ARQS[f"simbolo/maktub-simbolo-{nome}.svg"] = svg(simbolo(cs))
    ARQS[f"wordmark/maktub-wordmark-{nome}.svg"] = svg(wordmark(cw), vb=f"0 0 {WW} {WH}")
    ARQS[f"horizontal/maktub-horizontal-{nome}.svg"] = horizontal(cs, cw)
    ARQS[f"empilhado/maktub-empilhado-{nome}.svg"] = empilhado(cs, cw)

ARQS["simbolo/maktub-simbolo-pequeno.svg"] = svg(simbolo("#000000", GOTA_P))

# favicon: segue o tema do navegador (Sky do Latte no claro, Sky do Mocha no escuro)
ARQS["favicon/favicon.svg"] = svg(
    f'<style>path{{fill:{SKY_LATTE}}}@media (prefers-color-scheme:dark){{path{{fill:{SKY_MOCHA}}}}}</style>'
    f'<path d="{GOTA_P}"/>')


# ---- ícone de app (MAKTUB.md 9.2: fundo, placa de vidro, símbolo) ----
def icone(modo, plate=True):
    if modo == "escuro":
        bg1, bg2, surf, borda, g1, g2 = "#1E1E2E", MOCHA_BG, MOCHA_SURF, SKY_MOCHA, TEAL_MOCHA, SAPPHIRE_MOCHA
    else:
        bg1, bg2, surf, borda, g1, g2 = "#FFFFFF", "#DCE0E8", LATTE_SURF, SKY_LATTE, TEAL_LATTE, SKY_LATTE
    defs = (f'<defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{bg1}"/>'
            f'<stop offset="1" stop-color="{bg2}"/></linearGradient>'
            f'<linearGradient id="lava" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{g1}"/>'
            f'<stop offset="1" stop-color="{g2}"/></linearGradient>'
            f'<radialGradient id="luz" cx=".5" cy=".62" r=".5"><stop offset="0" stop-color="{borda}" stop-opacity=".22"/>'
            f'<stop offset="1" stop-color="{borda}" stop-opacity="0"/></radialGradient></defs>')
    corpo = f'<rect width="1024" height="1024" fill="url(#bg)"/><rect width="1024" height="1024" fill="url(#luz)"/>'
    if plate:  # placa ~76%, raio = raio do ícone (≈22%) − margem
        corpo += (f'<rect x="123" y="123" width="778" height="778" rx="104" fill="{surf}" fill-opacity=".88" '
                  f'stroke="{borda}" stroke-opacity=".5" stroke-width="4"/>')
    # símbolo ~50% da placa, no centro óptico
    corpo += f'<g transform="translate(256 250) scale(2)"><path fill="url(#lava)" d="{GOTA}"/></g>'
    return svg(defs + corpo, vb="0 0 1024 1024")


ARQS["icone-app/icone-app-escuro.svg"] = icone("escuro")
ARQS["icone-app/icone-app-claro.svg"] = icone("claro")
# Android/PWA maskable e tingido (só a gota, sem placa)
ARQS["icone-app/icone-app-maskable.svg"] = icone("escuro", plate=False)
ARQS["icone-app/icone-app-tingido.svg"] = svg(
    f'<g transform="translate(256 250) scale(2)"><path fill="#FFFFFF" d="{GOTA}"/></g>', vb="0 0 1024 1024")

for rel, conteudo in ARQS.items():
    p = os.path.join(AQUI, rel)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8", newline="\n") as fh:
        fh.write(conteudo)
print(len(ARQS), "arquivos")
