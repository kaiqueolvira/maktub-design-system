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
| `glossy.py` | **Novo.** Glifo plano → ícone glossy em SVG de 1024 (e PNG). Estilos `tile`, `orb` e `object`; tratamentos de glifo; acentos do Catppuccin; texturas; variantes bleed, escura, tingida e pequena. |
| `recipe_sheet.py` | **Novo.** Uma imagem comparando receitas (ícone grande + 64/32/16 px reais). É o que se mostra no checkpoint. |
| `app_icon_kit.py` | **Novo.** Uma receita → kit completo: `ios/AppIcon.appiconset`, `macos/AppIcon.iconset`, `android/` adaptativo + mipmaps, `windows/app.ico` + logos MSIX, `web/` favicon, manifest e maskable, mais o `preview.png`. |
| `svg_audit.py` | Audita o **glifo** (não o ícone glossy, que usa filtros de propósito). |
| `preview_sheet.py`, `concept_sheet.py` | Testes e folha de conceitos do glifo, da skill original. |
| `render_png.py`, `export_variants.py`, `presentation_board.py` | Da skill original. |

A biblioteca de 1.400 logos **não** vem no fork, porque são marcas registradas de terceiros. Se a skill `logo-design`
estiver instalada em `~/.claude/skills/logo-design`, o `svglib` usa a biblioteca de lá (ou a que estiver em
`MAKTUB_LOGO_LIBRARY`). Pra pesquisar a categoria, use a skill original.

Glifos de exemplo (originais) ficam em `assets/glyphs/`, e uma folha de receitas em `assets/demo/receitas.png`.

## Fluxo

### 1. Briefing (rápido)
Nome do app, o que ele faz, 3 a 5 adjetivos e onde ele roda. Pergunte no máximo 5 coisas de uma vez, ou assuma e
diga o que assumiu. Escolha a **cor principal** entre os 14 tons do Catppuccin (seção 9.5 do `MAKTUB.md`), e
cuide pra que apps irmãos não fiquem com a mesma cor e o mesmo estilo.

### 2. Glifo (o processo da skill original)
- De 6 a 10 ideias de uma frase. Fique com as 3 melhores e mais diferentes entre si
  (`references/discovery-brief.md`, `references/mark-types.md`).
- Desenhe em SVG preto, `viewBox="0 0 256 256"`, com poucas âncoras, ângulos limpos, pontas arredondadas e
  `fill-rule="evenodd"` nos furos (`references/svg-construction.md`). Silhuetas cheias e gordas funcionam melhor
  no glossy do que linhas finas, porque o bisel e o brilho precisam de área.
- Teste o glifo plano: `svg_audit.py` e `preview_sheet.py`. Ele tem que ser lido a 16 px e ser distinto.

### 3. Pele (`glossy.py`)
Escolha a receita pelo caráter do app (detalhes em `references/glossy-style.md`):

| Caráter | Receita base |
|---|---|
| app comum, utilitário, social | `tile` + glifo `white` + `gloss arc` |
| mídia, player, botão de ação | `orb` + `--bezel metal` |
| marca-objeto, mascote, criativo | `object` + glifo `gloss` ou `chrome` |
| ferramenta "pro", sistema | `tile --accent graphite --glyph chrome` |
| fundo claro (yellow, rosewater) | `tile` + glifo `ink` |
| o toque Maktub | `--texture lines` (linhas de CRT) |

```bash
python scripts/glossy.py glifo.svg -o icone.svg --accent sky --png 512
python scripts/glossy.py glifo.svg -o icone.svg --style orb --bezel metal --accent blue --png 512
```
**Olhe o PNG.** Desenhar em SVG é desenhar no escuro.

### 4. Checkpoint: mostre e pare
Monte a folha com 3 glifos × 1 ou 2 receitas cada:
```bash
python scripts/recipe_sheet.py -o receitas.png "a.svg | accent=sky" "a.svg | style=orb, bezel=metal, accent=blue" "b.svg | style=object, accent=green" --labels "A · tile" "A · orb" "B · objeto"
```
Mostre a imagem, uma linha por opção e a sua recomendação. Depois ofereça o kit e **espere a resposta**.

### 5. Kit (só depois do sim)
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
| `references/glossy-style.md` | Sempre que mexer na pele: luz, camadas, valores, variantes e alertas |
| `references/principles.md`, `mark-types.md`, `discovery-brief.md` | Ideia e tipo de marca do glifo |
| `references/svg-construction.md`, `visual-techniques.md` | Construir e corrigir o glifo |
| `references/testing-checklist.md`, `critique.md` | Testar e criticar |
| `references/color.md` | Cor (junto com a seção 6 do `glossy-style.md`) |
| `references/presentation-delivery.md`, `identity-system.md` | Apresentar e montar família de apps |
