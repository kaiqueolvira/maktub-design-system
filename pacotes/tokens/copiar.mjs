// Copia os tokens gerados pelo site (site/public/tokens) pra dentro do pacote antes de publicar.
// O site gera esses arquivos com `npm run tokens` a partir de site/tokens/maktub.tokens.json.
import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
const DE = "../../site/public/tokens/";
const ARQ = ["maktub.css", "maktub.tailwind.css", "maktub.tokens.json", "maktub.swift", "maktub.kt", "maktub.rs"];
for (const f of ARQ) {
  if (!existsSync(DE + f)) throw new Error(`Falta ${DE + f}. Rode "npm run tokens" na pasta site antes.`);
  copyFileSync(DE + f, f);
}
// a versão do pacote acompanha a dos tokens
const v = JSON.parse(readFileSync("maktub.tokens.json", "utf8")).$extensions["mk.meta"].version;
const p = JSON.parse(readFileSync("package.json", "utf8"));
if (p.version !== v) { p.version = v; writeFileSync("package.json", JSON.stringify(p, null, 2) + "\n"); }
console.log("tokens", v, "copiados:", ARQ.join(", "));
