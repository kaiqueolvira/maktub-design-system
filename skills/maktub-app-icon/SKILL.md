---
name: maktub-app-icon
description: Motor de ícones e logos de app do Maktub, no estilo glossy/skeuomórfico (Aqua, iOS 6, Vista, Web 2.0): plaquinha com degradê, brilho em arco, bisel, orbes de vidro, objetos 3D cromados ou de bala. Um glifo plano vira o kit inteiro de iOS (claro, escuro e tingido), macOS, Android adaptativo, Windows .ico e web/PWA, com as cores do Catppuccin. Fork da skill logo-design (MIT). Use quando pedirem ícone de app, logo de app, favicon ou kit de ícones no Maktub, ou qualquer ícone "brilhante", "glossy", "anos 2000", "iOS 6", "Aqua" ou "skeuomórfico".
---

# Maktub app icon (glossy)

Fork de [logo-design](https://github.com/kaankiziltug/logo-design-skill) (MIT, © kaankiziltug; veja `LICENSE` e
`NOTICE.md`). Mantém o processo de logo da skill original e acrescenta uma **pele glossy** e um **gerador de kit
por plataforma**.

Responda na língua do usuário (o dono do Maktub escreve em português informal).

## A ideia em uma frase

**O glifo é a ideia e a pele é a época.** Primeiro desenhe um glifo plano, preto, que funcione sozinho a 16 px.
Depois o `glossy.py` dá a ele a luz da era glossy. O brilho nunca salva um glifo fraco.

## Ferramentas

Os scripts ficam em `scripts/`, em Python 3. No Windows rode com `python`; o PNG sai do Chrome headless.

| Script | Pra quê |
|---|---|
| `glossy.py` | **Novo (v2).** Glifo ou ilustração em camadas → ícone glossy em SVG de 1024 (e PNG). Estilos `tile`, `orb`, `object` e `badge`; materiais `white`, `gloss`, `satin`, `jelly`, `chrome`, `sticker`, `emboss`, `flat` e `ink` (luz de volume, sem contorno preto); texturas (incluindo `scene`); ornamentos `swoosh`, `sparkle` e `reflection`; variantes bleed, escura, tingida e pequena. |
| `wordmark.py` | **Novo.** Texto → glifo em caminhos com a Ubuntu Sans, com banner (`--arc`) e espaçamento. (O `--box` existe, mas palavra vazada numa caixa é a cara de um logo famoso: não use como arquétipo.) |
| `recipe_sheet.py` | **Novo.** Uma imagem comparando receitas (ícone grande + 64/32/16 px reais). É o que se mostra no checkpoint. |
| `app_icon_kit.py` | **Novo.** Uma receita → kit completo: `ios/AppIcon.appiconset`, `macos/AppIcon.iconset`, `android/` adaptativo + mipmaps, `windows/app.ico` + logos MSIX, `web/` favicon, manifest e maskable, mais o `preview.png`. |
| `svg_audit.py` | Audita o **glifo** (não o ícone glossy, que usa filtros de propósito). |
| `preview_sheet.py`, `concept_sheet.py` | Testes e folha de conceitos do glifo, da skill original. |
| `render_png.py`, `export_variants.py`, `presentation_board.py` | Da skill original. |

A biblioteca de 1.400 logos **não** vem no fork, porque são marcas registradas de terceiros. Se a skill `logo-design`
estiver instalada em `~/.claude/skills/logo-design`, o `svglib` usa a biblioteca de lá (ou a que estiver em
`MAKTUB_LOGO_LIBRARY`). Pra pesquisar a categoria, use a skill original.

Glifos de exemplo (originais) ficam em `assets/glyphs/`, e a folha com um exemplo de cada arquétipo em
`assets/demo/arquetipos.png`.

## Fluxo

### 1. Briefing (rápido)
Nome do app, o que ele faz, 3 a 5 adjetivos e onde ele roda. Pergunte no máximo 5 coisas de uma vez, ou assuma e
diga o que assumiu. Escolha a **cor principal** entre os 14 tons do Catppuccin (seção 9.5 do `MAKTUB.md`), e
cuide pra que apps irmãos não fiquem com a mesma cor e o mesmo estilo.

### 2. Arquétipo antes de tudo
Leia `references/estudo-arquetipos.md`. Para cada app, escolha **3 arquétipos diferentes** e faça um conceito em
cada um. Não vale entregar 5 peles do mesmo glifo.

| Arquétipo | Receita |
|---|---|
| A · placa + símbolo | `--style tile` (glifo `white`) |
| B · adesivo | `--glyph sticker --gloss none`, numa placa viva |
| C · gel ou cromo | `--style object --glyph jelly` ou `--glyph chrome`, com `--ornament reflection` ou `sparkle` |
| D · ilustração em camadas | glifo com `data-color`/`data-material` por peça, `--style object`, `--ornament swoosh` |
| E · selo | `--style badge --accent graphite`: aro de metal e o objeto vazando |
| F · palavra em banner | `wordmark.py --arc 0.4` + `--glyph gloss --glyph-scale 0.84` |
| G · selo estrelado (Web 2.0) | `--shape seal --texture rays`, símbolo branco |
| H · orbe | `--style orb --bezel metal` |
| I · cena (foto em close) | `--texture scene --ground lime --glyph-scale 1.35 --glyph-dy 0.22`: assunto grande, cortado pela borda, fundo desfocado |

### 3. Arte (o processo da skill original, com cara de ilustração)
- Ideias de uma frase, as 3 melhores e mais diferentes (`references/discovery-brief.md`, `references/mark-types.md`).
- **Formas cheias e gordas, não traço de ícone de interface.** Separe as peças em `<g data-color="…"
  data-material="…">`, na ordem de trás pra frente, e sobreponha pra dar profundidade: cada peça faz sombra na de
  trás.
- `viewBox="0 0 256 256"`, poucas âncoras e furos com `fill-rule="evenodd"` (`references/svg-construction.md`).
- Teste a silhueta chapada: `svg_audit.py` e `preview_sheet.py`. Tem que ser lida a 16 px.
- Pra texto: `python scripts/wordmark.py "nome" -o palavra.svg --upper --arc 0.4`.

### 4. Pele (`glossy.py`)
```bash
python scripts/glossy.py contatos.svg -o icone.svg --style object --ornament swoosh --png 512
python scripts/glossy.py cerejas.svg -o icone.svg --style badge --accent graphite --png 512
```
**Olhe o PNG.** Desenhar em SVG é desenhar no escuro.

### 5. Checkpoint: mostre e pare
Monte a folha com 3 glifos × 1 ou 2 receitas cada:
```bash
python scripts/recipe_sheet.py -o receitas.png "a.svg | accent=sky" "a.svg | style=orb, bezel=metal, accent=blue" "b.svg | style=object, accent=green" --labels "A · tile" "A · orb" "B · objeto"
```
Mostre a imagem, uma linha por opção e a sua recomendação. Depois ofereça o kit e **espere a resposta**.

### 6. Kit (só depois do sim)
```bash
python scripts/app_icon_kit.py final.svg --name "Nome do App" --accent sky --texture lines -o kit/
```
Abra o `kit/preview.png` e confira os tamanhos pequenos. Leva uns 2 minutos, porque cada PNG passa pelo Chrome.
Na entrega, diga o que vai em cada plataforma:
- **iOS:** arraste `ios/AppIcon.appiconset` pro `Assets.xcassets`.
- **macOS:** num Mac, `iconutil -c icns macos/AppIcon.iconset`.
- **Android:** copie as pastas `android/mipmap-*` pra `res/`.
- **Windows:** o `app.ico` no executável (Rust: `winres`) e os PNGs no manifest MSIX.
- **Web:** os arquivos de `web/` na raiz, com o `head.html`.

## Regras do estilo (resumo)

- Uma luz só, de cima. Brilho branco, sombra preta em baixa opacidade.
- Uma textura no máximo, e nenhuma abaixo de 48 px.
- Contraste do glifo contra o meio da placa de pelo menos 3:1. Use `ink` quando o branco falhar.
- **Referências da época são só de técnica.** Nada de copiar ícone, nome, forma ou par de cores de marca
  existente (Apple, YouTube, Spotify e outras). Faça o teste de familiaridade: se parece conhecido e não é seu,
  é de outra pessoa.
- As regras da skill original contra filtros e degradês valem pro **glifo**. Na pele, os filtros e degradês são
  o próprio estilo, e o `glossy.py` gera tudo por receita.

## Honestidade

- Não dá pra garantir registro de marca; recomende uma busca profissional.
- Se não deu pra renderizar e olhar, diga isso.
- O kit gera PNG pra Android e Windows porque Vector Drawable e ICO não têm filtros. O `.icns` precisa de um Mac.

## Mapa de referências

| Leia | Quando |
|---|---|
| `references/estudo-arquetipos.md` | **Antes de começar:** autoavaliação, pesquisa, os 9 arquétipos e o processo |
| `references/glossy-style.md` | Sempre que mexer na pele: luz, camadas, valores, variantes e alertas |
| `references/principles.md`, `mark-types.md`, `discovery-brief.md` | Ideia e tipo de marca do glifo |
| `references/svg-construction.md`, `visual-techniques.md` | Construir e corrigir o glifo |
| `references/testing-checklist.md`, `critique.md` | Testar e criticar |
| `references/color.md` | Cor (junto com a seção 6 do `glossy-style.md`) |
| `references/presentation-delivery.md`, `identity-system.md` | Apresentar e montar família de apps |
