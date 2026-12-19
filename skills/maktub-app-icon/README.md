# maktub-app-icon

Skill do Claude Code para criar **ícones de app no estilo glossy dos anos 2000**: Aqua, Vista, Frutiger Aero, Web 2.0, iOS 6.
Ela tira o ícone da ideia, passa por arquétipos e por uma arte em camadas com luz de volume, e entrega o kit pronto para iOS, macOS, Android, Windows e web.

![arquétipos](assets/demo/arquetipos.png)

## Instalar

```sh
git clone https://github.com/kaiqueolvira/maktub-app-icon ~/.claude/skills/maktub-app-icon
```

Depois é só pedir ao Claude um ícone de app ("faz um ícone glossy pro meu app de música"). A skill guia o resto: briefing, escolha do arquétipo, desenho, pele e kit.

Requisitos: Python 3.10+, `fonttools`, `Pillow` e Google Chrome ou Chromium (para renderizar PNG sem janela).

```sh
pip install fonttools pillow
```

## O que tem

| Script | O que faz |
|---|---|
| `scripts/glossy.py` | Renderiza um glifo SVG como ícone glossy. Tem os estilos placa, orbe, objeto e selo. Os materiais são gloss, satin, petal, jelly, chrome, sticker, emboss e white. Também faz texturas (raios, linhas, cena em close) e ornamentos (faixa, brilho, reflexo). |
| `scripts/wordmark.py` | Transforma texto em glifo, com a Ubuntu Sans e curva de banner. |
| `scripts/recipe_sheet.py` | Monta uma folha de comparação com várias receitas, cada uma em tamanho grande e em 64, 32 e 16 px. |
| `scripts/app_icon_kit.py` | Gera o kit completo: AppIcon.appiconset (claro, escuro e tingido), iconset do macOS, mipmaps e ícone adaptativo do Android, .ico do Windows, favicon e manifest da web. |

Exemplo rápido:

```sh
python scripts/glossy.py assets/glyphs/cerejas.svg -o cerejas.svg --style badge --accent graphite --png 512
python scripts/app_icon_kit.py assets/glyphs/play.svg -o kit/ --style orb --accent blue --bezel metal
```

Os glifos em camadas são SVGs 256×256. Cada `<g>` de topo leva `data-color` (hex ou nome de cor) e `data-material`, e o motor pinta cada peça com luz e sombra próprias.

## Referências

- `references/estudo-arquetipos.md`: os 9 arquétipos (placa e símbolo, adesivo, gel, ilustração em camadas, selo, palavra em banner, selo estrelado, orbe, cena), com a pesquisa e as autoavaliações.
- `references/glossy-style.md`: a receita de luz, placas, brilho e cor.
- `SKILL.md`: o fluxo que o Claude segue.

## Licença

MIT. É um fork de [logo-design-skill](https://github.com/kaankiziltug/logo-design-skill), de kaankiziltug, e o `NOTICE.md` lista o que mudou. A fonte Ubuntu Sans segue a Ubuntu Font Licence (`assets/fonts/UFL-1.0-UbuntuSans.txt`). Cores da paleta Catppuccin.
