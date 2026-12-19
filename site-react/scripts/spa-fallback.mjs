// Servidor estático sem roteamento: cada rota ganha uma cópia do index.html pra abrir direto pelo link.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { PAGES } from "../src/data/nav.js";
const html = readFileSync("dist/index.html", "utf8");
for (const p of PAGES) { const d = "dist" + p.href; mkdirSync(d, { recursive: true }); writeFileSync(d + "index.html", html); }
writeFileSync("dist/404.html", html);
console.log(`rotas: ${PAGES.length}`);
