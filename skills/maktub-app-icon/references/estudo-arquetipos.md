# Estudo: arquétipos do ícone glossy (v2)

## 1. Autoavaliação da v1

O que a v1 fazia: **um glifo de uma cor só, centralizado numa placa.** As 40 variações do teste de marcas eram a mesma
fórmula com outro material ou outra cor. Resultado: tudo parecia vindo do mesmo molde.

Falhas, olhando as referências que o dono mandou:

| Referência | O que ela tem | O que a v1 não fazia |
|---|---|---|
| Duas pessoas com faixa de luz (mensageiro) | **ilustração de várias peças**, cada uma com cor própria, que se sobrepõem, e uma **faixa luminosa** cruzando na frente | glifo de várias cores, profundidade entre peças, ornamento |
| Fruta num aro de metal (estúdio de música) | **selo**: aro metálico + disco + **objeto que vaza pra fora** do aro | objeto sem recorte, maior que a placa |
| Maçã cromada / de gel (Aqua) | **material translúcido**: corpo meio transparente, brilho forte em cima, luz que volta por baixo, borda fina | material de vidro ou gel |
| Fantasma na placa amarela (rede social) | **adesivo**: forma branca com **contorno grosso escuro**, quase sem brilho | contorno grosso, adesivo |
| Palavra vermelha (streaming) | **logotipo de texto** com letras em arco (banner), relevo e sombra | texto nenhum, nem curvatura |
| Palavra + caixa (vídeo antigo) | **duas palavras**, uma delas vazada numa caixa colorida | texto e caixa vazada |
| Girassol na placa | **cena** (céu, horizonte e objeto) dentro da placa | fundo de cena |
| Botões do player | **anel de controles** em volta de uma esfera | ornamentos no aro |

Outras falhas:
- Os glifos que eu desenhava eram de **traço de ícone de interface** (estilo Phosphor). A era glossy é **ilustração**:
  formas cheias, gordas, com volume.
- As variações eram de pele, não de **conceito**. Cinco versões do mesmo glifo não são cinco logos.
- Faltava processo: escolher o **arquétipo** antes da cor.

## 2. O que a pesquisa disse

- **Vista/Aero:** os ícones são objetos 3D sólidos em perspectiva ou objetos planos de frente. A 16 px e menos, sempre
  de frente. **Uma luz só**, do alto à esquerda, com sombras do mesmo tamanho e densidade em todos. O estilo fica
  "entre a ilustração e a foto": mais realista que ilustrativo, sem chegar a ser foto.
  ([MS Learn](https://learn.microsoft.com/en-us/previous-versions/ms997621(v=msdn.10)),
  [OSNews](https://osnews.com/story/18841/pt-ii-the-icon/3))
- **Aqua:** o "lambível" das bolhas de gel, translúcidas, com brilho em cima e luz que volta por baixo
  ([Wikipedia](https://en.wikipedia.org/wiki/Aqua_(user_interface))).
- **Frutiger Aero:** brilho, vidro e transparência, natureza (água, bolhas, céu, grama), aurora e bokeh, fontes
  humanistas e cores vivas ([CARI](https://cari.institute/aesthetics/frutiger-aero),
  [Adobe](https://www.adobe.com/uk/express/learn/blog/what-is-frutiger-aero)).
- **Web 2.0:** reflexo no chão ("wet floor"), degradê, selos estrelados ("Beta"), letras com brilho e laranja, cinza e
  verde-limão como cores típicas
  ([Hongkiat](https://www.hongkiat.com/blog/revealing-methods-of-drawing-web-20-logos/),
  [SitePoint](https://www.sitepoint.com/web-2-0-effects-photoshop-2/),
  [DesignCrowd](https://blog.designcrowd.com/article/8/how-to-make-a-web-20-logo)).
- **iOS 6:** degradê + sombra + brilho interno + uma camada separada de gloss no alto
  ([groovyPost](https://www.groovypost.com/howto/make-your-own-ios-6-style-icons/)). Texturas (madeira, linho,
  couro) entram como sobreposição de padrão.
- **SVG:** `feSpecularLighting` usa o alfa como mapa de relevo, e com expoente alto dá brilho de metal. O bisel
  clássico é desfocar o alfa, deslocar, iluminar e recortar de volta na forma
  ([MDN](https://developer.mozilla.org/en-US/docs/Web/SVG/Tutorial/Filter_effects)).

## 3. Os arquétipos (escolha um antes de tudo)

| # | Arquétipo | Quando usar | Peças |
|---|---|---|---|
| A | **Placa + símbolo** | app comum, utilitário | placa, símbolo branco ou adesivo, gloss em arco |
| B | **Adesivo** | social, divertido, jovem | placa chapada e viva, símbolo branco com **contorno grosso**, gloss bem leve |
| C | **Gel / vidro** | sistema, marca "premium" Aqua | **objeto translúcido** sem placa, ou placa de vidro |
| D | **Ilustração em camadas** | comunicação, pessoas, criatividade | 2 a 4 peças com **cores e materiais próprios**, sobrepostas, com sombra entre elas |
| E | **Selo** | mídia, áudio, ferramenta criativa | aro de metal + disco + **objeto que vaza** pra fora do aro |
| F | **Logotipo de texto** | streaming, mídia, marca de nome forte | palavra em fonte grossa, **arco/banner**, relevo, numa placa ou sozinha |
| G | **Selo estrelado (Web 2.0)** | lançamento, promo, "novo" | placa com bordas em estrela (`--shape seal`), raios, símbolo branco |
| H | **Orbe** | botão, player, ação | esfera de vidro, aro opcional |
| I | **Cena** | foto, clima, natureza | céu + horizonte dentro da placa, objeto em cima |

Ornamentos (no máximo um por ícone): **faixa de luz** (swoosh), **brilhos** (estrelinhas), **reflexo no chão**,
**raios** e **linhas de CRT**.

Materiais por peça: `flat`, `white`, `gloss` (bala), `jelly` (gel translúcido), `chrome`, `sticker` (contorno grosso)
e `emboss`.

## 4. Processo novo

1. **Conceito antes de pele.** Para cada app, 3 conceitos de **arquétipos diferentes** (por exemplo D, F e B), e não
   5 peles do mesmo glifo.
2. **Glifo de ilustração:** formas cheias e gordas, peças separadas por camada (`data-color` e `data-material`),
   com sobreposição pra dar profundidade. Nada de traço fino.
3. **Uma luz**, de cima: brilho branco, sombra preta suave e a mesma em todas as peças.
4. **Folha de receitas** com os 3 conceitos, conferindo a 16, 32 e 64 px.
5. Só então o kit.

## 5. Plano do motor v2

1. **Glifo em camadas:** no SVG do glifo, cada filho do topo com `data-color` (hex ou nome de acento) e
   `data-material` vira uma peça pintada separadamente, na ordem do arquivo, com sombra de contato sobre a de trás.
2. **Materiais novos:** `jelly` (corpo translúcido, cáustica embaixo, brilho forte em cima, borda fina) e `sticker`
   (contorno grosso escuro, recheio chapado).
3. **Estilo `badge`:** aro de metal + disco + objeto maior que vaza sem recorte.
4. **Placa `scene`:** céu em degradê e um chão curvo.
5. **Ornamentos:** `swoosh`, `sparkle` e `reflection`.
6. **`wordmark.py`:** texto → caminhos com a Ubuntu Sans (OFL), com curvatura em banner, espaçamento e caixa vazada
   (arquétipo G), saindo como glifo em camadas.
7. **`--glyph-scale`**, pra logotipos largos.
8. Folha de demonstração com um exemplo de cada arquétipo, com temas originais, e uma avaliação honesta de novo.

## 6. Segunda avaliação (depois do retorno do dono)

O que o dono apontou e o que era de verdade:

| Retorno | Causa real | Correção |
|---|---|---|
| Orelha do gato e ponta da folha cortadas | o contorno usava `feMorphology` (dilatação **quadrada**), que corta toda ponta aguda; os olhos do gato viraram losangos | contorno e encolhimento por desfoque + limiar, que são **redondos** |
| "Ilustração péssima", girassol artificial | contorno escuro em toda peça, degradê só vertical e brilho em elipse que não segue a forma, com cara de clip-art; pétalas em elipse e o corte da folha sem sentido | modelo de luz novo: **sombreado radial** (luz do alto à esquerda), **brilho que acompanha o contorno** da própria peça, sem contorno preto, material `satin` pra coisas orgânicas; pétalas pontudas em duas voltas, miolo com sementes em espiral, folha em **duas metades de tons diferentes** (a nervura nasce da emenda); cena com nuvens e dois morros |
| G quase sem cor e clone do YouTube | palavra vazada numa caixa **é** o logo de 2005 desse site; nenhuma cor salva | G trocado pelo **selo estrelado** da Web 2.0 |
| A horrível | placa com brilho forte demais (55 %), glifo chapado com sombra e símbolos feios | brilho em 42 %, glifo branco com bisel interno; ainda é o arquétipo mais simples e depende de um símbolo bem desenhado |

Lições:
- **Testar a silhueta chapada e grande antes da pele.** Os cortes estavam visíveis no PNG da v2 e eu não dei zoom.
- **Nada de contorno escuro** fora do adesivo. Volume vem de luz e sombra, não de traço.
- **Não criar arquétipo que é a cara de uma marca.**

## 7. Terceira avaliação: a cena

A cena era a pior: um desenho de flor pequena num cartão de paisagem infantil (morros em elipse, nuvens, céu chapado). Nas referências, a cena é uma **foto em close**.

O que mudou:
- **Close e corte:** o assunto ocupa a placa e é cortado pela borda (`--glyph-scale 1.35 --glyph-dy 0.22`).
- **Profundidade de campo:** o fundo é um campo desfocado, não morros com contorno. Tem bokeh e luz de sol no canto, e uma vinheta por cima.
- **Sem sombra projetada** na cena, porque o céu está longe.
- **Material `petal`:** o sombreado sai do centro da flor (escuro na base, claro na ponta). A pétala de trás usa um tom âmbar mais fundo que a da frente.
- **Miolo:** 140 sementes em espiral de Fibonacci, que crescem para a borda.
- O bisel e o brilho **não se aplicam a peças finas** (caule), porque o desfoque, calibrado para o glifo inteiro, lavava a cor delas.
