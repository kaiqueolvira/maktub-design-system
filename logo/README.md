# Logo do Maktub

**A gota de lava.** São duas gotas de metaball se encontrando, como a lava lamp que fica atrás da interface: é o "vivo no fundo" virando marca. A forma é cheia, macia e sem detalhe, pra continuar legível em 16 px e em uma cor só.

Visão geral de tudo: [folha-kit.png](folha-kit.png). Os 20 conceitos da primeira rodada estão em [conceitos/](conceitos/) (escolhido: 07).

## Arquivos

| Pasta | O que tem |
|---|---|
| `simbolo/` | Só a gota. `-escuro` (Sky do Mocha), `-claro` e `-sky` (Sky do Latte), `-preto`, `-branco` e `-pequeno` (corte pra 16–32 px, ocupando mais o quadro) |
| `wordmark/` | "maktub" sozinho, nas mesmas cores |
| `horizontal/` | Gota + maktub lado a lado (a versão principal) |
| `empilhado/` | Gota em cima, maktub embaixo |
| `favicon/` | `favicon.svg` (troca sozinho entre Sky do Latte e Sky do Mocha pelo tema do navegador) e `favicon.ico` (16, 32 e 48) |
| `icone-app/` | Ícone de 1024 no modelo da seção 9 do MAKTUB.md: fundo, placa de vidro Terminal e a gota em degradê de lava. `-escuro` (Mocha), `-claro` (Latte), `-maskable` (Android/PWA, sem placa) e `-tingido` (iOS 18, só a gota branca) |
| `png/` | Favicons 16/32/48, apple-touch-icon 180, ícone 192/512/1024, maskable 512 e o horizontal em 1200 |

Nomes das cores: **escuro** é pra usar sobre fundo escuro e **claro** sobre fundo claro.

## Cores

| Uso | Mocha (escuro) | Latte (claro) |
|---|---|---|
| Gota (Sky) | `#89DCEB` | `#006EAB` |
| Texto "maktub" (`ink`) | `#CDD6F4` | `#4C4F69` |
| Degradê de lava no ícone | Teal `#94E2D5` → Sapphire `#74C7EC` | `#00757C` → `#006EAB` |
| Fundo | `#11111B` | `#EFF1F5` |

Uma cor só: a gota e o texto em `#006EAB`, em preto ou em branco. A gota nunca leva sombra, brilho ou contorno. O degradê fica só no ícone de app.

## Regras de uso

- **Área livre:** em volta da logo, deixe pelo menos a largura da gota pequena (≈ 1/3 da altura do símbolo).
- **Tamanho mínimo:** horizontal com 24 px de altura; símbolo sozinho com 16 px (use o `-pequeno` até 32 px).
- **Proporção:** o "maktub" tem a altura de x a 45% da altura do símbolo, centrada nele. Não redimensione as partes separadamente.
- **Não faça:** girar ou espelhar a gota, trocar a cor da gota pela do texto em fundo colorido, esticar, contornar ou pôr a logo direto sobre a lava sem o vidro.

## O wordmark

Há duas opções, lado a lado em [comparar-wordmark.png](comparar-wordmark.png):

- **A · desenhado à mão** (é o que está no kit): traço redondo (22 de 256), "a" de um andar só e pontas arredondadas, combinando com a gota e com os ícones do Phosphor. O SVG é feito de traço (`stroke`). Pra recorte em vinil ou bordado, expanda o traço em curvas no editor.
- **B · Ubuntu Sans 500**, em curvas, em `alternativa-ubuntu/`, gerada por `ubuntu_wordmark.py` a partir do arquivo da fonte (a licença Ubuntu Font Licence permite uso em logo). Fica mais fiel à tipografia do sistema.

## Como gerar de novo

```
python logo/gerar_kit.py      # todos os SVG
python logo/folha_kit.py      # folha-kit.html
```

Os PNG e o `.ico` saem com o `render_png.py` da skill logo-design, que usa o Chrome.

Testes feitos: escada de tamanhos de 16 a 256 px, teste de pixel em 16/32/48, preto, branco, fundos claro, escuro, foto e padrão, borrado e espelhado. A gota foi mantida como duas gotas também em 16 px. Não foi feita busca de marca registrada.
