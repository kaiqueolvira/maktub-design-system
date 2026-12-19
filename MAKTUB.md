# Maktub: guia do sistema de design

Este arquivo junta tudo o que já foi decidido no Maktub, como chegamos lá e o que falta. O planejamento do site está no [docs/SITE.md](docs/SITE.md). A seção 9 é o briefing pra quem vai cuidar dos **ícones de app**.

Legenda usada no texto (todas as escolhas de sistema estão fechadas; o que sobrou está na seção 8):
- **Decidido**: já escolhido, não muda sem conversar.
- **Proposta**: sugestão pronta pra validar.
- **Em aberto**: ainda falta escolher.

---

## 1. O que é o Maktub

O Maktub é um sistema de design próprio, totalmente autoral, pra usar em tudo que for desenvolvido. Ele atende estas plataformas:

- iPhone e iPad (SwiftUI)
- Mac
- Android, em celular e tablet (Jetpack Compose)
- Windows, com apps nativos em Rust (Slint, a confirmar)
- Web (Web Components e React)

Vai ter um site de documentação público, em Astro, com exemplos de código em todas essas linguagens.

**De onde veio:**
- Nasceu da mistura de Fluent Design, Liquid Glass, sistemas dos anos 2000, terminal/CLI e Catppuccin com cara de Ubuntu.
- No fim ganharam peso a alma de terminal (Warp, Ghostty) e o Catppuccin, que é a paleta oficial.
- O Ubuntu ficou na fonte, o Aero nas bolhas e o Liquid Glass só na animação de transformação.

**Personalidade:** sóbrio na interface, vivo no fundo.

**Princípios:**
1. Vidro com propósito.
2. Legível antes de bonito.
3. Tudo responde, com mola suave.
4. A mesma cara em todo lugar, com o comportamento de cada plataforma.
5. Alma de terminal.
6. Fundo vivo, interface calma.

**O que o Maktub não é:** néon cyberpunk, vidro em tudo, corporativo frio, imitação de material real ou brilho exagerado.

**Nome e prefixo:** o nome é Maktub e o prefixo dos tokens é `mk`. O token `mk.surface.glass`, por exemplo, vira `--mk-surface-glass` no CSS.

**Por que "Maktub":** vem do árabe *maktūb*, "está escrito" (raiz k-t-b, da escrita). A regra é escrita uma vez, nos tokens, e cumprida em todo lugar, enquanto o resultado se adapta à pessoa e ao aparelho. A explicação completa está em `site/src/pages/fundamentos/nome.mdx`, e o motivo de cada escolha, com fontes, em `fundamentos/porque.mdx`.

---

## 2. Como o sistema foi desenvolvido

O processo foi de escolher por partes, vendo tudo funcionando de verdade:

1. **Perguntas.** Começamos com 67 perguntas sobre o sistema, organizadas de trás pra frente: das bases até o visual.
2. **Respostas validadas.** Cada pergunta ganhou uma resposta proposta, e o dono validou uma por uma.
3. **Escolhedor.** Em vez de decidir no papel, montamos uma página com várias opções pra cada parte (vidro, fonte, cantos, botão, ícones, movimento, paleta, fundo). Cada clique muda uma prévia que junta tudo. Os itens foram sendo descartados até sobrar um por linha.
4. **Amostra.** Uma página mostra o sistema aplicado de verdade: app de exemplo, componentes, tipografia, ícones, cores e fundos.
5. **Ciclo.** A cada rodada as respostas eram atualizadas e vinha uma análise de pontos fracos, ideias novas e próximas escolhas. Depois disso o sistema era corrigido.

Essas três páginas (escolhedor, amostra e respostas) são artifacts no claude.ai, privados do dono. Pra ver, peça o compartilhamento. Os arquivos fonte estão nas pastas `prototipos/opcoes/`, `prototipos/amostra/` e `prototipos/respostas/` deste projeto.

O FigCraft já está conectado pra trabalho de design, mas o desenho no FigCraft ainda não começou.

---

## 3. Escolhas fechadas (visual)

### Vidro: Terminal (decidido)
- Pouco blur, borda colorida e linhas de CRT.
- **Fundo do vidro:** a cor da superfície da paleta a 88% (três espessuras: 80, 88 e 94%).
- **Blur:** 2, 4 ou 8 px. Saturação 100%.
- **Borda:** 1 px na cor principal a 50%, mais um brilho de 28 px na cor principal a 14%. Sem reflexo.
- **Linhas de CRT:** branco a 4%, 1 px a cada 3 px.
- **Onde usar:** vidro em tudo que flutua e sólido no conteúdo. Sem refração.
- **Na Apple:** também usa o vidro próprio. O Liquid Glass nativo fica só onde o sistema obriga.

### Fonte: Ubuntu Sans + Ubuntu Sans Mono (decidido)
- **Tamanhos:** 12, 14, 16, 18, 22, 28, 36, 48 e 64.
- **Pesos:** 400, 500 e 700.
- **Corpo:** 16/24. Títulos com entrelinha 1,2. Títulos grandes com −1% de espaço entre letras.
- **Texto pequeno sobre vidro:** ganha um peso a mais.

### Cantos: Suaves e contínuos, G2 (decidido)
- 6 px nos detalhes.
- 8 px de padrão: botões, cards e campos.
- 12 px em janelas e painéis.
- Pílula só em etiquetas.
- Canto dentro de canto: raio de dentro = raio de fora − margem.
- **Canto contínuo (G2) em tudo**, como o hardware da Apple: a curvatura cresce aos poucos a partir da reta, sem o degrau do quarto de círculo (G1). O raio é o do arco no meio do canto, e a suavização é 0,6 (a do iOS), então a curva começa 1,6 × raio antes da quina. Token `mk.radius.smoothing`.
  - **Apple:** `RoundedRectangle(cornerRadius:style: .continuous)` (`Mk.shape(...)`).
  - **Android:** `MkCornerShape(...)`, que vem no arquivo de tokens do Kotlin.
  - **Windows (Slint):** `corner_path(w, h, r)`, que vem no arquivo de tokens do Rust e vira o `commands` de um `Path`.
  - **Web:** `corner-shape: var(--corner)` junto do raio. Onde o navegador tem `corner-shape`, o raio cresce 1,6 × e o canto vira `superellipse(1.78)`, que passa pelo mesmo ponto do círculo na diagonal; onde não tem, fica o canto de círculo com o raio normal.
  - **FigCraft:** "corner smoothing" de 60%.
  - **Tudo que tem raio é G2, sem exceção:** pílulas (switch, progresso, slider, chips, botões redondos) viram a cápsula contínua e círculos (avatar, bolinhas, rádio, bolinha do switch) viram squircle. Critério do kit.
  - **Canto de dentro = canto de fora − vão.** Uma peça dentro de outra (botão no trilho, item na barra, logo na barra, mapinha no painel) tem raio igual ao de fora menos o espaço entre as duas bordas, medido com o G2 já aplicado. As curvas ficam paralelas. Nunca um token pequeno fixo dentro de um grande. Critério do kit.
  - **Avatar é sempre o squircle redondinho**, pra pessoa e pra time. Não existe avatar quadrado.

### Botão principal: Gel leve (decidido)
- Corte de bala (os anos 2000 revisitados), com metade do brilho.
- **Brilho:** gradiente branco de 15% pra 3% até 50% da altura, que some em 53%. Fica por cima da cor principal.
- **Sombra:** `inset 0 1px 0 rgba(255,255,255,.32), 0 1px 3px rgba(0,0,0,.14)`.
- **Borda:** 1 px na cor principal escurecida 8%.
- **Tamanhos:** P 30, M 36 e G 44 px, com espaço interno de 10 a 16 px. A área de toque cresce de forma invisível até 48 × 48.
- **Mouse em cima e foco do teclado (anel de vidro):** o botão não se mexe. Ganha um anel de 2 px, a 2 px de distância, e o brilho de 28 px a 30%, como a borda do vidro Terminal. **O anel segue a cor do botão:** principal na cor principal, perigo em vermelho, secundário na cor do texto, e um controle com cor própria (bolinha de cor, botão de evento) na cor dele. O Tab mostra o mesmo anel, então mouse e teclado veem a mesma coisa. Escolhido entre 5 variações no escolhedor (gel acende, anel de vidro, mola, cursor e reflexo).
- **Pressionado:** encolhe pra 96% e escurece 5%.
- **Variações:** primário, secundário, vidro, fantasma e perigo.

### Nota, ícone no cartão e etiquetas (decidido)
Escolhidos entre 5 opções cada no escolhedor (na segunda rodada).
- **Caixa de nota e alerta: Terminal.** Borda tracejada de 1 px na cor principal (ou na cor do estado no alerta) a 55–60%, fundo quase sem cor (texto a 4%), canto de 4 px. A nota é em Mono e começa com `›` na cor principal. O alerta mantém o ícone do estado e tem o título em Mono. Nada de barra colorida na esquerda.
- **Ícone no cartão: na linha do título.** Sem caixa: o ícone fica do lado esquerdo do título, do tamanho dele (22 px) e na mesma cor. Nada de plaquinha nem de ícone solto em cima do título.
- **Etiquetas: Mono.** Maiúsculas em Mono, 11 px, peso 600, espaçamento de 0,06 em, 22 px de altura e canto de 4 px. Fundo na cor do estado a 12–14%, e texto e ícone na cor do estado puxada pro texto (72%). Vale pra chips também. Nunca pílula redonda; pílula fica só pro switch e pra barra de progresso.

### Slider e degradês (decidido)

- **Slider: blocos grossos.** Trilho de 36 px feito de blocos de terminal (10 px de bloco, 3 px de vão), cheio na cor principal até o valor. Puxador em barra fina de 3 × 44 px na cor do texto com brilho na cor principal, como o cursor. Tocar ou arrastar em qualquer ponto muda o valor; área de toque de 44 px. Rótulo e valor em Mono em cima, fora dos blocos: `› Nome` e o valor na cor principal. Canto G2 de 6 px.
- **Todo degradê e toda mistura de cor em OKLCH.** `linear-gradient(90deg in oklch, …)`, `radial-gradient(circle in oklch, …)` e `color-mix(in oklch, …)`. Nunca sRGB: em sRGB o meio entre duas cores fica cinza e apagado; em OKLCH ele continua vivo e com o mesmo brilho. No FigCraft e no Figma, quando a ferramenta não tem OKLCH, põe paradas intermediárias calculadas em OKLCH pra imitar. Critério do kit.

### Barra de rolagem e diagrama (decidido)

- **Barra de rolagem: fina de vidro.** 6 px, em pé e deitada. Puxador redondo na cor do texto a 28%, que vai a 50% com o mouse em cima. Trilho invisível. No Firefox, a fina padrão nas mesmas cores.
- **Diagrama: arrastar e minimapa.** Desenho maior que a tela (fluxo, arquitetura, Mermaid do README) fica numa área sólida com grade de pontinhos, e arrastar move. No canto de baixo à direita, um minimapa de vidro fino mostra o desenho inteiro com a área visível marcada na cor principal; clicar nele leva pra lá. Embaixo do mapinha, menos, a porcentagem em Mono e mais (40% a 300%, mola suave). Teclado: setas movem, `+` e `-` dão zoom, `0` volta. Componente: /componentes/diagrama/.

### Movimento: Mola suave (decidido)
- `cubic-bezier(.34, 1.2, .64, 1)`, 420 ms, em tudo que se toca.
- **Outras durações:** 150 ms seca e 300 ms fluida.
- **Movimento reduzido:** só fade de 150 ms.
- Sem brilho seguindo o cursor.
- **Toda troca de estado e de tela se mexe, nada troca seco:**
  - **Grupo de botões, segmento e abas:** o fundo (ou o traço) do escolhido desliza até o novo com a mola. Se o grupo for redesenhado, o fundo sai de onde estava.
  - **Opções em cartões (como o escolhedor):** o anel da escolhida desliza até a nova.
  - **Troca de página:** o conteúdo velho sai subindo e some em 160 ms, e o novo entra subindo com a mola. Barra superior e lateral ficam paradas.
  - **Troca de painel de aba:** o painel novo entra subindo 6 px em 300 ms.
  - **Troca de tema:** as cores cruzam em 300 ms em vez de piscar.
  - **Painéis que abrem (tema, Prompt, menu):** saltam com a mola, como o diálogo.
  - **Checkbox e rádio:** a marca nasce do centro com a mola.
  - **Linhas de lista e navegação:** fundo e cor mudam em 200 ms.
  - **Movimento reduzido:** tudo isso vira só fade.
### Toques especiais (decidido)
- Barra de status, estilo vim/terminal.
- Cursor do terminal e do prompt: barra fina de 2 px (como `|`) na cor principal, piscando. Nunca cursor em bloco.
- Granulado no fundo.
- Sombra colorida.

### Espaço
- **Grade:** 4 px.
- **Espaçamentos:** 0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64 e 80.
- **Quebras:** menos de 600, 600, 840 e 1200 px.

### Acessibilidade
- WCAG AA no mínimo em todas as paletas, conferido par a par:
  - **texto e texto suave:** 4,5:1 contra o fundo e as duas superfícies;
  - **cor principal e ícones de evento:** 3:1.
- **Texto direto sobre o fundo vivo: degradê do lado (decidido).** O texto fica do lado esquerdo, e o fundo escurece aos poucos dali até sumir passando do meio (84% → 62% em 38% → 20% em 62% → nada em 80%, numa cor quase preta puxada da cor do fundo). No celular o degradê cobre a largura toda, mais fraco. Nada de mancha borrada atrás do texto. Garante 4,5:1 em qualquer paleta. Escolhido entre 5 opções (vidro, sombra nas letras, degradê, desfoque e fundo calmo).
- **Anel de foco:** o anel de vidro: 2 px, a 2 px de distância, com brilho de 28 px a 30%, na cor do controle (principal por padrão).
- **Anel de vidro em todo controle:** botões, checkbox, rádio, switch, slider, seleção, campos, cards clicáveis e os controles do próprio site mostram o mesmo anel com o mouse em cima e com o Tab, e nenhum deles se mexe no hover (só o aperto encolhe). Linhas de navegação (lista, abas, barra lateral, trilha, barra de abas, itens do Prompt) ficam só com o fundo tingido no mouse e mostram o anel no Tab, pra uma lista não piscar anéis.
- **Toque mínimo:** 44 px (iOS) e 48 px (Android).
- **Reduzir transparência:** o vidro vira sólido e os fundos param.
- **Alto contraste:** borda cheia, sem CRT e sem granulado.

---

## 4. Ícones da interface (decidido)

Esta parte é sobre os ícones dentro dos apps, não o ícone do app (esse está na seção 9).

- **Biblioteca:** Phosphor.
- **Peso escolhido por equação**, nunca fixo:

  ```
  t = s · (0,06 + 0,06 · N) + 0,4
  ```

  - `s` é o tamanho da fonte do texto ao lado, em px.
  - `N` vale 1 se o texto está em negrito e 0 se não.
  - `t` é o traço ideal, em px.

  O peso do Phosphor usado é o que tem o traço mais perto de `t`. O traço de cada peso é `tamanho do ícone × k / 256`, com k = 8 (thin), 12 (light), 16 (regular) e 24 (bold).

  Na prática:
  - **Texto normal:** negrito até 11 px, regular de 12 a 52 px e leve acima disso.
  - **Texto em negrito:** sempre negrito.
- **Ícone e texto andam juntos (regra):**
  - **Mesma cor sempre:** o ícone tem a cor do texto ao lado e o texto a cor do ícone. Nada de ícone cinza com texto branco nem ícone colorido com texto neutro. Se o ícone precisa de cor (sucesso, erro), o texto vai junto na mesma cor. Ícone sozinho numa plaquinha de fundo cheio usa a cor de texto daquela plaquinha.
  - **Selecionado é ícone preenchido + texto em negrito, os dois ou nenhum.** Não existe selecionado com o texto normal, nem negrito sem o ícone cheio. Vale pra `aria-pressed`, `aria-selected`, `aria-current` e `.on`.

---

## 5. Cor

### Paletas
- **Padrão (decidido):** Catppuccin **Mocha** quando o sistema da pessoa está no escuro e **Latte** quando está no claro. Troca na hora se ela mudar o tema do sistema.
- **Outros sabores do Catppuccin (opção):** Macchiato e Frappé.
- **Extras:** Ubuntu (berinjela com laranja), Aero claro e Fósforo (verde de terminal).
- **Temas do VS Code:** Dracula, One Dark Pro, Nord, Gruvbox, Tokyo Night, Solarized Dark e Light, GitHub Dark e Light, Monokai, Night Owl e Rosé Pine.
- **Sua paleta:** qualquer pessoa cria a própria com 5 cores (fundo, texto, principal, destaque 2 e 3). O resto sai sozinho, com aviso de contraste.

Cada paleta tem estes tokens:

| Token | Uso |
|---|---|
| `bg` | fundo da tela |
| `surf` | superfície (cards, vidro) |
| `surf2` | superfície elevada |
| `ink` | texto |
| `mute` | texto suave |
| `accent` | cor principal |
| `on` | texto em cima da cor principal |
| `acc2` e `acc3` | destaques |
| `base` | base do fundo vivo |
| `line` | linhas e bordas |

Catppuccin, como referência:

| | bg | surf | ink | accent | acc2 | acc3 |
|---|---|---|---|---|---|---|
| Mocha | #11111B | #181825 | #CDD6F4 | #CBA6F7 | #F5C2E7 | #94E2D5 |
| Macchiato | #181926 | #1E2030 | #CAD3F5 | #C6A0F6 | #F5BDE6 | #8BD5CA |
| Frappé | #232634 | #292C3C | #C6D0F5 | #CA9EE6 | #F4B8E4 | #81C8BE |
| Latte | #EFF1F5 | #FFFFFF | #4C4F69 | #8839EF | #EA76CB | #179299 |

### Cor principal e cor do fundo
- **Cor do sistema (decidido):** quando o aparelho tem uma cor de destaque escolhida pela pessoa, ela vira a cor principal e a cor do fundo padrão. Sem ela, vale o Sky.
  - A cor do sistema é ajustada pra ficar legível: clareia no Mocha e escurece no Latte até passar de 4,5:1 contra o fundo e as superfícies, e o texto em cima dela (branco ou quase preto, o que der mais contraste) também passa de 4,5:1.
  - A pessoa pode trocar pra um tom do Catppuccin ou qualquer cor; a bolinha "Cor do sistema" volta pro padrão. Na cor do fundo também tem a bolinha "Cor do sistema".
  - Muda sozinha quando a pessoa troca a cor no sistema.

  | Onde | De onde vem | Sem cor do sistema |
  |---|---|---|
  | Android 12 ou mais novo | Material You: `dynamicDarkColorScheme(context).primary` / `dynamicLightColorScheme(context).primary` no Compose | Android 11 ou mais velho: Sky |
  | Windows 10 e 11 (Rust) | `UISettings::new()?.GetColorValue(UIColorType::Accent)` no crate `windows`, ouvindo `ColorValuesChanged` | — |
  | Mac | `NSColor.controlAccentColor`, ouvindo `NSSystemColorsDidChangeNotification` | — |
  | Linux (GNOME 47 ou mais novo) | portal `org.freedesktop.appearance`, chave `accent-color` | versões antigas: Sky |
  | iPhone e iPad | o iOS não tem cor de destaque do sistema nem deixa o app ler o tom dos ícones | sempre Sky |
  | Web | cor CSS `AccentColor` | navegador que não mostra a cor (o Chrome devolve um azul fixo, `#0075FF`, que conta como "sem cor"): Sky |

- **Cor principal (decidido):** **Sky** de padrão quando não há cor do sistema, nos dois modos: `#89DCEB` no Mocha e `#006EAB` no Latte. O Sky original do Latte (`#04A5E5`) não passa de 4,5:1, por isso a versão escurecida.
- A pessoa pode trocar: a cor é livre, com atalhos pros 14 tons do Catppuccin. Cada atalho usa a versão certa de cada modo, e a escolha vale pro Mocha e pro Latte. O texto em cima dela fica claro ou escuro sozinho.

  Versões do Latte que passam de 4,5:1:

  | Tom | Rosewater | Flamingo | Pink | Mauve | Red | Maroon | Peach |
  |---|---|---|---|---|---|---|---|
  | Latte | #9F5343 | #AA4B4D | #AC3C91 | #8738EE | #D10C38 | #C9253C | #C72D00 |

  | Tom | Yellow | Green | Teal | Sky | Sapphire | Blue | Lavender |
  |---|---|---|---|---|---|---|---|
  | Latte | #A15500 | #0D7A00 | #00757C | #006EAB | #007388 | #145DEB | #4E5ED0 |
- **Cor do fundo:** separada da principal. Ela pinta a lava, os raios de sol das bolhas e o LCD, sem mexer nos botões. Sem escolha, segue a cor principal.

### Cores de estado
- Vêm da própria paleta: o verde, o vermelho e o amarelo de cada uma. No Mocha são `#A6E3A1`, `#F38BA8` e `#F9E2AF`.
- Paletas sem esses tons usam `#22C55E`, `#FF3B4E` e `#FFB020`.

---

## 6. Fundo vivo

O fundo vivo fica atrás da interface, coberto por vidro jateado.

1. **Lava lamp (padrão).** Metaballs em WebGL com no máximo 3 cores vizinhas vibrantes, atrás de vidro jateado.
2. **Bolhas (opção).** Bolhas de sabão subindo na água, estilo Windows, com raios de sol entrando de cima. Os raios são um shader WebGL que balança sem parar, com a luz da superfície tremendo.
3. **LCD (opção e modo economia).** Só linhas de CRT sobre um degradê da cor do fundo, sem desenho e sem animação.
   - Entra sozinho quando a bateria está baixa (20% ou menos) e o aparelho está fora da tomada, e volta quando carrega.
   - Nos apps, também entra com o modo economia do sistema (Low Power no iOS e Mac, Economia de bateria no Android e no Windows).

### Eventos (decidido)
O fundo reage ao que acontece no app:
- **Deu certo:** fica verde.
- **Deu errado:** fica vermelho.
- **Atenção:** fica amarelo.

A cor dura cerca de 2,4 s e volta. Nas bolhas, quem muda de cor são os raios de sol.

### Clima e hora (fora da versão final)
Ficou de fora. Era um modo em que:
- o tema ia do claro ao escuro seguindo o sol de verdade, as nuvens e a temperatura;
- a lava esquentava e o vento entortava as bolhas;
- o LCD desenhava uma cena em pixel art pra cada hora, com estações e datas;
- a previsão vinha do Open-Meteo.

Está tudo guardado como uma nota grande no código das páginas (`<script type="text/plain" id="nota-clima-e-hora">`), com a explicação, o código inteiro e o jeito de voltar com ele.

---

## 7. Som, vibração e tokens

- **Som:** cristalino, desligado por padrão (menos a notificação). Toca no switch, no sucesso, no erro e na notificação.
- **Vibração:** leve no switch, no sucesso e no erro.
- **Tokens:**
  - ficam num JSON no formato estável 2025.10 do W3C Design Tokens Community Group (`site/tokens/maktub.tokens.json`), conferido no build por `npm run tokens:check`;
  - geram CSS, Tailwind, Swift, Kotlin, Rust e JSON;
  - o FigCraft só espelha esse JSON;
  - versionamento semântico, começando na 0.1.

---

## 8. O que ainda falta

- **Clique de teclado** no Prompt (ideia).
- **Ainda não exportado:** os tokens pra JSON, o FigCraft e o código das plataformas.

---

## 9. Briefing: ícones de app

> **Mudança de rumo (dez/2026):** o dono pediu os ícones de app no estilo **glossy/skeuomórfico** (Aqua, iOS 6, Web 2.0), com brilho em arco, bisel, orbes e objetos 3D. Isso troca o "nada de reflexo brilhante" da 9.2. O motor fica em [`skills/maktub-app-icon/`](skills/maktub-app-icon/SKILL.md), que é um fork da skill logo-design: o glifo plano vira o kit de todas as plataformas. O resto desta seção (camadas, cores do Catppuccin e entregas por plataforma) continua valendo onde não conflita.

> Esta seção é a **proposta** de como o ícone de app funciona no Maktub. A base vem da resposta 25: "vidro Terminal com borda na cor principal, no lugar do vidro brilhante dos anos 2000". O resto precisa ser validado com o dono antes de virar regra.

### 9.1 A ideia
O ícone é uma **plaquinha de vidro Terminal** em cima de um **fundo vivo congelado**, com um **símbolo** no meio. Ele precisa parecer da mesma família da interface: sóbrio na frente e vivo atrás.

### 9.2 As três camadas
1. **Fundo**
   - um quadro parado de um dos fundos vivos (lava ou bolhas com raios de sol) ou as linhas de CRT do LCD;
   - ou um degradê da `base` da paleta pra `base` escurecida.
   - Pintado com a **cor do fundo** do app, que é diferente em cada app (seção 9.5).
2. **Placa de vidro**
   - um quadrado de cantos suaves, um pouco menor que o ícone;
   - fundo `surf` a 80–88%, com blur leve se a plataforma deixar;
   - **borda de 1 px na cor principal a 50%**, mais um brilho suave em volta;
   - linhas de CRT bem fracas (4%), opcionais;
   - nada de reflexo brilhante.
3. **Símbolo**
   - de preferência um glifo do **Phosphor** ou desenhado no mesmo estilo: traço uniforme, pontas arredondadas e grade de 256;
   - cor `ink`, ou a cor principal sobre placa escura;
   - quando fizer sentido, preenchido (lembrando a regra "selecionado = preenchido");
   - o peso segue a lógica da equação da seção 4. Em ícone grande o traço tende ao regular ou leve, e em ícone pequeno (16–32 px) tende ao negrito.

### 9.3 Regras de forma
- **Grade:** 1024 × 1024 de arte, com margem de segurança de ~10% pra máscara de cada plataforma.
- **Placa de vidro:** ~76% do ícone, centralizada. Raio da placa = raio do ícone − margem (a regra de cantos dentro de cantos).
- **Símbolo:** ~50% da placa, alinhado ao centro óptico.
- **Contraste:** símbolo contra placa com pelo menos 4,5:1, conferido nos 4 sabores do Catppuccin.
- **Legível a 16 px:** a 16 e 32 px, tire as linhas de CRT e o fundo detalhado. Fica placa e símbolo.

### 9.4 Variações por plataforma

| Plataforma | O que entregar |
|---|---|
| iOS / iPadOS | Ícone de 1024 sem máscara (o sistema arredonda). Versões **clara**, **escura** e **tingida** (iOS 18+). Na escura, o fundo vem do Mocha. Na tingida, só o símbolo em tons de cinza. |
| macOS | Ícone na grade do macOS com o próprio formato arredondado e sombra leve. A placa de vidro pode ser o próprio formato. |
| Android | **Ícone adaptativo:** fundo (camada de trás) + placa e símbolo (camada da frente), 108 dp com área segura de 66 dp. Também a versão **monocromática** (só o símbolo) pros ícones temáticos. |
| Windows | Tamanhos de 16 a 256 px no .ico, com versões simplificadas pros pequenos. Fundo transparente fora da placa, se ficar melhor no Start. |
| Web | Favicon em SVG (16/32 só com o símbolo), apple-touch-icon de 180, ícones PWA de 192 e 512 com versão *maskable*. |

### 9.5 Cor de cada app
- Cada app escolhe **uma cor principal** dos 14 tons do Catppuccin. Essa cor vai na borda da placa e, se for o caso, no símbolo.
- Cada app pode ter também **uma cor do fundo**, que pinta o fundo vivo congelado. Assim, apps diferentes ficam fáceis de distinguir e continuam da mesma família.
- **Versão clara:** usa os tons do Latte. **Versão escura:** os do Mocha.

### 9.6 Ícone do próprio Maktub
Ainda não existe. Sugestões pra explorar:
- um prompt `>_` sobre a placa;
- uma bolha de sabão;
- uma gota de lava;
- uma letra "M" desenhada no traço do Phosphor.

Fundo e cor seguindo o Catppuccin Mocha (cor principal Mauve `#CBA6F7`).

### 9.7 Como entregar
- **Arte-fonte:** no FigCraft (está conectado ao projeto) ou em SVG, com camadas separadas: fundo, placa e símbolo.
- **Variações:** cada uma vira um componente/variante (`Tema=Claro`, `Tema=Escuro`, `Tema=Tingido`, `Tamanho=16…1024`).
- **Cores:** sempre pelos tokens da paleta (`accent`, `surf`, `ink`, `base`), nunca hex solto. Assim o ícone acompanha se a paleta mudar.
- **Validação:** antes de fechar, teste a 16 px, em uma cor só, invertido e ao lado dos ícones do sistema.

### 9.8 Perguntas pra fechar com o dono
1. O fundo do ícone usa o fundo vivo congelado ou um degradê simples?
2. O símbolo fica na cor `ink` ou na cor principal?
3. Usamos glifos do Phosphor ou desenhamos símbolos próprios no mesmo estilo?
4. As linhas de CRT entram nos tamanhos grandes ou saem de vez?
5. Qual é o símbolo do próprio Maktub?
