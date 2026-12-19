"""Gera os 20 conceitos de logo do Maktub (SVG em preto, 256x256) e a folha de comparação.

Uso: python logo/conceitos/gerar.py
Saída: logo/conceitos/NN-nome.svg e logo/conceitos/folha.html
A tinta é sempre #000000 (a folha troca por Sky/Mocha/Latte); 'black'/'white' só aparecem em máscaras.
"""
import math, os, base64, html

AQUI = os.path.dirname(os.path.abspath(__file__))
INK = "#000000"
R = 'stroke-linecap="round" stroke-linejoin="round" fill="none"'


def svg(body, defs=""):
    d = f"<defs>{defs}</defs>" if defs else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256">{d}{body}</svg>\n'


def st(w):
    return f'stroke="{INK}" stroke-width="{w}" {R}'


def knock(mid, shape, cut):
    """shape preenchido em tinta, com 'cut' (desenhado em preto) recortado por máscara."""
    defs = (f'<mask id="{mid}" maskUnits="userSpaceOnUse" x="0" y="0" width="256" height="256">'
            f'<rect width="256" height="256" fill="white"/>{cut}</mask>')
    return svg(f'<g mask="url(#{mid})">{shape}</g>', defs)


def metaball(blobs, thr=1.0, n=240):
    """Contorno de metaballs por raios a partir do centro ponderado."""
    tw = sum(r * r for _, _, r in blobs)
    cx = sum(x * r * r for x, _, r in blobs) / tw
    cy = sum(y * r * r for _, y, r in blobs) / tw
    f = lambda x, y: sum(r * r / max((x - bx) ** 2 + (y - by) ** 2, 1e-6) for bx, by, r in blobs)
    pts = []
    for i in range(n):
        a = 2 * math.pi * i / n
        lo, hi = 0.0, 200.0
        for _ in range(40):
            m = (lo + hi) / 2
            if f(cx + m * math.cos(a), cy + m * math.sin(a)) > thr:
                lo = m
            else:
                hi = m
        pts.append((cx + lo * math.cos(a), cy + lo * math.sin(a)))
    return "M" + "L".join(f"{x:.1f} {y:.1f}" for x, y in pts) + "Z"


C = []  # (arquivo, nome, ideia, svg)

C.append(("01-m-traco", "M de traço", "O M na grade do Phosphor: traço uniforme, pontas redondas.",
          svg(f'<polyline points="56,192 56,68 128,144 200,68 200,192" {st(24)}/>')))

C.append(("02-m-cursor", "M + cursor", "O M acabou de ser escrito: o cursor ainda está ali.",
          svg(f'<g transform="translate(6 0)"><polyline points="36,188 36,72 100,140 164,72 164,188" {st(24)}/>'
              f'<rect x="184" y="156" width="36" height="32" rx="4" fill="{INK}"/></g>')))

C.append(("03-m-minusculo-cursor", "m▌", "m minúsculo da Ubuntu com o cursor-bloco piscando.",
          svg(f'<g transform="translate(8 0)"><path d="M28 196V136a28 28 0 0 1 56 0v60M84 136a28 28 0 0 1 56 0v60" {st(24)}/>'
              f'<rect x="170" y="110" width="44" height="86" rx="6" fill="{INK}"/></g>')))

C.append(("04-prompt", "Prompt >_", "O prompt do terminal: onde tudo começa a ser escrito.",
          svg(f'<polyline points="64,80 120,128 64,176" {st(26)}/><line x1="144" y1="176" x2="196" y2="176" {st(26)}/>')))

C.append(("05-placa-prompt", "Placa + >_", "O prompt dentro da placa de vidro Terminal.",
          svg(f'<rect x="28" y="28" width="200" height="200" rx="44" {st(16)}/>'
              f'<polyline points="78,94 116,128 78,162" {st(20)}/><line x1="134" y1="162" x2="178" y2="162" {st(20)}/>')))

C.append(("06-tela-crt", "Tela CRT", "Uma janela com linhas de texto; a última ainda sendo escrita.",
          svg(f'<path fill="{INK}" fill-rule="evenodd" d="M56 32h144a24 24 0 0 1 24 24v144a24 24 0 0 1-24 24H56a24 24 0 0 1-24-24V56a24 24 0 0 1 24-24z'
              'M64 80h128v20H64zM64 118h128v20H64zM64 156h72v20H64zM152 156h20v20h-20z"/>')))

C.append(("07-gota-lava", "Gota de lava", "Duas gotas de metaball se encontrando, como na lava do fundo.",
          svg(f'<path fill="{INK}" d="{metaball([(100, 156, 62), (172, 88, 42)], thr=1.15)}"/>')))

C.append(("08-m-pingando", "M que pinga", "Do vértice do M escorre uma gota de lava.",
          svg(f'<polyline points="48,168 48,64 128,144 208,64 208,168" {st(24)}/>'
              f'<path fill="{INK}" d="M128 170C128 170 148 192 148 206a20 20 0 0 1-40 0C108 192 128 170 128 170z"/>')))

C.append(("09-bolha", "Bolha", "Bolha de sabão Aero, com o reflexo e uma bolhinha subindo.",
          svg(f'<circle cx="120" cy="140" r="84" {st(20)}/><path d="M78 124A46 46 0 0 1 104 98" {st(16)}/>'
              f'<circle cx="208" cy="48" r="18" {st(12)}/>')))

C.append(("10-bolha-m", "Bolha com M", "Um disco cheio com o M recortado no meio.",
          knock("k10", f'<circle cx="128" cy="128" r="104" fill="{INK}"/>',
                '<polyline points="80,166 80,96 128,146 176,96 176,166" stroke="black" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" fill="none"/>')))

C.append(("11-mk", "mk", "O prefixo dos tokens: m e k dividindo a mesma haste.",
          svg(f'<path d="M36 200V136a28 28 0 0 1 56 0v64M92 136a28 28 0 0 1 56 0v64M148 56V200M148 162L210 104M174 140L214 200" {st(22)}/>')))

C.append(("12-cursor-m", "Cursor com M", "O próprio cursor-bloco, com o M escrito dentro.",
          knock("k12", f'<rect x="56" y="28" width="144" height="200" rx="18" fill="{INK}"/>',
                '<polyline points="92,166 92,94 128,134 164,94 164,166" stroke="black" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" fill="none"/>')))

C.append(("13-gota-prompt", "Gota + prompt", "Lava e terminal juntos: o prompt dentro de uma gota.",
          knock("k13", f'<path fill="{INK}" d="M128 24C150 62 206 116 206 158A78 78 0 0 1 50 158C50 116 106 62 128 24Z"/>',
                '<polyline points="94,138 122,162 94,186" stroke="black" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
                '<line x1="136" y1="186" x2="164" y2="186" stroke="black" stroke-width="16" stroke-linecap="round"/>')))

C.append(("14-m-escrito", "M escrito", "\"Está escrito\": o M num traço só, como escrita à mão.",
          svg(f'<path d="M36 188C36 120 52 76 74 76C100 76 104 152 128 152C152 152 156 76 182 76C204 76 220 120 220 188" {st(24)}/>')))

C.append(("15-placa-m", "Placa + M", "O favicon de hoje, refeito: M de traço na placa de vidro.",
          svg(f'<rect x="24" y="24" width="208" height="208" rx="44" {st(16)}/>'
              f'<polyline points="84,164 84,96 128,142 172,96 172,164" {st(20)}/>')))

C.append(("16-lampada", "Lâmpada de lava", "A silhueta da lava lamp, com duas gotas dentro.",
          svg(f'<path d="M106 36H150L184 176H72Z" {st(14)}/><path d="M76 176L94 220H162L180 176" {st(14)}/>'
              f'<circle cx="118" cy="146" r="16" fill="{INK}"/><circle cx="142" cy="96" r="11" fill="{INK}"/>')))

px = "X...X XX.XX X.X.X X...X X...X".split()
C.append(("17-m-pixel", "M de pixels", "O M em pixels de LCD, o modo economia do fundo.",
          svg("".join(f'<rect x="{32 + c * 40}" y="{32 + r * 40}" width="32" height="32" rx="5" fill="{INK}"/>'
                      for r, row in enumerate(px) for c, ch in enumerate(row) if ch == "X"))))

stripes = "".join(f'<rect x="0" y="{y}" width="256" height="11"/>' for y in range(44, 212, 18))
C.append(("18-m-varredura", "M em varredura", "Um M cheio cortado pelas linhas de CRT.",
          svg(f'<g clip-path="url(#c18)"><polygon fill="{INK}" points="40,210 40,46 90,46 128,108 166,46 216,46 216,210 174,210 174,122 128,190 82,122 82,210"/></g>',
              f'<clipPath id="c18">{stripes}</clipPath>')))

dots = {1: (96, 64), 2: (96, 128), 3: (96, 192), 4: (160, 64), 5: (160, 128), 6: (160, 192)}
C.append(("19-braille", "⠍ braille", "A letra m em braille, como o carregamento braille do Maktub.",
          svg("".join(f'<circle cx="{x}" cy="{y}" r="26" fill="{INK}"/>' if k in (1, 3, 4)
                      else f'<circle cx="{x}" cy="{y}" r="20" {st(8)}/>' for k, (x, y) in dots.items()))))

C.append(("20-powerline", "Segmento de status", "Um segmento da barra de status (estilo vim) com o M.",
          knock("k20", f'<path fill="{INK}" d="M52 64H168L214 128L168 192H52A20 20 0 0 1 32 172V84A20 20 0 0 1 52 64Z"/>',
                '<polyline points="70,158 70,98 104,132 138,98 138,158" stroke="black" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" fill="none"/>')))

# ---- grava os SVGs ----
for arq, *_ , s in C:
    with open(os.path.join(AQUI, arq + ".svg"), "w", encoding="utf-8") as fh:
        fh.write(s)


def uri(s, cor):
    s = s.replace(INK, cor)
    return "data:image/svg+xml;base64," + base64.b64encode(s.encode()).decode()


cards = []
for i, (arq, nome, ideia, s) in enumerate(C, 1):
    cards.append(f'''<div class="card"><div class="n">{i:02d}</div>
<div class="big"><img src="{uri(s, '#11111B')}" width="150" height="150"></div>
<div class="row"><div class="t moc"><img src="{uri(s, '#89DCEB')}" width="56"></div>
<div class="t lat"><img src="{uri(s, '#006EAB')}" width="56"></div>
<div class="sm"><img src="{uri(s, '#11111B')}" width="32"><img src="{uri(s, '#11111B')}" width="16"></div></div>
<h3>{html.escape(nome)}</h3><p>{html.escape(ideia)}</p></div>''')

pagina = f'''<!DOCTYPE html><html lang="pt-BR"><meta charset="utf-8"><title>Maktub: 20 conceitos de logo</title>
<style>
body{{margin:0;padding:32px;background:#E6E9EF;font-family:"Ubuntu Sans",system-ui,sans-serif;color:#4C4F69}}
h1{{margin:0 0 4px;font-size:28px}} .sub{{margin:0 0 24px;color:#63667B}}
.grid{{display:grid;grid-template-columns:repeat(5,1fr);gap:16px}}
.card{{background:#fff;border-radius:12px;padding:16px;position:relative}}
.n{{position:absolute;top:12px;left:14px;font:700 14px "Ubuntu Sans Mono",monospace;color:#8C8FA1}}
.big{{display:flex;justify-content:center;padding:8px 0 12px}}
.row{{display:flex;gap:8px;align-items:center}}
.t{{width:72px;height:72px;border-radius:12px;display:flex;align-items:center;justify-content:center}}
.moc{{background:#11111B;box-shadow:inset 0 0 0 1px rgba(137,220,235,.5)}} .lat{{background:#EFF1F5}}
.sm{{display:flex;gap:10px;align-items:center;margin-left:6px}}
h3{{margin:12px 0 2px;font-size:16px}} p{{margin:0;font-size:13px;line-height:18px;color:#63667B}}
</style>
<h1>Maktub: 20 conceitos de logo</h1>
<p class="sub">Grande em preto · Sky no Mocha · Sky no Latte · tamanho real de 32 e 16 px</p>
<div class="grid">{"".join(cards)}</div></html>'''
with open(os.path.join(AQUI, "folha.html"), "w", encoding="utf-8") as fh:
    fh.write(pagina)
print(len(C), "conceitos gerados")
