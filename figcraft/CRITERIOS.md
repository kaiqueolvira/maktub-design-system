# Quanto Maktub está: critérios de 0 a 100

Régua pra avaliar qualquer tela ou componente do kit do FigCraft. Ela sai do site (`site/`, páginas `/componentes/<nome>/`), das escolhas do [MAKTUB.md](../MAKTUB.md), da amostra (`amostra/index.html`) e do escolhedor (`opcoes/index.html`). **Quando o site e o MAKTUB.md discordam, vale o site**: ele é o que foi construído e conferido. Cada item vale um tanto de pontos; a nota é a soma. **100 é o mínimo pra dar a tela por pronta.**

Como avaliar: tira print da tela no tema escuro (Mocha) e no claro (Latte), de longe e de perto, e passa item por item. Um item só ganha a nota cheia se estiver certo nos dois temas.

Versão 2 (2026-12-19, revista no mesmo dia com G2 em tudo, OKLCH e slider em blocos): entraram as regras novas da sessão Melhorias (anel de vidro, canto G2, ícone e texto juntos, selecionado em negrito, movimento, caixa Terminal, ícone na linha do título e etiqueta Mono; as três últimas substituíram, no mesmo dia, a faixa no topo, a plaquinha de gel e a etiqueta G2). Os pesos antigos foram ajustados pra caber.

Versão 3 (2026-12-19, tarde): entrou a seção 16, **Igual ao site**, com a medida de cada componente tirada da página dele no site; entraram a regra do canto de dentro com os números do site e o avatar sempre redondo. Pra caber, material, vidro, fundo vivo, selecionado, ícones, tema, caixa Terminal e movimento perderam um ou dois pontos.

### Como esta régua se mantém

- Toda regra nova (da sessão Melhorias, do usuário ou de uma mudança no site) entra aqui **no mesmo dia**, no item certo, com o número exato e um exemplo. Se não cabe em nenhum item, vira item novo.
- Mudou peso, sobe a versão e diz no parágrafo da versão o que entrou e o que perdeu ponto. A soma tem que dar 100.
- Toda rodada de correção no kit ganha uma linha no histórico, com o que pesou e o que ficou faltando.
- Medida nova tirada do site vai pra tabela da seção 16.

## 1. Material certo: 12 pontos

A regra da amostra: **vidro só no que flutua, sólido no conteúdo.**

| Onde | Material |
|---|---|
| Janela do app (computador), diálogo, barra lateral | vidro **grosso** (blur 8, superfície a 94%) |
| Menus, Prompt, popover, card que flutua | vidro **regular** (blur 4, 88%) |
| Barra superior, barra de abas, tooltip, toast | vidro **fino** (blur 2, 80%) |
| Área de conteúdo, listas, tabelas, cards de conteúdo, campos | **sólido** (superfície ou superfície 2, sem blur) |

- A barra lateral faz parte do vidro da janela: não tem fundo sólido próprio.
- **Barra de rolagem fina de vidro** (em pé e deitada) em tudo que rola: 6 px, puxador em pílula na cor do texto a 28% (50% com o mouse em cima), trilho invisível. No kit: componente "Barra de rolagem" e uma no painel de conteúdo do celular e do computador.
- **Diagrama**: área sólida em superfície 2 com grade de pontinhos de 16 px (texto a 10%), canto 8 e linha fina; minimapa em vidro fino no canto de baixo à direita (12 px da borda, padding 6), com o mapinha de 128×72 (canto 6, fundo escuro a 45%), o desenho em cinza, a área visível com contorno de 1,5 px e fundo na principal a 14%, e embaixo "menos", porcentagem em Mono 13 e "mais" (botões de 28 px com anel). No kit: componente "Diagrama", Zoom=100% e Zoom=156%.
- A área de conteúdo do computador é um painel sólido, com os cards dentro.
- **O celular segue o mesmo desenho do computador**: uma janela de vidro grosso (com CRT, borda na principal e brilho) por cima do fundo vivo, com a barra de cima e a barra de abas dentro dela, sem vidro próprio; dentro, um painel de conteúdo sólido (canto 6) com título, resumo, busca, segmento, lista, alerta e cards; e a barra de status estilo vim logo acima da barra de abas. Só o toast flutua em vidro por cima. Nada de peças soltas direto sobre a lava.
- Tira 4 pontos por peça no material errado.

## 2. Vidro Terminal fiel: 7 pontos

- Fundo na cor da superfície, na opacidade da espessura (80, 88 ou 94%), e desfoque de fundo de 2, 4 ou 8 px: 3.
- Borda de 1 px na cor principal a 50%: 2.
- Brilho de 28 px na cor principal a 14% (sombra colorida, sem deslocamento): 1.
- Linhas de CRT (branco a 4%, 1 px a cada 3 px) e sem reflexo brilhante: 1.

## 3. Fundo vivo: 6 pontos

- A lava é o componente "Lava lamp" em vetor, com as variáveis lava/1, lava/2 e lava/3. Nada de imagem PNG: 2.
- A lava aparece de verdade atrás do vidro (não é apagada por um véu forte): 2.
- Granulado leve por cima do fundo: 2.

## 4. Selecionado = preenchido e negrito: 8 pontos

- Todo item selecionado (barra lateral, barra de abas, item de lista, aba, botão ligado em grupo, página atual) usa o ícone **preenchido** do Phosphor **e** o texto em **negrito (700)**. Os dois ou nenhum: 5.
- O fundo do item fica na principal a 16–20%: 3.

## 5. Ícones: 4 pontos

- São do Phosphor (regular e preenchido), não desenhados à mão, no peso que o site usa (fino, regular, negrito ou cheio): 1.
- **O ícone tem sempre a cor do texto ao lado** (e o texto a do ícone). Se o ícone precisa de cor (sucesso, erro), o texto vai junto: 2.
- O tamanho acompanha o texto ao lado: 1.

## 6. Segue o tema: 10 pontos

- Toda cor está ligada a uma variável da Paleta, sem hex solto (menos branco e preto puros nas linhas de CRT e nos brilhos do gel; transparência na pintura por cima da variável pode): 5.
- A tela funciona nos 19 modos; conferido no Mocha e no Latte: 4.
- **Todo degradê e toda mistura de cor em OKLCH, nunca em sRGB** (em sRGB o meio fica cinza). As variáveis de mistura (gel/borda, fundo vivo/degradê, etiqueta/texto *, caixa/fundo) guardam o valor já calculado em OKLCH em cada um dos 19 modos; onde um degradê vai de uma cor a outra, ganha 3 a 5 paradas intermediárias calculadas em OKLCH. Degradê de uma cor só, que só muda a transparência, já sai igual: 1.

## 7. Tipografia: 4 pontos

- Ubuntu Sans na interface e Ubuntu Sans Mono em dado, comando, número e barra de status: 1.
- Textos usam os estilos Maktub/: 3.

## 8. Cantos G2: 5 pontos

- 4 nas etiquetas, chips, notas e alertas; 6 nos detalhes; 8 em botões, campos e cards; 12 em janelas, painéis e diálogos. No site o raio desenhado em G2 é o token × 1,6 (8 vira 12,8; 12 vira 19,2): 1.
- **Tudo que tem raio é contínuo (G2): corner smoothing de 60%** (token `radius.smoothing = 0.6`), **pílulas também** (trilho do switch, progresso, slider, chips, botões e barras em pílula viram cápsula contínua, como no iOS). **Sem exceção**: o círculo também vira squircle (avatar, bolinhas, rádio, bolinha do switch, botões de ícone redondos e pontinhos de status), como o ícone de app. No kit, os círculos são retângulos, não elipses. **Atenção: raio cheio (999) com smoothing não vira G2**: o raio trava na metade da altura e o smoothing some, e fica pílula ou círculo comum. Pílula e círculo G2 no kit = **raio de meia altura ÷ 1,6 com smoothing de 60%** (switch de 28 → 8,75; bolinha de 22 → 6,88; avatar de 40 → 12,5; avatar de 32 → 10). É a mesma conta do site (raio × 1,6 e `superellipse(1.78)`, que no navegador fica até um pouco mais quadrado). Instância com tamanho diferente do principal ganha o raio do próprio tamanho. Nenhum canto com raio pode ficar com smoothing 0: 2.
- **Canto de dentro = canto de fora − vão.** Quando uma peça fica dentro de outra (botão no trilho do grupo, item na barra de abas, logo na barra de cima, mapinha no painel do diagrama, amostra dentro do card), o raio dela é o raio de fora menos o espaço entre as duas bordas, pra as curvas ficarem paralelas. A conta usa os dois em G2, com o raio já × 1,6. Exemplos do site: trilho do grupo 12,8 com vão de 3 → botão 9,8; barra de abas 19,2 com vão de 6 → item 13,2; barra de cima 19,2 com vão de 11 → logo 8,2. **Nunca um token pequeno fixo dentro de um grande**. No kit o raio desenhado já é o do Figma (o smoothing faz o papel do × 1,6), então a conta vira **raio de dentro = raio de fora − vão ÷ 1,6**, e cada caso tem sua variável em Medidas: canto/dentro/trilho 6,1 (segmentado: 8 − 3/1,6), canto/dentro/barra 8,25 (item da barra de abas e da barra lateral, painel de conteúdo na janela: 12 − 6/1,6), canto/dentro/menu 4,9 (opção do menu da seleção), canto/dentro/mapinha 3,6, canto/dentro/área visível 4,75 e canto/dentro/janela do celular 39 (44 − 8/1,6). Vão maior que 8 não conta como peça encaixada: 2.
- **Avatar é sempre o squircle redondinho** (círculo com G2), pra pessoa e pra time. Não existe avatar quadrado: o "FT" de time é igual aos outros. Conta junto com o item de cima.

## 9. Espaço e ordem: 4 pontos

- Espaços na grade de 4 (0, 2, 4, 8, 12, 16, 20, 24, 32...): 1.
- Nada sobreposto sem querer, nada cortado, nada saindo do quadro: 3.

## 10. Botão gel e ícone do cartão: 4 pontos

- Primário na cor principal, com brilho branco por cima da metade de cima, reflexo de 1 px no topo e sombra curta embaixo: 2.
- Borda de 1 px na principal escurecida: 1.
- **Ícone de cartão fica na linha do título**: sem caixa nenhuma, à esquerda do título, com 22 px e a mesma cor do título; o resto do cartão vem embaixo. Nada de ícone solto em cima do título nem plaquinha: 1.

## 11. Anel de vidro no hover e no foco: 5 pontos

- O controle **não se mexe** no hover (só o aperto encolhe pra 96%). Hover e foco mostram o mesmo anel: contorno de 2 px, a 2 px de distância, mais um brilho de 28 px a 30%: 3.
- **O anel tem a cor do controle**: principal na principal, perigo no vermelho (erro), secundário na cor do texto, controle com cor própria na cor dele: 2.
- Vale pra botões, checkbox, rádio, switch, slider, seleção, campos, **área de texto** (igual ao campo: anel principal no hover e no foco, anel vermelho no erro) e cards clicáveis; linhas de navegação (lista, abas, barra lateral) só no foco do teclado. No kit: variante State=Hover/Focus em cada um.

## 12. Nota, alerta e etiqueta: 7 pontos

- **Caixa Terminal**: nota e alerta têm borda **tracejada** de 1 px (na nota, a principal a 55%; no alerta, a cor do estado a 60%), fundo quase sem cor (texto a 4% sobre a superfície 2) e canto G2 de 4. A nota é em Mono e começa com "›" na principal; o alerta mantém o ícone do estado e tem o título em Mono. **Sem faixa no topo, sem barra na esquerda e sem fundo tingido**: 4.
- **Etiqueta Mono** (e chips): maiúsculas em Mono 11 px, peso 600, espaçamento de 0,06 em, 22 px de altura, canto G2 de 4, fundo na cor do estado a 12% (variáveis etiqueta/fundo *), texto e ícone na cor do estado misturada 72% com a cor do texto. **Nunca pílula redonda**. Pílula só em switch e barra de progresso: 3.

## 13. Movimento: 2 pontos

- Grupo de botões, segmento e abas: o fundo (ou o traço) do escolhido desliza até o novo com a mola (cubic-bezier .34, 1.2, .64, 1; 420 ms). No protótipo, Smart Animate entre as variantes: 1.
- Troca de tela com a mola (o conteúdo sai subindo e o novo entra); troca de tema cruza as cores em 300 ms; painel que abre salta com a mola; a marca do checkbox nasce do centro: 1.

## 14. Alma de terminal: 4 pontos

- Barra de status estilo vim dentro da janela (modo em bloco na cor principal, contexto e estado em mono): 2.
- **Slider em blocos grossos**: trilho de 36 px feito de blocos de terminal (10 px de bloco, 3 px de vão), cheio na principal até o valor e o resto na cor do texto a 12% (variável slider/vazio), canto G2 de 6; puxador em barra fina de 3 × 44 px na cor do texto com brilho de 12 px na principal a 70% (slider/brilho), área de toque de 44 px; em cima, fora dos blocos, "› Nome" e o valor na principal, os dois em Mono 14.
- Detalhes de terminal onde cabe (atalho em `kbd`, Prompt, mono nos números). **O cursor é uma barra fina, nunca um bloco**: 2 px de largura, cerca de 1,15 vez o tamanho da letra, canto de 1 px, na cor principal, 1 px depois do último caractere ("$ |"). Vale pro Terminal, pro Prompt e pra qualquer linha de comando: 2.

## 15. Legível: 4 pontos

- Texto e texto suave passam de 4,5:1 sobre o que estão; a principal passa de 3:1: 2.
- Texto solto direto sobre o fundo vivo usa o **degradê do lado**: texto branco à esquerda, com sombra mínima (0 1 2 a 25%), e por baixo dele uma camada de gradiente de 90° na cor `color-mix(fundo 22%, #06060B)` (84% em 0, 62% em 38%, 20% em 62%, transparente em 80%; no celular cobre a largura toda, de 78% pra 45%), que some suavemente pra baixo. **Nada de mancha escura borrada atrás do texto**: 2.

## 16. Igual ao site: 14 pontos

Cada componente do kit tem que ser o componente da página dele no site (`http://localhost:4321/componentes/<nome>/`), medido com o navegador: altura, padding, vão, tamanho do ícone, estilo de texto, cor de cada parte e estados. Olhar o MAKTUB.md não basta.

- Medidas iguais às do site (altura, padding, vão, ícone, texto), com no máximo 1 px de diferença: 4.
- **As mesmas variantes e estados que o site mostra**, nem menos nem a mais (um estado que o site não tem, como "Girando" no carregamento, sai ou fica marcado como extra): 4.
- O mesmo conteúdo de exemplo (textos, ícones, números), pra comparar lado a lado: 2.
- O mesmo ícone e o mesmo peso em cada lugar (inativo fino ou negrito, ativo cheio, como o site faz): 2.
- As telas (celular e computador) usam as instâncias já corrigidas, sem override velho escondendo a correção, e nada sobreposto na página de componentes: 2.

### Medidas do site (o que o kit tem que ter)

| Componente | Como é no site |
|---|---|
| Botão | M 36 de altura, padding 0/12, vão 8, ícone 18, Rótulo 15; P 30, padding 10, Rótulo 14, canto 6; G 44, padding 16, Rótulo grande 16 Medium. Tipos Primário, Secundário, Fantasma, Perigo e Vidro (vidro fino, canto 12). Estados Padrão, Hover (anel), Pressionado (96%, o primário com sombra de dentro escura), Desativado (45%) e Carregando (braile "⠋" em Mono 15 Medium + "Publicando") |
| Botão de ícone | ícone 18. Secundário: texto a 9% com brilho branco por dentro, hover a 16%. Fantasma: ícone na principal/texto, hover principal a 12%. Perigo (lixeira em erro/texto), Vidro, tamanhos P e G |
| Grupo de botões | Segmentado: trilho texto a 7%, padding 3, vão 2; itens de 30, padding 0/12, vão 8, ícones lista, grade, quadro; indicador em superfície 2 com linha e sombra, do tamanho do item. Colado: B/I/U em itens de 36×36 em superfície 2, cantos de fora 8, vão −1 |
| Campo de texto | rótulo Interface pequena 14 em texto suave, vão 6; caixa de 44 com borda na linha e sombra de dentro; valor 16; ícone arroba 18. Erro: borda erro, texto erro/texto, sem bolinha. Estados Padrão, Foco (anel de 52), Erro, Desativado e Terminal ("$" na principal + Mono 16) |
| Área de texto | igual ao campo; contador em Legenda 13 |
| Busca | 44 de altura, ícones 18, X na principal; atalho em kbd: texto a 9%, canto 6, padding 4/6, Mono 12 suave |
| Seleção | rótulo 14 suave, vão 6, caixa de 44, valor 16, seta 18 |
| Checkbox | caixa 22, canto 4, borda texto a 34%; marcado com brilho branco por dentro a 53% e traço de 2,5. Forma Caixa e Rádio; estados Desativado (marcado e desmarcado, 45%) e Erro. Opção com checkbox: caixa + rótulo 15 na cor do texto, vão 12, linha de 48; grupos com vão 4 ("Plataformas" e "Tema", como no exemplo do site) |
| Switch | trilho 48×28; desligado texto a 16% com sombra de dentro; bolinha 22 com sombra 0 2 6; Desativado ligado e desligado |
| Slider | "› Nome" e valor em Mono título médio 14 Medium, vão 4; blocos como no item 14 |
| Abas | 40 de altura, padding 0/12, vão 6, canto de cima 6; ícone 15: ativa cheio na cor do texto, inativa negrito em texto suave; traço recuado 8, canto 2 |
| Barra de abas | padding 6/8, vão 2, item mínimo 48; ativo sem fundo, casa cheia + rótulo na principal em Micro 11 selecionado; inativos com ícone fino em texto suave, Micro 11 |
| Barra superior | padding 0/8/0/10, vão 6; Voltar, Buscar e Mais são botões fantasma com ícone 18 na principal; título 16 Bold |
| Barra lateral | vidro regular, padding 6, canto 12; título do grupo "App" 13 suave, padding 10/10/4; itens como o item de lista com ícone 20 (casa, pasta, gráfico, engrenagem); selecionado principal a 18% + negrito + ícone cheio; contador Mono 13 suave |
| Barra de status | fundo 2 com linha em cima, padding 0/4, vão 6; segmentos padding 4/7, canto 3; ordem NORMAL (Mono 12 Medium), pílula do ramo, espaço, "● sincronizado" (verde), UTF-8, pílula 72% |
| Tooltip | fundo na cor do texto, texto na cor do fundo, padding 5/8, sem vidro |
| Trilha | separadores suaves a 60%; atual em Rótulo selecionado 14 Bold |
| Card | superfície 2, linha, canto 8, padding 16, vão 10; ícone 22 + título 18 Medium; chips Mono (texto a 8%); barra de 6 px com degradê em OKLCH de cima pra baixo da principal até principal/escura (75% com preto), passando por principal/escura meio, e brilho branco por dentro (0 1 0 a 53%); trilho texto a 10%; linha "72% pronto" / "há 2 h" |
| Item de lista | padding 8/10, canto 6, selecionado principal a 18% |
| Etiqueta | padding 0/7, vão 5; neutra texto a 12%; ícone negrito 13 na cor do texto da etiqueta, sem bolinha; variante Removível (x negrito num círculo de 16) |
| Tabela | cabeçalho texto a 3%, Legenda forte 13 Medium sem maiúsculas, padding 10/14; células 15, números Mono 15; linha escolhida principal a 12% + negrito; situação com etiquetas |
| Toast | vidro regular a 88%, desfoque 4, canto 8, padding 10/12/10/10, vão 10; ícone 22 na cor do texto, sem círculo; tipos Sucesso, Erro, Info, Atenção e Com ação ("Desfazer" secundário P) |
| Alerta | padding 12/14; ícone 20; título Mono 14 Medium; texto 14 suave; Fechar fantasma P em todos; tipos Info, Sucesso, Atenção (com "Assinar" + "Depois") e Erro |
| Diálogo | padding 20, rodapé com 12 em cima, título 20 SemiBold |
| Avatar | M 32 (iniciais 15 Medium), P 28 (12), G 56 (20); sempre redondo; Online com ponto verde de 12 e borda de 2 na superfície; iniciais na variável avatar/texto. Pilha: avatares P com borda de 2 na superfície, sobrepostos 10 px, e o último ("+4") em superfície 2 diz quantos sobram |
| Carregamento | braile 18; esqueleto é um card em superfície 2 com blocos texto a 8% (40×40 canto 6, 137×18, 205×12, 91×12) |
| Progresso | Com valor: 420 de largura, vão 6; em cima "Enviando arquivos" 14 e o valor "██████░░░░ 62%" em Mono 13 suave; 20 blocos de 14 de altura, vão 2, canto 2, 12 cheios na principal com brilho branco por dentro a 35%, vazios texto a 12%. Simples: "Espaço usado" 14 e 10 blocos de 10 de altura (3 cheios) |
| Bloco de código | canto 8; cabeçalho sem fundo, padding 6/6/6/12, vão 8, ícone de arquivo 12, "tema.ts", Copiar fantasma P; corpo padding 12/14, Código 14 com altura de linha 22,4; cada linha tem o número (16 de largura, à direita, texto suave a 70%) e vão 14; palavra-chave na principal, texto entre aspas em sucesso, comentário em texto suave itálico; as 4 linhas do site (import, vazia, comentário, theme.set) |
| Terminal | vidro regular; cabeçalho padding 8/12 sem fundo; corpo padding 12/14; prompt "mk>" na principal em Medium |
| Prompt | padding 8; entrada "mk>" Mono 16 Medium na principal + texto Mono 16, linha embaixo; grupos AÇÕES e PÁGINAS (padding 8/10/4/10); item ativo principal a 20% + negrito + ícone cheio + kbd "Enter" |

Ainda diferente do site (tira ponto até entrar): nada medido em aberto. Diferenças aceitas: a bolinha do switch é círculo no site e squircle no kit (G2 sem exceção), e o "Girando" do carregamento é extra do kit.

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
| 2026-12-19 | v2 | Celular | 99 | a mancha borrada atrás do título e da hora deu lugar ao degradê do lado (camada "Degradê do lado", variáveis fundo vivo/degradê e fundo vivo/texto); conferido no Mocha e no Latte. Continua faltando só a troca de tela com a mola |
| 2026-12-19 | v2 | Celular | 99 | etiqueta Mono e ícone na linha do título no card; sem plaquinha. Continua faltando só a troca de tela com a mola |
| 2026-12-19 | v2 | Computador | 98 | alerta virou caixa Terminal tracejada com título em Mono; etiquetas Mono; ícone na linha do título nos três cards. Faltam a troca de tela com a mola e os textos "Em dia"/"Atrasado" da tabela no Latte (tokens). A "›" da nota fica em 4,3:1 no Latte, aceito por ser marca e não texto |
| 2026-12-19 | v2 | Celular | 99 | refeito no desenho do computador: janela de vidro única com CRT, painel de conteúdo sólido, barra de status vim, alerta tracejado e resumo "3 projetos · 1 atrasado"; barras sem vidro próprio dentro da janela. Falta só a troca de tela com a mola |
| 2026-12-19 | v2 | Celular | 99 | barra de rolagem fina de vidro no painel de conteúdo; componentes novos Barra de rolagem e Diagrama (com minimapa), conferidos no Mocha e no Latte. Falta só a troca de tela com a mola |
| 2026-12-19 | v2 | Computador | 98 | barra de rolagem fina no painel de conteúdo. Faltam a troca de tela com a mola e "Em dia"/"Atrasado" no Latte (tokens) |
| 2026-12-19 | v2 | Componentes | — | G2 em mais 40 peças que tinham raio sem smoothing (pílulas do switch, slider, progresso, puxadores, cursores e traços); as 7 misturas de cor refeitas em OKLCH nos 19 modos; slider refeito em blocos grossos. Conferido no Mocha e no Latte |
| 2026-12-19 | v2 | Componentes | — | G2 sem exceção: as 15 elipses da interface (bolinha do switch, pontos das etiquetas, do erro do campo e da barra de status, bolinhas do terminal, avatar do esqueleto) viraram squircle, e avatar e marcas do toast ganharam smoothing. As bolhas da lava e o anel do carregamento giratório ficaram de fora por serem desenho. Conferido no Mocha e no Latte |
| 2026-12-19 | v2 | Componentes | — | cada componente medido na página dele no site (não no MAKTUB.md) e igualado: botão com tamanhos P/G e estados vidro, pressionado, desativado e carregando; botão de ícone com perigo, vidro e tamanhos; segmentado com trilho e indicador; campo, área de texto, busca e seleção com caixa de 44 e rótulo suave; checkbox com rádio; switch com desativado; abas e barras com os ícones e pesos do site; barra de status na ordem do site; card com chips, barra e meta; tabela com etiquetas; toast e alerta com ícone solto e fechar; avatar em tamanhos, quadrado e online; esqueleto em card; bloco de código, terminal e Prompt com "mk>"; barra lateral com grupo "App". Página reorganizada sem sobreposição; telas conferidas. Conferido no Mocha e no Latte |
| 2026-12-19 | v3 | Componentes e telas | — | canto de dentro calculado com variáveis canto/dentro/* (segmentado, barra de abas, barra lateral, painel de conteúdo, menu da seleção, minimapa e janela do celular, que ficou com 39 acompanhando a tela); avatar quadrado tirado (o conjunto ficou Tamanho × Online) e pilha de avatares nova. Conferido no Mocha e no Latte |
| 2026-12-19 | v3 | Componentes e telas | — | pílulas e círculos viraram G2 de verdade: as 47 peças com raio 999 (trilho, bolinha e anel do switch, rádio, avatares, ponto de online, puxadores, barras do card, pilha) passaram pra meia altura ÷ 1,6 com smoothing de 60%, e 28 cantos que estavam sem smoothing (abas, colado, esqueleto, chips, comandos do Prompt e outros) voltaram pra 60%. Comparado com a superelipse do site. Conferido no Mocha e no Latte |
| 2026-12-19 | v3 | Componentes | — | o que faltava do site entrou: barra do card com degradê em OKLCH (variáveis principal/escura e principal/escura meio, 19 modos) e brilho por dentro; bloco de código com números de linha e cor por token ("tema.ts" do site); Opção com checkbox (rótulo 15, vão 12) e o exemplo do site em dois grupos, com Desativado desmarcado; progresso de 20 blocos com nome e valor em texto, e Progresso simples de 10 blocos; fundo das etiquetas de 13% pra 12% como no site. Conferido no Mocha e no Latte |
