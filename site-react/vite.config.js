import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import mdx from "@mdx-js/rollup";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import remarkGfm from "remark-gfm";
import rehypeShiki from "@shikijs/rehype";
import rehypeHtmlReact from "./scripts/rehype-html-react.mjs";
import { PRE_CLASS } from "./src/lib/highlight.js";

export default defineConfig({
  plugins: [
    {
      enforce: "pre",
      ...mdx({
        providerImportSource: "/src/mdx-components.jsx",
        remarkPlugins: [remarkFrontmatter, [remarkMdxFrontmatter, { name: "frontmatter" }], remarkGfm],
        // código colorido com Catppuccin: Mocha no escuro, Latte no claro (o site.css troca as variáveis)
        rehypePlugins: [rehypeHtmlReact, [rehypeShiki, { themes: { light: "catppuccin-latte", dark: "catppuccin-mocha" }, defaultColor: false, addLanguageClass: true, transformers: [PRE_CLASS] }]],
      }),
    },
    react({ include: /\.(jsx|js|mdx)$/ }),
  ],
  // pré-empacota tudo no início, pra o servidor não recarregar a página quando acha uma linguagem nova
  optimizeDeps: {
    include: ["react", "react-dom/client", "react-router", "shiki/core", "shiki/engine/javascript",
      ...["swift", "kotlin", "rust", "html", "css", "javascript", "typescript", "tsx", "json", "bash", "astro"].map((l) => `shiki/langs/${l}.mjs`),
      "shiki/themes/catppuccin-latte.mjs", "shiki/themes/catppuccin-mocha.mjs"],
  },
  build: { target: "es2022", chunkSizeWarningLimit: 900 },
});
