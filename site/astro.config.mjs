import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";

export default defineConfig({
  integrations: [mdx()],
  trailingSlash: "always",
  markdown: {
    // código colorido com Catppuccin: Mocha no tema escuro, Latte no claro (site.css troca as variáveis)
    shikiConfig: { themes: { light: "catppuccin-latte", dark: "catppuccin-mocha" }, defaultColor: false },
  },
});
