# Maktub

Design system autoral para iPhone, iPad, Mac, Android, Windows (Rust/Slint) e web.
Sóbrio na interface, vivo no fundo: vidro com alma de terminal na frente, lava lamp atrás.

## O que tem aqui

| Pasta | O que é |
|---|---|
| [`MAKTUB.md`](MAKTUB.md) | A especificação: tudo o que foi decidido e por quê |
| [`site-react/`](site-react/) | O site publicado (Vite + React). É ele que vai pro Cloudflare Pages |
| [`site/`](site/) | O mesmo site em Astro, onde as páginas são escritas. `npm --prefix site-react run sync` leva as mudanças pro React |
| [`pacotes/`](pacotes/) | Pacotes publicáveis (`@maktub-ds/tokens`) |
| [`logo/`](logo/) | Logo, favicon e kit de ícone de app (iOS, macOS, Android, Windows e web) |
| [`figcraft/`](figcraft/) | O kit no FigCraft e a régua de 0 a 100 ([`CRITERIOS.md`](figcraft/CRITERIOS.md)) |
| [`skills/`](skills/) | Skills do Claude: `maktubar` (aplica o Maktub em qualquer app) e `maktub-app-icon` (ícones glossy) |
| [`docs/`](docs/) | Planejamento do site ([`SITE.md`](docs/SITE.md)) e a pesquisa sobre o nome |
| [`prototipos/`](prototipos/) | Páginas soltas usadas pra decidir (amostra, escolhas e respostas) |

## Rodar o site

```powershell
npm --prefix site-react install
npm --prefix site-react run dev      # http://localhost:4330
npm --prefix site-react run build    # gera site-react/dist
```

## Publicação

O Cloudflare Pages compila o `site-react/` a cada push na `main` (configuração em [`wrangler.toml`](wrangler.toml)):

- **Comando de build:** `npm ci --prefix site-react && npm --prefix site-react run build`
- **Pasta de saída:** `site-react/dist`
- **Node:** 22 (arquivo `.node-version`)

## Contato

[contact@kaiqueoli.com](mailto:contact@kaiqueoli.com)
