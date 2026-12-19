# Site do Maktub em React

O mesmo site do `../site` (Astro), refeito em Vite + React pra ser rápido.

```powershell
npm --prefix site-react run dev      # http://localhost:4330
npm --prefix site-react run build    # gera dist/ (uma cópia do index.html por rota)
npm --prefix site-react run sync     # traz as mudanças feitas em ../site
```

## Por que ficou mais rápido

- **Uma página só.** A barra, o painel de tema, o Prompt, as fontes e o WebGL da lava ficam montados; ao trocar de página só o conteúdo muda (com a mola da troca de tela). No Astro cada clique recarregava tudo.
- **Ícones.** Só os ícones Phosphor que o site usa, nos 5 pesos, como SVG (`scripts/icons.mjs` → `src/generated/icons.js`). Antes cada página trazia as 5 fontes inteiras, uns 420 KB de CSS.
- **Páginas sob demanda.** Cada página MDX é um pedaço separado, baixado ao abrir (ou quando o mouse passa no link).
- **Código colorido sob demanda.** O Shiki carrega só as linguagens que aparecem, e só quando o bloco entra na tela.

## Como as peças se ligam

- `src/App.jsx`: rotas, links que trocam sem recarregar, título, rolagem e o que roda a cada página.
- `src/scripts/`: `theme.js`, `walls.js`, `motion.js` e `sound.js` iguais aos do Astro; `ui.js` (moldura) e `icons.js` (SVG) adaptados; `page.js` faz o que o CompWire fazia.
- `scripts/rehype-html-react.mjs`: deixa as páginas MDX escreverem HTML comum (`class`, `style="..."`, `onclick`, `<script>`) e traduz pro React ao compilar. Assim as páginas são as mesmas do Astro.
- Escolhedor, Exportar tokens e Criador de paleta (`*.tsx`) usam a marcação que o Astro gerava (`*.html.js`) e o script original.

Enquanto as outras sessões ainda mexem no `../site`, rode `npm run sync`: ele copia estilos, dados, tokens e páginas, e avisa quando um componente portado à mão mudou no Astro.
