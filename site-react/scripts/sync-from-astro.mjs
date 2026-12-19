// Enquanto o site em Astro (../site) ainda é onde as outras sessões mexem, isto traz as mudanças pra cá.
// Copia o que é igual nos dois (estilos, dados, tokens, páginas MDX) e avisa o que precisa de porte à mão.
// Uso: npm run sync
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, existsSync, copyFileSync } from "node:fs";
import { join, dirname } from "node:path";

const A = "../site";
const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const same = (a, b) => existsSync(b) && readFileSync(a).equals(readFileSync(b));
let changed = [];
const copy = (from, to) => { if (same(from, to)) return; mkdirSync(dirname(to), { recursive: true }); copyFileSync(from, to); changed.push(to); };

// iguais nos dois sites
for (const f of ["src/styles/maktub.css", "src/styles/site.css", "scripts/tokens.mjs", "src/scripts/theme.js", "src/scripts/sound.js", "src/scripts/motion.js", "src/scripts/diagram.js", "src/scripts/g2.js", "src/scripts/toc.js", "src/scripts/logo.js", "src/i18n.js"]) copy(join(A, f), f);
for (const d of ["src/data", "src/lib", "tokens"]) for (const f of walk(join(A, d))) copy(f, f.slice(A.length + 1));
// arquivos pra baixar da página Recursos (o site em Astro gera com npm run recursos; ficam fora do git)
if (existsSync(join(A, "public/recursos"))) for (const f of walk(join(A, "public/recursos"))) copy(f, f.slice(A.length + 1));

// páginas: tira o layout do Astro e troca os componentes .astro pelos .jsx/.tsx daqui
const TSX = new Set(["ThemeChooser", "TokenExport", "PaletteMaker"]);
for (const f of walk(join(A, "src/pages")).filter((f) => f.endsWith(".mdx"))) {
  const to = f.slice(A.length + 1);
  const out = readFileSync(f, "utf8")
    .replace(/^layout: .*\r?\n/m, "")
    .replace(/^(import (\w+) from ".*\/components\/)\2\.astro";/gm, (_, a, n) => `${a}${n}.${TSX.has(n) ? "tsx" : "jsx"}";`)
    .replace('import { Code } from "astro:components";', () => `import Code from "${"../".repeat(to.split(/[\\/]/).length - 2)}components/Code.jsx";`);
  if (!existsSync(to) || readFileSync(to, "utf8") !== out) { mkdirSync(dirname(to), { recursive: true }); writeFileSync(to, out); changed.push(to); }
  const imp = [...out.matchAll(/components\/(\w+)\.(jsx|tsx)"/g)].map((m) => m[1] + "." + m[2]).filter((c) => !existsSync("src/components/" + c));
  if (imp.length) console.warn(`  ${to}: precisa portar ${imp.join(", ")}`);
}
// o que é porte à mão: avisa quando o original mudou depois do porte
const MANUAL = { "src/components/TopBar.astro": "src/components/TopBar.jsx", "src/components/StatusBar.astro": "src/components/StatusBar.jsx", "src/components/Prompt.astro": "src/components/Prompt.jsx", "src/layouts/Docs.astro": "src/components/Docs.jsx", "src/layouts/Base.astro": "index.html", "src/pages/index.astro": "src/Home.jsx", "src/pages/en/index.astro": "src/HomeEn.jsx", "src/scripts/ui.js": "src/scripts/ui.js", "src/scripts/walls.js": "src/scripts/walls.js", "src/scripts/icons.js": "src/scripts/icons.js", "src/components/ThemeMock.astro": "src/components/ThemeChooser.html.js" };
for (const c of readdirSync(join(A, "src/components")).filter((f) => f.endsWith(".astro"))) MANUAL["src/components/" + c] ??= "src/components/" + c.replace(".astro", ".jsx");
for (const [a, r] of Object.entries(MANUAL)) {
  const pa = join(A, a), alt = r.replace(/\.jsx$/, ".tsx");
  const pr = existsSync(r) ? r : existsSync(alt) ? alt : null;
  if (!existsSync(pa)) continue;
  if (!pr) { console.warn(`  novo no Astro, sem porte: ${a}`); continue; }
  if (statSync(pa).mtimeMs > statSync(pr).mtimeMs) console.warn(`  mudou no Astro depois do porte: ${a} → confira ${pr}`);
}
console.log(changed.length ? `sync: ${changed.length} arquivo(s)\n  ` + changed.join("\n  ") : "sync: nada mudou");
