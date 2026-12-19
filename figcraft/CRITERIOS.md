# Quanto Maktub está: critérios de 0 a 100

Régua pra avaliar qualquer tela ou componente do kit do FigCraft. Ela sai das escolhas do [MAKTUB.md](../MAKTUB.md), da amostra (`amostra/index.html`), do site (`site/`) e do escolhedor (`opcoes/index.html`). Cada item vale um tanto de pontos; a nota é a soma. **100 é o mínimo pra dar a tela por pronta.**

Como avaliar: tira print da tela no tema escuro (Mocha) e no claro (Latte), de longe e de perto, e passa item por item. Um item só ganha a nota cheia se estiver certo nos dois temas.

Versão 2 (2026-12-19): entraram as regras novas da sessão Melhorias (anel de vidro, canto G2, ícone e texto juntos, selecionado em negrito, movimento, faixa no topo, plaquinha de gel e etiqueta G2). Os pesos antigos foram ajustados pra caber.

## 1. Material certo: 16 pontos

A regra da amostra: **vidro só no que flutua, sólido no conteúdo.**

| Onde | Material |
|---|---|
| Janela do app (computador), diálogo, barra lateral | vidro **grosso** (blur 8, superfície a 94%) |
| Menus, Prompt, popover, card que flutua | vidro **regular** (blur 4, 88%) |
| Barra superior, barra de abas, tooltip, toast | vidro **fino** (blur 2, 80%) |
| Área de conteúdo, listas, tabelas, cards de conteúdo, campos | **sólido** (superfície ou superfície 2, sem blur) |

- A barra lateral faz parte do vidro da janela: não tem fundo sólido próprio.
- A área de conteúdo do computador é um painel sólido, com os cards dentro.
- No celular, a lista e os cards de conteúdo são sólidos; as barras de cima e de baixo e o toast são vidro.
- Tira 4 pontos por peça no material errado.

## 2. Vidro Terminal fiel: 8 pontos

- Fundo na cor da superfície, na opacidade da espessura (80, 88 ou 94%), e desfoque de fundo de 2, 4 ou 8 px: 3.
- Borda de 1 px na cor principal a 50%: 2.
- Brilho de 28 px na cor principal a 14% (sombra colorida, sem deslocamento): 1.
- Linhas de CRT (branco a 4%, 1 px a cada 3 px) e sem reflexo brilhante: 2.

## 3. Fundo vivo: 8 pontos

- A lava é o componente "Lava lamp" em vetor, com as variáveis lava/1, lava/2 e lava/3. Nada de imagem PNG: 3.
- A lava aparece de verdade atrás do vidro (não é apagada por um véu forte): 3.
- Granulado leve por cima do fundo: 2.

## 4. Selecionado = preenchido e negrito: 10 pontos

- Todo item selecionado (barra lateral, barra de abas, item de lista, aba, botão ligado em grupo, página atual) usa o ícone **preenchido** do Phosphor **e** o texto em **negrito (700)**. Os dois ou nenhum: 6.
- O fundo do item fica na principal a 16–20%: 4.

## 5. Ícones: 5 pontos

- São do Phosphor (regular e preenchido), não desenhados à mão: 2.
- **O ícone tem sempre a cor do texto ao lado** (e o texto a do ícone). Se o ícone precisa de cor (sucesso, erro), o texto vai junto: 2.
- O tamanho acompanha o texto ao lado: 1.

## 6. Segue o tema: 12 pontos

- Toda cor está ligada a uma variável da Paleta, sem hex solto (menos branco e preto puros nas linhas de CRT e nos brilhos do gel): 6.
- A tela funciona nos 19 modos; conferido no Mocha e no Latte: 6.

## 7. Tipografia: 4 pontos

- Ubuntu Sans na interface e Ubuntu Sans Mono em dado, comando, número e barra de status: 1.
- Textos usam os estilos Maktub/: 3.

## 8. Cantos G2: 5 pontos

- 6 nos detalhes e nas etiquetas, 8 em botões, campos e cards; 12 em janelas, painéis e diálogos: 2.
- **Todo canto é contínuo (G2): corner smoothing de 60%** (token `radius.smoothing = 0.6`). Pílula e círculo ficam redondos: 2.
- Canto dentro de canto (raio de dentro = raio de fora − margem): 1.

## 9. Espaço e ordem: 4 pontos

- Espaços na grade de 4 (0, 2, 4, 8, 12, 16, 20, 24, 32...): 1.
- Nada sobreposto sem querer, nada cortado, nada saindo do quadro: 3.

## 10. Botão gel e plaquinha de gel: 4 pontos

- Primário na cor principal, com brilho branco por cima da metade de cima, reflexo de 1 px no topo e sombra curta embaixo: 2.
- Borda de 1 px na principal escurecida: 1.
- **Ícone de cartão é a plaquinha de gel**: quadrado de 40 px, canto G2 de 6, cheio na principal com o brilho do botão (branco a 30% até transparente em 55%, reflexo de 1 px a 35%, borda de dentro 20% mais escura, sombra 0 1 3 a 20%) e ícone de 22 px na cor de texto da principal. Nada de ícone solto em cima do título: 1.

## 11. Anel de vidro no hover e no foco: 5 pontos

- O controle **não se mexe** no hover (só o aperto encolhe pra 96%). Hover e foco mostram o mesmo anel: contorno de 2 px, a 2 px de distância, mais um brilho de 28 px a 30%: 3.
- **O anel tem a cor do controle**: principal na principal, perigo no vermelho (erro), secundário na cor do texto, controle com cor própria na cor dele: 2.
- Vale pra botões, checkbox, rádio, switch, slider, seleção, campos e cards clicáveis; linhas de navegação (lista, abas, barra lateral) só no foco do teclado. No kit: variante State=Hover/Focus em cada um.

## 12. Nota, alerta e etiqueta: 8 pontos

- **Faixa no topo**: nota e alerta são um cartão comum (superfície 2, borda de 1 px da linha) com uma linha de luz de 2 px no topo, que vai de transparente à cor (entre 20% e 80% da largura) e volta a transparente. No alerta, a cor do estado. **Sem barra na esquerda e sem fundo tingido**: 5.
- **Etiqueta G2**: 24 px de altura, canto G2 de 6, fundo na cor a 18%, bolinha ou ícone na frente, texto de 13 px peso 500. **Nunca pílula redonda**; chips também. Pílula só em switch e barra de progresso: 3.

## 13. Movimento: 3 pontos

- Grupo de botões, segmento e abas: o fundo (ou o traço) do escolhido desliza até o novo com a mola (cubic-bezier .34, 1.2, .64, 1; 420 ms). No protótipo, Smart Animate entre as variantes: 2.
- Troca de tela com a mola (o conteúdo sai subindo e o novo entra); troca de tema cruza as cores em 300 ms; painel que abre salta com a mola; a marca do checkbox nasce do centro: 1.

## 14. Alma de terminal: 4 pontos

- Barra de status estilo vim dentro da janela (modo em bloco na cor principal, contexto e estado em mono): 2.
- Detalhes de terminal onde cabe (atalho em `kbd`, Prompt, mono nos números): 2.

## 15. Legível: 4 pontos

- Texto e texto suave passam de 4,5:1 sobre o que estão; a principal passa de 3:1: 2.
- Texto solto direto sobre o fundo vivo tem sombra escura borrada atrás: 2.

---

## Histórico das notas

| Data | Régua | Tela | Nota | O que pesou |
|---|---|---|---|---|
| 2026-12-19 | v1 | Celular | 52 | lista em vidro, borda do vidro cinza, sem CRT, ícones à mão sem preenchido |
| 2026-12-19 | v1 | Computador | 46 | barra lateral sólida e conteúdo sem painel (invertido), sem janela em vidro, barra de status fora da janela |
| 2026-12-19 | v1 | Celular | 100 | lista e card sólidos; barras e toast em vidro fino Terminal (borda na principal, brilho, CRT); pasta e casa preenchidas no selecionado; ícones Phosphor; granulado; halo no título; estilos Maktub/ em todos os textos; card com canto 8 |
| 2026-12-19 | v1 | Computador | 100 | janela em vidro grosso com CRT; barra lateral sem fundo dentro dela; painel de conteúdo sólido com borda fina; cards em superfície 2; barra de status dentro da janela, com o modo em bloco; botão gel; Mocha e Latte conferidos |
| 2026-12-19 | v2 | Celular | 99 | cantos G2 em tudo; etiqueta G2; selecionado com ícone cheio e texto em negrito, os dois na cor do texto; anel nos controles; segmento com fundo que desliza (Smart Animate, mola de 420 ms). Falta: troca de tela com a mola (o kit só tem uma tela por formato) |
| 2026-12-19 | v2 | Computador | 98 | o mesmo, mais alerta com faixa no topo, campo em foco com anel e abas com traço que desliza. Faltam: troca de tela com a mola, e "Em dia"/"Atrasado" em 3,7:1 no Latte (as cores ok e aviso do Latte nos tokens não passam de 4,5:1 sobre a superfície) |
