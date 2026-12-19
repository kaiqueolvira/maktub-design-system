# Tokens do Maktub

Cores, medidas, cantos e movimento do **Maktub**, o design system "sóbrio na interface, vivo no fundo". Tudo sai de um arquivo só, no formato estável 2025.10 do W3C Design Tokens, e vem pronto pra CSS, Tailwind, Swift, Kotlin e Rust.

```bash
npm install @maktub-ds/tokens
```

## CSS

```css
@import "@maktub-ds/tokens/maktub.css";

.card {
  background: var(--surf);
  color: var(--ink);
  border-radius: var(--r);
  corner-shape: var(--corner); /* canto contínuo G2 onde o navegador já entende */
}
```

O tema segue o sistema (`prefers-color-scheme`): Catppuccin Mocha no escuro e Latte no claro.

## Tailwind

```css
@import "tailwindcss";
@import "@maktub-ds/tokens/tailwind";
```

## JavaScript

```js
import tokens from "@maktub-ds/tokens" with { type: "json" };
```

## Swift, Kotlin e Rust

Os arquivos `maktub.swift`, `maktub.kt` e `maktub.rs` vêm no pacote (`@maktub-ds/tokens/swift`, `/kotlin` e `/rust`). Copie pro seu projeto, ou gere uma versão com outra paleta na ferramenta Exportar tokens do site.

## Regras que os tokens já trazem

- **Canto G2 em tudo que tem raio.** Onde tem `corner-shape`, os raios crescem 1,6× e o canto vira superelipse.
- **Canto de dentro = canto de fora − vão.**
- **Degradês e misturas de cor em OKLCH.**
- **Texto a 4,5:1 e ícone a 3:1** contra a superfície, em todas as paletas.

Mais no site: a documentação de cada token, os componentes e o escolhedor de tema.

## Licença

MIT. As cores vêm do Catppuccin (MIT).
