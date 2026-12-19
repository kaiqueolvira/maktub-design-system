# Site do Maktub: planejamento

O que o site precisa ter, como ele se organiza e em que ordem construir. Todas as decisões de design estão no [MAKTUB.md](../MAKTUB.md).

---

## 1. Pra que serve o site

- **Mostrar o Maktub funcionando** antes de qualquer explicação: lava no topo, vidro Terminal e Mocha ou Latte seguindo o sistema.
- **Ensinar a usar** em todas as plataformas, com o código de cada linguagem lado a lado.
- **Ser a fonte da verdade:** tokens, regras e componentes saem daqui.
- **Deixar qualquer pessoa montar o próprio tema** e baixar pronto.

**Quem usa:** você primeiro. Depois, público aberto (resposta 4).

**Regra de ouro:** o site é feito com o próprio Maktub. Se algo não fica bom no site, o problema está no sistema.

---

## 2. Mapa do site

```
Início
Começar
  ├─ Instalar (Web, iOS, Android, Windows, Mac)
  ├─ Tokens
  └─ Primeiro app
Fundamentos
  ├─ Princípios
  ├─ Cor
  ├─ Tipografia
  ├─ Ícones
  ├─ Espaço e grade
  ├─ Cantos
  ├─ Vidro e materiais
  ├─ Movimento
  ├─ Fundo vivo
  ├─ Som e vibração
  └─ Acessibilidade
Componentes (uma página cada)
Padrões
Plataformas
  ├─ iPhone e iPad
  ├─ Mac
  ├─ Android
  ├─ Windows (Rust)
  └─ Web
Ferramentas
  ├─ Escolhedor de tema
  ├─ Criador de paleta
  ├─ Exportar tokens
  ├─ Verificador de contraste
  └─ Laboratório do ícone
Recursos
  ├─ Kit de design (FigCraft)
  ├─ Ícone de app
  ├─ Marca
  └─ Papéis de parede
Novidades
Privacidade
```

---

## 3. O que vai em cada página

### Início
- **Topo:** lava lamp de fundo, com o nome e uma frase: "Sóbrio na interface, vivo no fundo".
- **Botões:** "Começar" (principal, gel leve) e "Montar meu tema" (secundário).
- **Três cartões em vidro:** vidro com propósito, alma de terminal, fundo vivo.
- **Prévia ao vivo:** o app de exemplo da amostra, clicável.
- **Plataformas:** ícones de iPhone, iPad, Mac, Android, Windows e web, cada um levando pra sua página.
- **Trecho de código** com abas, mostrando o mesmo botão em SwiftUI, Compose, Rust, React e CSS.
- **Eventos:** botões "Deu certo", "Deu errado" e "Atenção", que mudam a cor da lava.

### Começar
- **Instalar:** uma aba por plataforma.
  - Web: npm (`@maktub-ds/tokens`, `@maktub-ds/web`)
  - iOS e Mac: Swift Package
  - Android: Gradle
  - Windows: crate do Rust
- **Tokens:** o que são, onde ficam (JSON W3C) e como mudar tema e cor principal.
- **Primeiro app:** uma tela com vidro, botão e lista, passo a passo, em cada linguagem.

### Fundamentos
Uma página por assunto, sempre com exemplo ao vivo, os valores e o "faça / não faça".

- **Princípios:** os 6 princípios e o que o Maktub não é.
- **Cor:**
  - Mocha e Latte seguindo o sistema;
  - Sky de padrão;
  - a cor do sistema em cada plataforma e como ela fica legível;
  - os 14 tons e suas versões pro Latte;
  - as outras paletas como opção;
  - a cor do fundo e as cores de evento;
  - a tabela de contraste das 19 paletas.
- **Tipografia:** Ubuntu Sans e Mono, escala, pesos e entrelinha, com um testador de texto.
- **Ícones:** Phosphor, a equação do traço, selecionado preenchido e a tabela de pesos por tamanho.
- **Espaço e grade:** 4 px, escala de espaçamentos e quebras de tela.
- **Cantos:** 6, 8 e 12 px, o canto contínuo (G2) com a comparação G1 × G2, e a regra de canto dentro de canto.
- **Vidro e materiais:** vidro Terminal em 3 espessuras e sólido, com controles pra ver blur, tom e borda.
- **Movimento:** mola suave, durações e movimento reduzido, com demonstrações que dá pra repetir.
- **Fundo vivo:**
  - lava (padrão), bolhas e LCD;
  - modo economia de bateria;
  - eventos;
  - custo de bateria e como pausar.
- **Som e vibração:** quando toca, com botões pra ouvir cada som.
- **Acessibilidade:**
  - contraste AA par a par;
  - toque mínimo de 44/48 px;
  - foco;
  - reduzir transparência e movimento;
  - texto sobre o fundo vivo.

### Componentes
Uma página por componente, sempre no mesmo molde (seção 5). Lista da primeira versão:

| Grupo | Componentes |
|---|---|
| Ações | Botão (primário gel leve, secundário, vidro, fantasma, perigo), botão de ícone, grupo de botões |
| Campos | Campo de texto, área de texto, busca, seleção, checkbox, rádio, switch, slider |
| Navegação | Barra superior, barra lateral, abas, barra de abas inferior (celular), trilha de navegação |
| Conteúdo | Card, lista, tabela, etiqueta, avatar, bloco de código |
| Retorno | Toast, alerta, diálogo, tooltip, carregamento braille, barra de progresso em blocos, esqueleto |
| Exclusivos | Prompt (Ctrl K), barra de status, bloco de terminal, fundo vivo |

### Padrões
Receitas que juntam componentes:
- formulário;
- tela vazia;
- erro;
- carregando;
- confirmação;
- navegação no celular e no computador;
- busca com Prompt;
- notificações;
- eventos de sucesso e erro;
- modo economia.

### Plataformas
Uma página por plataforma:
- o que muda no comportamento (a cara é a mesma);
- componentes nativos usados por baixo;
- Liquid Glass só onde a Apple obriga;
- toque mínimo;
- material sem blur quando o sistema pede;
- como pausar a lava;
- modo economia do sistema.

### Ferramentas
Essas são as páginas que trazem gente pro site.

- **Escolhedor de tema:** a versão final do escolhedor. Monta o tema e baixa os tokens.
- **Criador de paleta:** 5 cores viram a paleta inteira, com selos de contraste. Exporta pra todas as plataformas.
- **Exportar tokens:** escolhe tema, cor principal e cor do fundo, e baixa em JSON, CSS, Tailwind, Swift, Kotlin ou Rust.
- **Verificador de contraste:** cola duas cores e vê se passa, já com a régua do Maktub (texto 4,5, ícone 3).
- **Laboratório do ícone:** controles de tamanho e negrito que mostram a equação escolhendo o peso ao vivo.

### Recursos
- **Kit de design:** o arquivo do FigCraft com componentes e variantes, sincronizado com os tokens.
- **Ícone de app:** o briefing da seção 9 do MAKTUB.md, com os modelos pra baixar.
- **Marca:** nome, símbolo, cores e uso.
- **Papéis de parede:** lava, bolhas e linhas de CRT nas cores de cada paleta, pra PC e celular.

### Novidades e privacidade
- **Novidades:** o que mudou em cada versão e o que vem por aí.
- **Privacidade:** o site não guarda nada além das escolhas de tema no próprio navegador. Se tiver estatística de visitas, sem cookie e sem rastrear pessoa.

---

## 4. Peças que aparecem em todo o site

- **Barra superior em vidro fino:** logo, seções, busca e controles de tema.
- **Busca com Ctrl K:** o próprio Prompt do Maktub, buscando páginas, componentes e tokens.
- **Controles de tema:**
  - **tema:** Automático (Mocha ou Latte pelo sistema), Mocha, Latte e as opções;
  - **cor principal:** a cor do sistema quando o aparelho tem (senão, Sky) e os 14 tons;
  - **fundo:** lava, bolhas ou LCD.

  A escolha vale pro site inteiro, inclusive pros exemplos de código.
- **Abas de código:** lembram a última linguagem escolhida em todas as páginas, com botão de copiar.
- **Prévia ao vivo:** todo exemplo é o componente de verdade, não imagem.
- **Barra lateral** nas seções com várias páginas, e "anterior / próxima" no fim.
- **Barra de status no rodapé** (um toque especial decidido), mostrando versão, tema atual e a seção.
- **Modo economia:** com bateria baixa, o fundo vira o LCD. Fora da tela, a lava pausa.

---

## 5. Molde da página de componente

1. **Nome e uma frase** do que ele faz.
2. **Prévia ao vivo**, com controles pra trocar variação, tamanho e estado.
3. **Quando usar e quando não usar.**
4. **Anatomia:** as partes com nome.
5. **Variações e tamanhos.**
6. **Estados:** normal, mouse em cima, pressionado, foco, desativado, carregando, erro, selecionado.
7. **Código:** abas SwiftUI, Compose, Rust (Slint), Web Components, React e CSS.
8. **Propriedades:** tabela com nome, tipo, padrão e descrição.
9. **Tokens usados.**
10. **Acessibilidade:** teclado, leitor de tela, contraste e área de toque.
11. **Faça / não faça**, com exemplo visual.

---

## 6. Como construir

- **Base:** Astro com MDX (resposta 4). As páginas são escritas em texto com componentes no meio.
- **Componentes das prévias:** os Web Components reais do Maktub, os mesmos que as pessoas instalam.
- **Tokens:** um JSON W3C no repositório gera os 6 formatos numa ferramenta de build (Style Dictionary, por exemplo). O site e os pacotes usam o mesmo resultado.
- **Código colorido:** Shiki com tema Catppuccin, seguindo Mocha ou Latte.
- **Busca:** índice estático gerado no build (Pagefind, por exemplo). Funciona sem servidor.
- **Desempenho:**
  - a lava roda a 30 quadros e pausa fora da tela ou com a aba escondida;
  - com movimento reduzido, a lava fica parada.
- **Acessibilidade:** AA, navegação por teclado, "pular pro conteúdo" e foco visível.
- **Imagens de compartilhamento:** geradas com a lava e o título de cada página.
- **Idioma:** português primeiro.

O que já existe e vira página:

| Hoje | No site |
|---|---|
| Escolhedor | Ferramentas → Escolhedor de tema |
| Criador de paleta (dentro do escolhedor e da amostra) | Ferramentas → Criador de paleta |
| Amostra | Início (prévia) e base das páginas de componentes |
| Respostas (67) | Textos dos Fundamentos |
| MAKTUB.md | Base de todos os textos e da seção Ícone de app |

---

## 7. Ordem de construção

**Versão 0.1: o essencial**
- Início, Começar e Fundamentos (cor, tipografia, ícones, espaço, cantos, vidro, movimento).
- 8 componentes: botão, campo, switch, checkbox, card, lista, toast e Prompt.
- Exportar tokens em JSON e CSS.
- Busca, controles de tema e abas de código.

**Versão 0.2: completo**
- Todos os componentes, Padrões e Plataformas.
- Escolhedor de tema e Criador de paleta.
- Exportar pra Tailwind, Swift, Kotlin e Rust.
- Kit de design no FigCraft.

**Versão 0.3: extras**
- Laboratório do ícone e verificador de contraste.
- Papéis de parede e temas do Maktub pro VS Code e terminais.
- Versão em inglês.

---

## 8. Pra decidir antes de começar

1. **Endereço do site** (domínio).
2. **Onde hospedar:** precisa ser estático e barato (Cloudflare Pages ou GitHub Pages, por exemplo).
3. **Inglês:** desde o começo ou só na 0.3?
4. **Estatística de visitas:** sem nenhuma, ou uma sem cookie?
5. **Exemplos editáveis:** a pessoa mexe no código e vê mudar, ou só copia?
6. **Nome dos pacotes:** decidido: escopo `@maktub-ds` no npm (`@maktub` já é de outra pessoa). O primeiro é `@maktub-ds/tokens`, em `pacotes/tokens`.

---

## 9. Onde está

O site começou na pasta `site/` (Astro 7 com MDX). Pra rodar:

```
cd site
npm install
npm run dev
```

**Versão 0.1 (pronta):**
- Tokens em `site/tokens/maktub.tokens.json` (formato estável 2025.10 do W3C Design Tokens, conferido no build por `npm run tokens:check`: 19 paletas, 14 tons, espaço 0 a 80, quebras 600/840/1200, cantos, movimento, vidro). `npm run tokens` gera o CSS do site e os arquivos pra baixar em `/tokens/`.
- Base: barra em vidro fino, painel de tema (automático Mocha/Latte, cor do sistema ou Sky, 14 tons, fundo, cor do fundo), lava e bolhas em WebGL, modo economia, eventos, ícones pela equação, busca com Ctrl K, abas de código que lembram a linguagem, barra de status no rodapé.
- **Começar:** Instalar e Tokens.
- **Fundamentos:** Princípios, Cor, Tipografia, Ícones (com laboratório da equação), Espaço e grade, Cantos, Vidro e materiais, Movimento.
- **Componentes (molde completo):** Botão, Campo de texto, Switch, Checkbox e rádio, Card, Lista, Toast e Prompt.
- As páginas do mapa que faltam aparecem como "em breve", sem link quebrado.

**Versão 0.2 (pronta):**
- **Ferramentas prontas:**
  - Exportar tokens: escolhe as paletas (Automático, a atual, todas ou quais quiser) e baixa ou copia em JSON, CSS, Tailwind 4, Swift, Kotlin ou Rust. Os geradores ficam em `site/src/lib/exporters.js` e também rodam no build, que deixa o par automático em `/tokens/` (o Rust foi compilado com o rustc e passou).
  - Escolhedor de tema: as 19 paletas em cartões, cor principal, fundo, cor do fundo e eventos, com uma tela de app de exemplo e os quatro testes de contraste. "Copiar link" guarda o tema no endereço.
  - Criador de paleta: três cores (fundo, texto e principal) viram as 14 da paleta com o contraste ajustado; dá pra afinar cada uma, salvar, usar no site, editar, apagar e exportar. Só salva se todo texto passar de 4,5:1. As paletas ficam no navegador.
- Paleta própria sem cor escolhida usa a principal dela, e não a do sistema.

- **Começar:** Primeiro app (tema, tela com vidro e lista, evento), nas cinco linguagens.
- **Fundamentos:** Fundo vivo (com troca de fundo e eventos), Som e vibração (sons feitos na hora em `src/scripts/sound.js`, com botões pra ouvir) e Acessibilidade (tabela de contraste das 19 paletas calculada no build).
- **Componentes:** os 30 da lista, todos no molde: botão de ícone, grupo, área de texto, busca, seleção, slider, barra superior, barra lateral, abas, barra de abas, trilha, tabela, etiqueta, avatar, bloco de código, alerta, diálogo, tooltip, carregamento (braille e esqueleto), progresso em blocos, barra de status e bloco de terminal, além dos 8 da 0.1. O comportamento das prévias fica em `src/components/CompWire.astro`.
- **Padrões:** formulário, vazio/erro/carregando, confirmação, navegação, busca com Prompt, notificações e eventos.
- **Plataformas:** iPhone e iPad, Mac, Android, Windows e web.
- **Contraste corrigido:** sete cores de evento não passavam de 3:1 contra as superfícies e foram ajustadas nos tokens (Latte verde e amarelo, Nord vermelho, Solarized Dark vermelho, Solarized Light verde e amarelo, Monokai vermelho). A régua da cor principal ficou em 3:1, como no MAKTUB.md, também no escolhedor e no criador.
- São 59 páginas, nenhuma "em breve".

- **Kit de design no FigCraft:** `figcraft/maktub-kit.figcraft`, montado a partir dos tokens. Seis páginas: Capa, Fundamentos (cores, tipografia, espaço, cantos e vidro), Componentes, Telas (um celular no Mocha e um computador no Latte; as duas telas são componentes montados com instâncias; o computador usa barra lateral, trilha, busca, tabela, campo e seleção, e o celular usa busca e grupo de botões), Celular · todos os temas e Computador · todos os temas (19 instâncias de cada tela, uma por paleta, só com o modo da Paleta trocado: o que mudar na tela de Telas chega em todas). O fundo das telas é o componente Lava lamp (Celular e Computador): a forma das gotas é um quadro parado do shader do site, contornada em vetor por `figcraft/lava/lava_vetor.py`, e as cores vêm das variáveis lava/1, lava/2 e lava/3 (o tom da principal, 24 graus antes e 24 depois, como no site). Por isso a lava muda de cor com o tema. Por cima vão o vidro jateado (desfoque de fundo de 22 px) e um véu na cor do fundo, com 60% de opacidade, pra o texto solto continuar legível. O `figcraft/lava/gerar_lava.py` ainda gera a lava em PNG, pra papéis de parede. Tem 55 variáveis em três coleções: Paleta, com um modo por paleta (19 modos); Cores principais, com modos Escuro e Claro; e Medidas. Tem também os estilos de texto (todos os textos do kit estão ligados a eles), 68 ícones do Phosphor (regulares, finos, negritos e preenchidos, pro item selecionado; os caminhos saem de `figcraft/icones/phosphor_path.py`) e 34 componentes com variantes e propriedades: botão, botão de ícone, grupo de botões, campo, área de texto, busca, seleção, switch, checkbox, slider, etiqueta, avatar, tooltip, item de lista, tabela, toast, alerta, carregamento, barra de status, progresso, abas, trilha, barra superior, barra de abas, barra lateral, card, diálogo, prompt, bloco de código e terminal. As variáveis saem de `figcraft/maktub.variables.json`, gerado do `maktub.tokens.json`. Pra ver outra paleta, troque o modo da coleção Paleta no quadro. Nos componentes, as cores e também os espaços, paddings e cantos estão ligados às variáveis (Paleta e Medidas). Só ficaram números soltos em detalhes de desenho: o recuo de 3 px da bolinha do switch, o canto de 4 px do selo de modo e o de 2 px dos blocos do progresso. O material segue a amostra: vidro só no que flutua (fino nas barras, dicas e toast; regular nos menus e no Prompt; grosso na janela e no diálogo) e sólido no conteúdo. O vidro é o Terminal: borda de 1 px na principal a 50%, brilho na principal a 14% (variável vidro/brilho), sombra e o componente Vidro/Linhas CRT por dentro. No computador, a janela é um vidro grosso com a barra lateral sem fundo e um painel de conteúdo sólido, e a barra de status fica dentro dela. A régua de 0 a 100 de quanto uma tela está Maktub fica em `figcraft/CRITERIOS.md`. Desde a versão 2 da régua, o kit segue também as regras novas: cantos G2 (corner smoothing de 60%) em tudo menos pílula e círculo; etiqueta Mono (estilo Maktub/Etiqueta: Mono 11/600 em maiúsculas, 22 px, canto 4, fundo e texto pelas variáveis etiqueta/*); ícone sempre na cor do texto ao lado; selecionado com ícone cheio e texto em negrito (estilos Maktub/Selecionado, Rótulo selecionado e Micro selecionado); variante Interação=Hover e foco com a camada Anel (2 px a 2 px, brilho de 28 px a 30%, variáveis anel/principal, anel/erro e anel/texto) em botão, botão de ícone, campo, área de texto, switch, checkbox, seleção, slider e card (campo e área de texto também têm Estado=Erro e foco, com o anel vermelho); nota e alerta como caixa Terminal (borda tracejada de 1 px na principal a 55% ou no estado a 60%, fundo caixa/fundo, canto 4, título em Mono; a nota começa com "›"); card com o ícone na linha do título (22 px, cor do título, propriedade Ícone trocável); e segmento e abas com variantes Escolhido/Escolhida ligadas por Smart Animate na mola (cubic-bezier .34, 1.2, .64, 1; 420 ms). O celular usa o mesmo desenho do computador: uma janela de vidro com a barra de cima, o painel de conteúdo sólido, a barra de status vim e a barra de abas dentro dela. O texto que fica direto sobre o fundo vivo (a hora do celular) é branco, com sombra mínima, em cima da camada "Degradê do lado": gradiente na cor da variável fundo vivo/degradê (`color-mix(fundo 22%, #06060B)`), de 78% pra 45% da esquerda pra direita, que some pra baixo. Sem mancha borrada atrás do texto. O cursor do Terminal, do Prompt e do campo em foco é uma barra fina de 2 px na cor principal, com canto de 1 px, nunca um bloco. Tudo que rola usa a Barra de rolagem fina de vidro (componente com Orientação=Em pé/Deitada e Interação=Padrão/Mouse em cima: 6 px, puxador em pílula na cor do texto a 28%, 50% com o mouse em cima, variáveis rolagem/puxador e rolagem/puxador forte, trilho invisível), já posta no painel de conteúdo do celular e do computador. O componente Diagrama (Zoom=100% e Zoom=156%) é uma área sólida em superfície 2 com grade de pontinhos de 16 px (variável diagrama/ponto) e um minimapa em vidro fino no canto de baixo à direita: mapinha de 128×72 com fundo minimapa/fundo, o desenho em cinza e a área visível na principal, e embaixo os botões menos e mais com a porcentagem em Mono 13. O ícone novo de menos (Ícone/menos) entrou junto. Todo canto com raio é G2 (smoothing de 60%), pílulas e círculos também, sem exceção: avatar, bolinhas, bolinha do switch e pontinhos de status são squircles: retângulos com raio de meia altura ÷ 1,6 e smoothing de 60% (raio cheio com smoothing não vira G2, fica círculo comum). As misturas de cor (gel/borda, fundo vivo/degradê, etiqueta/texto e caixa/fundo) são calculadas em OKLCH, não em sRGB, e ficam gravadas já calculadas em cada modo. O slider é em blocos grossos: trilho de 36 px em blocos de 10 px com vão de 3 (cheio na principal, o resto em slider/vazio, a cor do texto a 12%), canto G2 de 6, puxador em barra de 3 × 44 px com brilho slider/brilho (a principal a 70%), e em cima "› Nome" e o valor em Mono 14. Cada componente foi medido na página dele no site e igualado a ela (tamanhos, paddings, pesos, ícones e estados): o botão tem tamanhos P, M e G e os estados vidro, pressionado, desativado e carregando; o botão de ícone tem perigo, vidro e tamanhos; checkbox tem rádio; switch e campo têm desativado; o avatar é sempre redondo, em três tamanhos, com ponto de online e uma pilha de avatares; o Prompt abre com "mk>" e grupos AÇÕES e PÁGINAS; e a barra lateral tem o grupo "App" com Início, Projetos, Relatórios e Ajustes. Quando o site e o MAKTUB.md discordam, vale o site. Peça encaixada dentro de outra usa raio de dentro = raio de fora − vão ÷ 1,6 (as variáveis canto/dentro/* de Medidas), pra as curvas ficarem paralelas.

**Falta:** na 0.3, verificador de contraste, papéis de parede, temas pro VS Code e terminais, Recursos, Novidades, Privacidade e a versão em inglês.
