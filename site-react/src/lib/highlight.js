// Cores de código na hora, com o motor de regex em JavaScript (sem wasm).
// O núcleo e os dois temas carregam no primeiro bloco de código; cada linguagem só quando aparece numa página.
let hl;
const LANG = {
  swift: () => import("shiki/langs/swift.mjs"), kotlin: () => import("shiki/langs/kotlin.mjs"), rust: () => import("shiki/langs/rust.mjs"),
  html: () => import("shiki/langs/html.mjs"), css: () => import("shiki/langs/css.mjs"), javascript: () => import("shiki/langs/javascript.mjs"),
  typescript: () => import("shiki/langs/typescript.mjs"), tsx: () => import("shiki/langs/tsx.mjs"), json: () => import("shiki/langs/json.mjs"),
  bash: () => import("shiki/langs/bash.mjs"), astro: () => import("shiki/langs/astro.mjs"),
};
const ALIAS = { js: "javascript", ts: "typescript", sh: "bash" };
const core = () => (hl ??= (async () => {
  const [{ createHighlighterCore }, { createJavaScriptRegexEngine }] = await Promise.all([import("shiki/core"), import("shiki/engine/javascript")]);
  return createHighlighterCore({ engine: createJavaScriptRegexEngine(), themes: [import("shiki/themes/catppuccin-latte.mjs"), import("shiki/themes/catppuccin-mocha.mjs")], langs: [] });
})());
const loading = {};
export const PRE_CLASS = { name: "mk-pre", pre(n) { this.addClassToHast(n, "astro-code"); } };
export async function toHtml(code, lang) {
  const h = await core();
  const l = ALIAS[lang] || lang;
  if (!LANG[l]) return null;
  if (!h.getLoadedLanguages().includes(l)) await (loading[l] ??= LANG[l]().then((m) => h.loadLanguage(m.default)));
  return h.codeToHtml(code, { lang: l, themes: { light: "catppuccin-latte", dark: "catppuccin-mocha" }, defaultColor: false, transformers: [PRE_CLASS] });
}
