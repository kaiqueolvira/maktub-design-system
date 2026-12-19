"""Monta logo/folha-kit.html, a visão geral do kit. Uso: python logo/folha_kit.py"""
import os
A = os.path.dirname(os.path.abspath(__file__))
def img(p, w=None, h=None):
    s = f' width="{w}"' if w else ''
    s += f' height="{h}"' if h else ''
    return f'<img src="{p}"{s}>'
tile = lambda bg, inner, extra="": f'<div class="tile" style="background:{bg};{extra}">{inner}</div>'
tab = lambda bg, fg, ic: (f'<div class="tab" style="background:{bg};color:{fg}">{img(ic,16,16)}<span>Maktub · Início</span></div>')
h = f'''<!DOCTYPE html><html lang="pt-BR"><meta charset="utf-8"><title>Maktub: kit da logo</title>
<style>body{{margin:0;padding:40px;background:#E6E9EF;font-family:"Ubuntu Sans",system-ui,sans-serif;color:#4C4F69}}
h1{{margin:0 0 4px;font-size:28px}}h2{{font-size:15px;margin:28px 0 10px;color:#63667B;font-weight:500}}
.row{{display:flex;gap:16px;flex-wrap:wrap;align-items:stretch}}
.tile{{border-radius:12px;padding:32px;display:flex;align-items:center;justify-content:center;gap:24px}}
.tab{{display:flex;gap:8px;align-items:center;padding:8px 14px;border-radius:8px 8px 0 0;font-size:13px;width:200px}}
.lbl{{font-size:12px;color:#8C8FA1;margin-top:6px}}</style>
<h1>Maktub: kit da logo</h1><p style="margin:0;color:#63667B">Gota de lava · Sky como cor principal · Mocha e Latte</p>
<h2>Horizontal</h2><div class="row">
{tile("#11111B", img("horizontal/maktub-horizontal-escuro.svg", h=110), "flex:1")}
{tile("#EFF1F5", img("horizontal/maktub-horizontal-claro.svg", h=110), "flex:1")}</div>
<h2>Empilhado · símbolo · uma cor</h2><div class="row">
{tile("#181825", img("empilhado/maktub-empilhado-escuro.svg", h=200))}
{tile("#FFFFFF", img("empilhado/maktub-empilhado-claro.svg", h=200))}
{tile("#FFFFFF", img("simbolo/maktub-simbolo-sky.svg", 150) + img("simbolo/maktub-simbolo-preto.svg", 150))}
{tile("#006EAB", img("simbolo/maktub-simbolo-branco.svg", 150))}</div>
<h2>Ícone de app (escuro, claro, maskable, tingido)</h2><div class="row">
{tile("#E6E9EF", img("icone-app/icone-app-escuro.svg", 180, 180) + img("icone-app/icone-app-claro.svg", 180, 180) + img("icone-app/icone-app-maskable.svg", 180, 180) + '<div style="background:#4C4F69;border-radius:40px">' + img("icone-app/icone-app-tingido.svg", 180, 180) + '</div>', "padding:0;justify-content:flex-start")}
</div>
<h2>Favicon em tamanho real (16 px na aba, 32 px) e ícone pequeno</h2><div class="row">
<div>{tab("#DCE0E8", "#4C4F69", "folha-favicon-claro.svg")}</div>
<div>{tab("#1E1E2E", "#CDD6F4", "folha-favicon-escuro.svg")}</div>
{tile("#FFFFFF", img("favicon/favicon.svg", 32, 32) + img("favicon/favicon.svg", 16, 16) + img("icone-app/icone-app-escuro.svg", 32, 32) + img("icone-app/icone-app-escuro.svg", 16, 16), "padding:16px")}
</div></html>'''
open(os.path.join(A, "folha-kit.html"), "w", encoding="utf-8").write(h)
