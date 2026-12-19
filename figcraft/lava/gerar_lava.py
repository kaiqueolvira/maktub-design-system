"""Renderiza um quadro parado da lava lamp do Maktub, igual ao shader do site
(site/src/scripts/walls.js), com o vidro jateado por cima (.lava::after em maktub.css).
Gera um PNG por paleta, no tamanho do celular (390x844, em 2x)."""
import colorsys, json, math, os, re
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

AQUI = os.path.dirname(os.path.abspath(__file__))
VARS = os.path.join(AQUI, "..", "maktub.variables.json")
W, H, ESCALA = 390, 844, 2
T = 40.0  # o mesmo quadro que o site mostra com movimento reduzido


def h(n):
    return math.modf(math.sin(n) * 43758.5453)[0] % 1.0


def hsl(hue, s, l):
    r, g, b = colorsys.hls_to_rgb((hue % 360) / 360, l, s)
    return np.array([r, g, b])


def lava(c1, c2, c3, bg, w, hh):
    ys, xs = np.mgrid[0:hh, 0:w].astype(np.float64)
    ys = hh - 1 - ys  # gl_FragCoord tem o y pra cima
    uvx, uvy = (xs + 0.5) / w, (ys + 0.5) / hh
    a = w / hh
    px, py = uvx * a, uvy
    f = np.zeros_like(px); col = np.zeros(px.shape + (3,)); gx = np.zeros_like(px); gy = np.zeros_like(px)
    for i in range(11):
        fi = float(i)
        sp = .16 + .15 * h(fi * 7.13 + 1.); ph = h(fi * 3.31 + 2.) * 6.2831
        y = .5 + .62 * math.sin(T * sp + ph)
        x = (.08 + .84 * h(fi * 1.77 + 3.)) * a + .05 * math.sin(T * sp * 1.6 + ph * 1.3)
        r = .05 + .05 * h(fi * 5.93 + 4.)
        dx = px - x; dy = (py - y) * (.8 + .25 * math.cos(T * sp + ph))
        dd = np.maximum(dx * dx + dy * dy, 1e-5)
        k = r * r / dd; f += k
        m = fi % 3.
        cc = c1 if m < .5 else (c2 if m < 1.5 else c3)
        col += cc * k[..., None]
        gx += -2. * k * dx / dd; gy += -2. * k * dy / dd
    yb = uvy + .035; pb = .05 / yb; f += pb; col += c1 * pb[..., None]; gy += -.05 / (yb * yb)
    yt = 1.02 - uvy; pt = .012 / yt; f += pt; col += c2 * pt[..., None]; gy += .012 / (yt * yt)
    base = col / f[..., None]
    t = np.clip((f - .96) / .08, 0, 1); inside = t * t * (3 - 2 * t)
    nx = -(gx / (f * f)) * .09; ny = -(gy / (f * f)) * .09; nz = np.ones_like(nx)
    ln = np.sqrt(nx * nx + ny * ny + nz * nz); nx, ny, nz = nx / ln, ny / ln, nz / ln
    L = np.array([-.35, .55, .75]); L = L / np.linalg.norm(L)
    nl = nx * L[0] + ny * L[1] + nz * L[2]
    df = np.maximum(nl, 0)
    rz = 2 * nl * nz - L[2]  # z do reflect(-L, n)
    sp2 = np.maximum(rz, 0) ** 40
    rim = (1 - nz) ** 1.5
    blob = base * (.45 + .75 * df)[..., None] + (sp2 * .55)[..., None] + base * (rim * .6)[..., None]
    t2 = np.clip((f - .25) / .7, 0, 1); s2 = t2 * t2 * (3 - 2 * t2)
    bgc = (bg * .55 + c1 * (.35 * (1 - uvy) ** 3)[..., None] + base * (.28 * s2)[..., None]
           + (.035 * (1 - np.abs(uvx * 2 - 1)))[..., None])
    out = bgc * (1 - inside[..., None]) + blob * inside[..., None]
    return np.clip(out, 0, 1)


def vidro(img, w, hh):
    """backdrop-filter: blur(clamp(4px, 3cqh, 22px)) saturate(150%) + os dois brilhos."""
    raio = max(4, min(22, .03 * hh / ESCALA)) * ESCALA
    pad = int(raio * 3)
    grande = Image.fromarray(np.pad(np.asarray(img), ((pad, pad), (pad, pad), (0, 0)), mode="reflect"))
    img = grande.filter(ImageFilter.GaussianBlur(raio)).crop((pad, pad, pad + w, pad + hh))
    img = ImageEnhance.Color(img).enhance(1.5)
    arr = np.asarray(img).astype(np.float64) / 255
    ys, xs = np.mgrid[0:hh, 0:w].astype(np.float64)
    # linear-gradient(100deg, transparent 22%, rgba(255,255,255,.07) 34%, transparent 48%)
    ang = math.radians(100); dx, dy = math.sin(ang), -math.cos(ang)
    L = abs(w * dx) + abs(hh * dy)
    p = ((xs - w / 2) * dx + (ys - hh / 2) * dy) / L + .5
    s = np.where(p < .34, np.clip((p - .22) / .12, 0, 1), np.clip((.48 - p) / .14, 0, 1)) * .07
    # linear-gradient(rgba(255,255,255,.08), rgba(255,255,255,.02))
    s2 = .08 - .06 * (ys / (hh - 1))
    for a in (s, s2):
        arr = arr * (1 - a[..., None]) + a[..., None]
    return Image.fromarray((np.clip(arr, 0, 1) * 255 + .5).astype(np.uint8))


def main():
    meta = json.load(open(VARS, encoding="utf-8"))["meta"]
    modos = meta["variableCollections"]["C:pal"]["modes"]
    v = meta["variables"]
    w, hh = W * ESCALA, H * ESCALA
    for i, modo in enumerate(modos):
        mid = modo["modeId"]
        cor = lambda nome: np.array([v[f"V:C:pal:{nome}"]["valuesByMode"][mid][c] for c in "rgb"])
        wacc, bg = cor("principal"), cor("fundo")
        hue = colorsys.rgb_to_hls(*wacc)[0] * 360
        c1, c2, c3 = hsl(hue, 1, .52), hsl(hue - 24, 1, .5), hsl(hue + 24, 1, .55)
        img = Image.fromarray((lava(c1, c2, c3, bg, w, hh) * 255 + .5).astype(np.uint8))
        img = vidro(img, w, hh)
        nome = re.sub(r"[^a-z0-9]+", "-", modo["name"].lower().replace("é", "e").replace("ó", "o")).strip("-")
        img.save(os.path.join(AQUI, f"{i:02d}-{nome}.png"), optimize=True)
        print(i, modo["name"])


if __name__ == "__main__":
    main()
