import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import mdx from "@mdx-js/rollup";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import remarkGfm from "remark-gfm";
import rehypeShiki from "@shikijs/rehype";
import rehypeHtmlReact from "./scripts/rehype-html-react.mjs";
import { PRE_CLASS } from "./src/lib/highlight.js";
import { execFile } from "node:child_process";

// no modo de desenvolvimento, uma página nova com ícone novo já ganha o desenho (refaz src/generated/icons.js)
const iconsOnSave = () => {
  let t;
  return {
    name: "mk-icons-on-save",
    apply: "serve",
    handleHotUpdate({ file }) {
      if (!/\/src\/(pages|components)\/|\/src\/(Home|App)\.jsx$/.test(file.replace(/\\/g, "/"))) return;
      clearTimeout(t);
      t = setTimeout(() => execFile(process.execPath, ["scripts/icons.mjs"], (e, out) => e ? console.error(e.message) : console.log(out.trim())), 300);
    },
  };
};

export default defineConfig({
  plugins: [
    iconsOnSave(),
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
