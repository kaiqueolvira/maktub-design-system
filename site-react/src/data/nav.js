// Mapa do site (docs/SITE.md, seção 2). "pronto: false" aparece na barra lateral como "em breve".
export const NAV = [
  {
    t: "Começar", ic: "rocket-launch", items: [
      { t: "Instalar", href: "/comecar/", pronto: true, d: "Pacotes pra web, iOS, Android, Windows e Mac" },
      { t: "Tokens", href: "/comecar/tokens/", pronto: true, d: "A fonte única de cores, medidas e movimento" },
      { t: "Primeiro app", href: "/comecar/primeiro-app/", pronto: true, d: "Uma tela com vidro, lista e botão, passo a passo" },
    ],
  },
  {
    t: "Fundamentos", ic: "compass", items: [
      { t: "O nome", href: "/fundamentos/nome/", pronto: true, d: "Maktub quer dizer \"está escrito\", e o sistema é isso" },
      { t: "Princípios", href: "/fundamentos/principios/", pronto: true, d: "Os seis princípios e o que o Maktub não é" },
      { t: "O porquê", href: "/fundamentos/porque/", pronto: true, d: "O motivo de cada escolha, com as fontes" },
      { t: "Cor", href: "/fundamentos/cor/", pronto: true, d: "Mocha e Latte, cor do sistema, Sky e contraste" },
      { t: "Tipografia", href: "/fundamentos/tipografia/", pronto: true, d: "Ubuntu Sans e Mono, escala e pesos" },
      { t: "Ícones", href: "/fundamentos/icones/", pronto: true, d: "Phosphor com o peso pela equação do traço" },
      { t: "Espaço e grade", href: "/fundamentos/espaco/", pronto: true, d: "Grade de 4 px e as quatro quebras de tela" },
      { t: "Cantos", href: "/fundamentos/cantos/", pronto: true, d: "6, 8 e 12 px e canto dentro de canto" },
      { t: "Vidro e materiais", href: "/fundamentos/vidro/", pronto: true, d: "Vidro Terminal em três espessuras e o sólido" },
      { t: "Movimento", href: "/fundamentos/movimento/", pronto: true, d: "Mola suave e as três durações" },
      { t: "Fundo vivo", href: "/fundamentos/fundo-vivo/", pronto: true, d: "Lava, bolhas, LCD, eventos e modo economia" },
      { t: "Som e vibração", href: "/fundamentos/som/", pronto: true, d: "Quando toca, com botões pra ouvir" },
      { t: "Acessibilidade", href: "/fundamentos/acessibilidade/", pronto: true, d: "Contraste par a par, foco e o que o sistema pede" },
    ],
  },
  {
    t: "Componentes", ic: "squares-four", items: [
      { t: "Botão", href: "/componentes/botao/", pronto: true, d: "Primário gel leve, secundário, vidro, fantasma e perigo" },
      { t: "Botão de ícone", href: "/componentes/botao-icone/", pronto: true, d: "Só o ícone, com nome e dica" },
      { t: "Grupo de botões", href: "/componentes/grupo/", pronto: true, d: "Segmentado pra escolher, colado pra agir" },
      { t: "Campo de texto", href: "/componentes/campo/", pronto: true, d: "Rótulo, ajuda, erro e a versão de terminal" },
      { t: "Área de texto", href: "/componentes/area-texto/", pronto: true, d: "Texto longo que cresce com a escrita" },
      { t: "Busca", href: "/componentes/busca/", pronto: true, d: "Filtrar a tela ou abrir o Prompt" },
      { t: "Seleção", href: "/componentes/selecao/", pronto: true, d: "Uma opção entre muitas, com o seletor nativo" },
      { t: "Checkbox", href: "/componentes/checkbox/", pronto: true, d: "Checkbox e rádio" },
      { t: "Switch", href: "/componentes/switch/", pronto: true, d: "Liga e desliga na hora" },
      { t: "Slider", href: "/componentes/slider/", pronto: true, d: "Um valor num intervalo, arrastando" },
      { t: "Barra superior", href: "/componentes/barra-superior/", pronto: true, d: "Título, voltar e até três ações em vidro" },
      { t: "Barra lateral", href: "/componentes/barra-lateral/", pronto: true, d: "A navegação do computador, recolhível" },
      { t: "Abas", href: "/componentes/abas/", pronto: true, d: "Visões do mesmo conteúdo" },
      { t: "Barra de abas", href: "/componentes/barra-abas/", pronto: true, d: "A navegação do celular, embaixo" },
      { t: "Trilha", href: "/componentes/trilha/", pronto: true, d: "Onde você está numa hierarquia funda" },
      { t: "Card", href: "/componentes/card/", pronto: true, d: "Uma coisa só, numa superfície sólida" },
      { t: "Lista", href: "/componentes/lista/", pronto: true, d: "Navegação, ajustes e resultados" },
      { t: "Tabela", href: "/componentes/tabela/", pronto: true, d: "Dados pra comparar, números em Mono" },
      { t: "Etiqueta", href: "/componentes/etiqueta/", pronto: true, d: "Classificar e marcar situação" },
      { t: "Avatar", href: "/componentes/avatar/", pronto: true, d: "Foto ou iniciais com cor fixa" },
      { t: "Bloco de código", href: "/componentes/codigo/", pronto: true, d: "Código pra ler e copiar" },
      { t: "Diagrama", href: "/componentes/diagrama/", pronto: true, d: "Arrastar, zoom e minimapa" },
      { t: "Toast", href: "/componentes/toast/", pronto: true, d: "Aviso em vidro que mexe no fundo" },
      { t: "Alerta", href: "/componentes/alerta/", pronto: true, d: "Mensagem que fica até resolver" },
      { t: "Diálogo", href: "/componentes/dialogo/", pronto: true, d: "Para tudo e pede uma decisão" },
      { t: "Tooltip", href: "/componentes/tooltip/", pronto: true, d: "Dica curta no mouse e no teclado" },
      { t: "Carregamento", href: "/componentes/carregamento/", pronto: true, d: "Spinner braille e esqueleto" },
      { t: "Progresso", href: "/componentes/progresso/", pronto: true, d: "Quanto falta, em blocos" },
      { t: "Prompt", href: "/componentes/prompt/", pronto: true, d: "O Ctrl K com cara de terminal" },
      { t: "Barra de status", href: "/componentes/barra-status/", pronto: true, d: "A faixa de status estilo vim" },
      { t: "Bloco de terminal", href: "/componentes/terminal/", pronto: true, d: "Comandos e respostas em vidro" },
    ],
  },
  {
    t: "Padrões", ic: "puzzle-piece", items: [
      { t: "Formulário", href: "/padroes/formulario/", pronto: true, d: "Uma coluna, rótulo em cima, um primário" },
      { t: "Vazio, erro e carregando", href: "/padroes/estados/", pronto: true, d: "Os outros três jeitos de uma tela estar" },
      { t: "Confirmação", href: "/padroes/confirmacao/", pronto: true, d: "Perguntar só quando não tem volta" },
      { t: "Navegação", href: "/padroes/navegacao/", pronto: true, d: "Barra lateral no computador, abas no celular" },
      { t: "Busca com Prompt", href: "/padroes/busca/", pronto: true, d: "Uma busca só pra páginas, coisas e ações" },
      { t: "Notificações e eventos", href: "/padroes/notificacoes/", pronto: true, d: "Fundo, toast, notificação e modo economia" },
    ],
  },
  {
    t: "Plataformas", ic: "devices", items: [
      { t: "iPhone e iPad", href: "/plataformas/ios/", pronto: true, d: "SwiftUI, Liquid Glass onde obriga e sempre Sky" },
      { t: "Mac", href: "/plataformas/mac/", pronto: true, d: "Barra de menus, ⌘K e a cor de destaque do Mac" },
      { t: "Android", href: "/plataformas/android/", pronto: true, d: "Compose, Material You e voltar preditivo" },
      { t: "Windows", href: "/plataformas/windows/", pronto: true, d: "Rust com Slint, Mica e a cor de destaque" },
      { t: "Web", href: "/plataformas/web/", pronto: true, d: "Web Components, AccentColor e modo economia" },
    ],
  },
  {
    t: "Ferramentas", ic: "wrench", items: [
      { t: "Exportar tokens", href: "/ferramentas/tokens/", pronto: true, d: "JSON, CSS, Tailwind, Swift, Kotlin e Rust" },
      { t: "Escolhedor de tema", href: "/ferramentas/escolhedor/", pronto: true, d: "Monta o tema numa tela de app de verdade" },
      { t: "Criador de paleta", href: "/ferramentas/paleta/", pronto: true, d: "Três cores viram uma paleta inteira" },
    ],
  },
  {
    t: "Sobre", ic: "info", items: [
      { t: "Novidades", href: "/novidades/", pronto: true, d: "O que mudou em cada versão e o que vem por aí" },
      { t: "Recursos", href: "/recursos/", pronto: true, d: "Kit de design, marca e ícone de app pra baixar" },
      { t: "Agradecimentos", href: "/agradecimentos/", pronto: true, d: "Os projetos abertos e as ideias que o Maktub usa" },
      { t: "Privacidade", href: "/privacidade/", pronto: true, d: "O que o site guarda: só as suas escolhas, no seu navegador" },
    ],
  },
];
export const PAGES = NAV.flatMap((s) => s.items.map((i) => ({ ...i, sec: s.t })));
export const READY = PAGES.filter((p) => p.pronto);
