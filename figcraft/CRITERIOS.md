# Quanto Maktub está: critérios de 0 a 100

Régua pra avaliar qualquer tela ou componente do kit do FigCraft. Ela sai das escolhas do [MAKTUB.md](../MAKTUB.md) e da amostra (`amostra/index.html`). Cada item vale um tanto de pontos; a nota é a soma. **100 é o mínimo pra dar a tela por pronta.**

Como avaliar: tira print da tela no tema escuro (Mocha) e no claro (Latte), de longe e de perto, e passa item por item. Um item só ganha a nota cheia se estiver certo nos dois temas.

## 1. Material certo: 20 pontos

A regra da amostra: **vidro só no que flutua, sólido no conteúdo.**

| Onde | Material |
|---|---|
| Janela do app (computador), diálogo, barra lateral | vidro **grosso** (blur 8, superfície a 94%) |
| Menus, Prompt, popover, card que flutua | vidro **regular** (blur 4, 88%) |
| Barra superior, barra de abas, tooltip, toast | vidro **fino** (blur 2, 80%) |
| Área de conteúdo, listas, tabelas, cards de conteúdo, campos | **sólido** (superfície ou superfície 2, sem blur) |

- A barra lateral faz parte do vidro da janela: não tem fundo sólido próprio.
- A área de conteúdo do computador é um painel sólido com canto de 12 (como o `.main` da amostra), com os cards dentro.
- No celular, a lista e os cards de conteúdo são sólidos; as barras de cima e de baixo e o toast são vidro.
- Tira 4 pontos por peça no material errado.

## 2. Vidro Terminal fiel: 10 pontos

- Fundo na cor da superfície, na opacidade da espessura (80, 88 ou 94%): 2.
- Desfoque de fundo de 2, 4 ou 8 px: 2.
- Borda de 1 px na cor principal a 50%: 2.
- Brilho de 28 px na cor principal a 14% (sombra colorida, sem deslocamento): 2.
- Linhas de CRT (branco a 4%, 1 px a cada 3 px) e sem reflexo brilhante: 2.

## 3. Fundo vivo: 10 pontos

- A lava é o componente "Lava lamp" em vetor, com as variáveis lava/1, lava/2 e lava/3. Nada de imagem PNG: 4.
- A lava aparece de verdade atrás do vidro (não é apagada por um véu forte): 3.
- Granulado leve por cima do fundo: 3.

## 4. Selecionado = preenchido: 10 pontos

- Todo item selecionado (barra lateral, barra de abas, item de lista, aba) usa o ícone **preenchido** do Phosphor: 6.
- O ícone selecionado fica na cor principal, e o fundo do item na principal a 16–20%: 4.

## 5. Ícones: 5 pontos

- São do Phosphor (regular e preenchido), não desenhados à mão: 3.
- O tamanho acompanha o texto ao lado (pela equação: texto de 12 a 52 px pede o regular): 2.

## 6. Segue o tema: 15 pontos

- Toda cor está ligada a uma variável da Paleta, sem hex solto (menos branco e preto puros nas linhas de CRT e no brilho do gel): 8.
- A tela funciona nos 19 modos; conferido no Mocha e no Latte: 7.

## 7. Tipografia: 5 pontos

- Ubuntu Sans na interface e Ubuntu Sans Mono em dado, comando, número e barra de status: 2.
- Textos usam os estilos Maktub/ (Display, Títulos, Corpo, Legenda, Mono): 3.

## 8. Cantos: 5 pontos

- 6 nos detalhes, 8 em botões, campos e cards; 12 em janelas, painéis e diálogos: 3.
- Canto dentro de canto (raio de dentro = raio de fora − margem) e pílula só em etiqueta, switch e avatar: 2.

## 9. Espaço e ordem: 5 pontos

- Espaços na grade de 4 (0, 2, 4, 8, 12, 16, 20, 24, 32...): 2.
- Nada sobreposto sem querer, nada cortado, nada saindo do quadro: 3.

## 10. Botão gel leve: 5 pontos

- Primário na cor principal, com brilho branco de 15% pra 3% na metade de cima: 2.
- Sombra de dentro clara em cima e sombra curta embaixo: 2.
- Borda de 1 px na principal escurecida: 1.

## 11. Alma de terminal: 5 pontos

- Barra de status estilo vim dentro da janela (modo em bloco na cor principal, contexto e estado em mono): 3.
- Detalhes de terminal onde cabe (atalho em `kbd`, Prompt, mono nos números): 2.

## 12. Legível: 5 pontos

- Texto e texto suave passam de 4,5:1 sobre o que estão; a principal passa de 3:1: 3.
- Texto solto direto sobre o fundo vivo tem sombra escura borrada atrás: 2.

---

## Histórico das notas

| Data | Tela | Nota | O que pesou |
|---|---|---|---|
| 2026-12-19 | Celular | 52 | lista em vidro, borda do vidro cinza, sem CRT, ícones à mão sem preenchido |
| 2026-12-19 | Computador | 46 | barra lateral sólida e conteúdo sem painel (invertido), sem janela em vidro, barra de status fora da janela |
| 2026-12-19 | Celular | 100 | lista e card sólidos; barras e toast em vidro fino Terminal (borda na principal, brilho, CRT); pasta e casa preenchidas no selecionado; ícones Phosphor; granulado; halo no título; estilos Maktub/ em todos os textos; card com canto 8 |
| 2026-12-19 | Computador | 100 | janela em vidro grosso com CRT; barra lateral sem fundo dentro dela; painel de conteúdo sólido com borda fina; cards em superfície 2; barra de status dentro da janela, com o modo em bloco; botão gel; Mocha e Latte conferidos |
