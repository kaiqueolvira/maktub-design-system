"""Tira o desenho de um ícone do Phosphor (fonte SVG do pacote @phosphor-icons/web)
e devolve o caminho SVG numa caixa de 24 x 24, com y pra baixo, pronto pro FigCraft.

Uso: python phosphor_path.py house house-fill folder-simple ...
Escreve figcraft/icones/phosphor.json com {nome: caminho}.
"""
import json
import os
import re
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.normpath(os.path.join(AQUI, "..", ".."))
FONTES = {
    "regular": os.path.join(RAIZ, "site/node_modules/@phosphor-icons/web/src/regular/Phosphor.svg"),
    "fill": os.path.join(RAIZ, "site/node_modules/@phosphor-icons/web/src/fill/Phosphor-Fill.svg"),
}
EM, ASC, TAM = 1024.0, 960.0, 24.0


def glifo(nome):
    arq = FONTES["fill" if nome.endswith("-fill") else "regular"]
    txt = open(arq, encoding="utf-8").read()
    m = re.search(r'<glyph[^>]*glyph-name="%s"[^>]*\sd="([^"]+)"' % re.escape(nome), txt)
    if not m:
        m = re.search(r'<glyph[^>]*glyph-name="(?:[^"]*, )?%s(?:,[^"]*)?"[^>]*\sd="([^"]+)"' % re.escape(nome), txt)
    if not m:
        raise SystemExit("não achei " + nome)
    return m.group(1)


TOK = re.compile(r"[MmLlHhVvCcSsQqTtAaZz]|-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?")
NARGS = {"M": 2, "L": 2, "H": 1, "V": 1, "C": 6, "S": 4, "Q": 4, "T": 2, "A": 7, "Z": 0}


def absoluto(d):
    toks = TOK.findall(d)
    i, cmd, out = 0, None, []
    x = y = sx = sy = 0.0
    lc = lq = None  # último controle cúbico / quadrático
    while i < len(toks):
        t = toks[i]
        if re.match(r"[A-Za-z]", t):
            cmd = t
            i += 1
            if cmd in "Zz":
                out.append(("Z",))
                x, y = sx, sy
                lc = lq = None
                continue
        n = NARGS[cmd.upper()]
        a = [float(v) for v in toks[i:i + n]]
        i += n
        rel = cmd.islower()
        C = cmd.upper()
        if C == "M":
            x, y = (x + a[0], y + a[1]) if rel else (a[0], a[1])
            sx, sy = x, y
            out.append(("M", x, y))
            cmd = "l" if rel else "L"
            lc = lq = None
        elif C == "L":
            x, y = (x + a[0], y + a[1]) if rel else (a[0], a[1])
            out.append(("L", x, y)); lc = lq = None
        elif C == "H":
            x = x + a[0] if rel else a[0]
            out.append(("L", x, y)); lc = lq = None
        elif C == "V":
            y = y + a[0] if rel else a[0]
            out.append(("L", x, y)); lc = lq = None
        elif C in "CS":
            if C == "C":
                p = [(a[0], a[1]), (a[2], a[3]), (a[4], a[5])]
            else:
                p = [None, (a[0], a[1]), (a[2], a[3])]
            if rel:
                p = [None if q is None else (x + q[0], y + q[1]) for q in p]
            if p[0] is None:
                p[0] = (2 * x - lc[0], 2 * y - lc[1]) if lc else (x, y)
            out.append(("C", *p[0], *p[1], *p[2]))
            lc = p[1]; lq = None
            x, y = p[2]
        elif C in "QT":
            if C == "Q":
                p = [(a[0], a[1]), (a[2], a[3])]
            else:
                p = [None, (a[0], a[1])]
            if rel:
                p = [None if q is None else (x + q[0], y + q[1]) for q in p]
            if p[0] is None:
                p[0] = (2 * x - lq[0], 2 * y - lq[1]) if lq else (x, y)
            out.append(("Q", *p[0], *p[1]))
            lq = p[0]; lc = None
            x, y = p[1]
        elif C == "A":
            ex, ey = (x + a[5], y + a[6]) if rel else (a[5], a[6])
            out.append(("A", a[0], a[1], a[2], a[3], a[4], ex, ey))
            x, y = ex, ey; lc = lq = None
    return out


def caixa(segs):
    s = TAM / EM
    def px(v): return round(v * s, 3)
    def py(v): return round((ASC - v) * s, 3)
    partes = []
    for g in segs:
        c = g[0]
        if c == "Z":
            partes.append("Z")
        elif c == "A":
            rx, ry, rot, la, sw, ex, ey = g[1:]
            # y invertido troca o sentido do arco
            partes.append("A %g %g %g %d %d %g %g" % (round(rx * s, 3), round(ry * s, 3), -rot, int(la), 1 - int(sw), px(ex), py(ey)))
        else:
            v = g[1:]
            pts = " ".join("%g %g" % (px(v[k]), py(v[k + 1])) for k in range(0, len(v), 2))
            partes.append(c + " " + pts)
    return " ".join(partes)


if __name__ == "__main__":
    saida = os.path.join(AQUI, "phosphor.json")
    dados = json.load(open(saida, encoding="utf-8")) if os.path.exists(saida) else {}
    for nome in sys.argv[1:]:
        dados[nome] = caixa(absoluto(glifo(nome)))
    json.dump(dados, open(saida, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
    print(len(dados), "ícones em", saida)
