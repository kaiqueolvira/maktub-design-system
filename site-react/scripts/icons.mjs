// Junta só os ícones Phosphor que o site usa, nos 5 pesos, num módulo pequeno (src/generated/icons.js).
// Antes o site carregava as 5 fontes inteiras do Phosphor (uns 420 KB de CSS por página).
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const A = "node_modules/@phosphor-icons/core/assets";
const W = { thin: "-thin", light: "-light", regular: "", bold: "-bold", fill: "-fill" };
const files = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? files(p) : /\.(jsx?|mdx|tsx?)$/.test(f) ? [p] : []; });
const RX = [
  /data-ic=["'`]([a-z0-9-]+)["'`]/g,        // <i data-ic="casa">
  /data-ic=\{["'`]([a-z0-9-]+)["'`]\}/g,
  /\bic:\s*["']([a-z0-9-]+)["']/g,          // { ic: "rocket-launch" }
  /\bname=["']([a-z0-9-]+)["']/g,           // <Ic name="x" />
  /\[\s*["']([a-z0-9-]+)["']\s*,\s*["'][^"']+["']\s*\]/g, // ["device-mobile", "iPhone"]
  /ic\(["']([a-z0-9-]+)["']/g,              // ic("x") em JS
];
const used = new Set(["check-circle", "x-circle", "copy", "warning", "info", "caret-down", "x"]);
for (const f of files("src")) {
  if (f.includes("generated")) continue;
  const s = readFileSync(f, "utf8");
  for (const rx of RX) for (const m of s.matchAll(rx)) used.add(m[1]);
}
const out = {}, missing = [];
for (const n of [...used].sort()) {
  if (!existsSync(join(A, "regular", n + ".svg"))) { missing.push(n); continue; }
  out[n] = Object.fromEntries(Object.entries(W).map(([w, suf]) => {
    const svg = readFileSync(join(A, w, n + suf + ".svg"), "utf8");
    return [w, svg.replace(/^.*?<svg[^>]*>/s, "").replace(/<\/svg>\s*$/, "")];
  }));
}
mkdirSync("src/generated", { recursive: true });
writeFileSync("src/generated/icons.js", "// Gerado por scripts/icons.mjs. Não edite à mão.\nexport default " + JSON.stringify(out) + ";\n");
console.log(`ícones: ${Object.keys(out).length} (${(JSON.stringify(out).length / 1024).toFixed(0)} KB)` + (missing.length ? ` · ignorados: ${missing.join(", ")}` : ""));
