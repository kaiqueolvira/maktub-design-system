// Geradores dos formatos do Maktub. Usados no build (scripts/tokens.mjs) e na página Exportar tokens.
// Entrada: os tokens W3C (T) e uma seleção { palettes: { id: paleta }, name }.
// Cada paleta: { n, sc, bg, surf, surf2, ink, mute, accent, on, acc2, acc3, base, line, ok, err, warn }.

export const COLOR_KEYS = ["bg", "surf", "surf2", "ink", "mute", "accent", "on", "acc2", "acc3", "base", "line", "ok", "err", "warn"];
export const FORMATS = [
  { id: "json", label: "JSON", ext: "tokens.json", lang: "json" },
  { id: "css", label: "CSS", ext: "css", lang: "css" },
  { id: "tailwind", label: "Tailwind", ext: "tailwind.css", lang: "css" },
  { id: "swift", label: "Swift", ext: "swift", lang: "swift" },
  { id: "kotlin", label: "Kotlin", ext: "kt", lang: "kotlin" },
  { id: "rust", label: "Rust", ext: "rs", lang: "rust" },
];

const v = (t) => t.$value;
const entries = (o) => Object.entries(o).filter(([k]) => !k.startsWith("$"));
const camel = (s) => s.replace(/[-_ ]+(.)/g, (_, c) => c.toUpperCase());
const pascal = (s) => { const c = camel(s); return c[0].toUpperCase() + c.slice(1); };
const snakeUp = (s) => s.replace(/[- ]+/g, "_").toUpperCase();
const ms = (d) => parseFloat(d);
const pxn = (d) => parseFloat(d);

/* "#RRGGBB" ou "rgba(r,g,b,a)" → [r, g, b, a] com 0–255 e a de 0 a 1 */
export function rgba(c) {
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (m) { const p = m[1].split(/[ ,/]+/).map(parseFloat); return [p[0], p[1], p[2], p[3] ?? 1]; }
  const h = c.replace("#", "");
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), 1];
}
const hex2 = (n) => Math.round(n).toString(16).padStart(2, "0").toUpperCase();
const argb = (c) => { const [r, g, b, a] = rgba(c); return `0x${hex2(a * 255)}${hex2(r)}${hex2(g)}${hex2(b)}`; };
const header = (T, name, cmt) => `${cmt} Maktub ${v(T.meta.version)}${name ? ` · ${name}` : ""}: gerado a partir de maktub.tokens.json. Não edite à mão.`;

/* o modo automático: uma paleta escura e uma clara viram o par que segue o sistema */
function pair(pals) {
  const ids = Object.keys(pals);
  const dark = ids.find((i) => pals[i].sc === "dark"), light = ids.find((i) => pals[i].sc === "light");
  return ids.length === 2 && dark && light ? { dark, light } : null;
}

function json(T, sel) {
  const out = { $description: T.$description, meta: T.meta, palette: {} };
  for (const [id, p] of Object.entries(sel.palettes)) {
    out.palette[id] = { $description: p.n, $extensions: { "mk.scheme": p.sc } };
    for (const k of COLOR_KEYS) out.palette[id][k] = { $type: "color", $value: p[k] };
  }
  for (const k of ["font", "type", "space", "breakpoint", "radius", "duration", "easing", "glass", "touch", "contrast", "icon"]) if (T[k]) out[k] = T[k];
  return JSON.stringify(out, null, 2) + "\n";
}

function staticCss(T, pre = "") {
  const font = (f) => v(f).map((x) => (x.includes(" ") ? `"${x}"` : x)).join(", ");
  return [
    `  --${pre}sans: ${font(T.font.sans)};`,
    `  --${pre}mono: ${font(T.font.mono)};`,
    ...entries(T.space).map(([k, t]) => `  --${pre}space-${k}: ${v(t)};`),
    `  --${pre}rs: ${v(T.radius.s)};`, `  --${pre}r: ${v(T.radius.m)};`, `  --${pre}rb: ${v(T.radius.l)};`,
    ...entries(T.duration).map(([k, t]) => `  --${pre}dur-${k}: ${v(t)};`),
    ...entries(T.easing).map(([k, t]) => `  --${pre}ease-${k}: cubic-bezier(${v(t).join(", ")});`),
  ].join("\n");
}
const palCss = (p, pre = "", ind = "  ") => COLOR_KEYS.map((k) => `${ind}--${pre}${k}: ${p[k]};`).join("\n");

function css(T, sel) {
  const pr = pair(sel.palettes), ids = Object.keys(sel.palettes);
  let out = `/* ${header(T, sel.name, "").trim()} */\n:root {\n${staticCss(T)}\n}\n`;
  if (pr) {
    out += `/* automático: ${sel.palettes[pr.dark].n} no escuro, ${sel.palettes[pr.light].n} no claro */\n`;
    out += `:root {\n  color-scheme: dark;\n${palCss(sel.palettes[pr.dark])}\n}\n`;
    out += `@media (prefers-color-scheme: light) {\n  :root {\n    color-scheme: light;\n${palCss(sel.palettes[pr.light], "", "    ")}\n  }\n}\n`;
  } else {
    ids.forEach((id, i) => {
      const p = sel.palettes[id];
      out += `/* ${p.n} */\n${i === 0 ? ":root, " : ""}[data-mk-theme="${id}"] {\n  color-scheme: ${p.sc};\n${palCss(p)}\n}\n`;
    });
  }
  return out;
}

function tailwind(T, sel) {
  const pr = pair(sel.palettes), ids = Object.keys(sel.palettes);
  const first = sel.palettes[pr ? pr.dark : ids[0]];
  let out = `/* ${header(T, sel.name, "").trim()} */\n/* Tailwind 4: @import "tailwindcss"; e depois este arquivo. Classes: bg-mk-bg, text-mk-ink, rounded-mk, ... */\n@theme {\n`;
  out += COLOR_KEYS.map((k) => `  --color-mk-${k}: ${first[k]};`).join("\n") + "\n";
  out += `  --font-mk: ${v(T.font.sans).map((x) => (x.includes(" ") ? `"${x}"` : x)).join(", ")};\n`;
  out += `  --font-mk-mono: ${v(T.font.mono).map((x) => (x.includes(" ") ? `"${x}"` : x)).join(", ")};\n`;
  out += `  --radius-mk-s: ${v(T.radius.s)};\n  --radius-mk: ${v(T.radius.m)};\n  --radius-mk-l: ${v(T.radius.l)};\n`;
  out += `  --ease-mk-spring: cubic-bezier(${v(T.easing.spring).join(", ")});\n  --spacing: 4px;\n}\n`;
  if (pr) out += `@media (prefers-color-scheme: light) {\n  :root {\n${COLOR_KEYS.map((k) => `    --color-mk-${k}: ${sel.palettes[pr.light][k]};`).join("\n")}\n  }\n}\n`;
  else ids.slice(1).forEach((id) => { out += `[data-mk-theme="${id}"] {\n${COLOR_KEYS.map((k) => `  --color-mk-${k}: ${sel.palettes[id][k]};`).join("\n")}\n}\n`; });
  return out;
}

function swift(T, sel) {
  const pr = pair(sel.palettes);
  const col = (c) => { const [r, g, b, a] = rgba(c); return `Color(red: ${(r / 255).toFixed(3)}, green: ${(g / 255).toFixed(3)}, blue: ${(b / 255).toFixed(3)}${a < 1 ? `, opacity: ${a}` : ""})`; };
  let out = `${header(T, sel.name, "//")}\nimport SwiftUI\n\npublic struct MkPalette: Sendable {\n${COLOR_KEYS.map((k) => `    public let ${k}: Color`).join("\n")}\n}\n\npublic enum Mk {\n`;
  for (const [id, p] of Object.entries(sel.palettes)) {
    out += `    /// ${p.n}\n    public static let ${camel(id)} = MkPalette(\n${COLOR_KEYS.map((k) => `        ${k}: ${col(p[k])}`).join(",\n")}\n    )\n`;
  }
  if (pr) out += `    /// automático: segue o tema do sistema\n    public static func palette(for scheme: ColorScheme) -> MkPalette { scheme == .dark ? ${camel(pr.dark)} : ${camel(pr.light)} }\n`;
  out += `\n    public enum space {\n${entries(T.space).map(([k, t]) => `        public static let s${k}: CGFloat = ${pxn(v(t))}`).join("\n")}\n    }\n`;
  out += `    public enum radius {\n        public static let s: CGFloat = ${pxn(v(T.radius.s))}\n        public static let m: CGFloat = ${pxn(v(T.radius.m))}\n        public static let l: CGFloat = ${pxn(v(T.radius.l))}\n    }\n`;
  out += `    /// mola suave: ${v(T.duration.default)}\n    public static let spring = Animation.spring(duration: ${ms(v(T.duration.default)) / 1000}, bounce: 0.18)\n}\n`;
  return out;
}

function kotlin(T, sel) {
  const pr = pair(sel.palettes);
  let out = `${header(T, sel.name, "//")}\npackage dev.maktub.tokens\n\nimport androidx.compose.animation.core.CubicBezierEasing\nimport androidx.compose.ui.graphics.Color\nimport androidx.compose.ui.unit.dp\n\ndata class MkPalette(\n${COLOR_KEYS.map((k) => `    val ${k}: Color`).join(",\n")},\n)\n\nobject Mk {\n`;
  for (const [id, p] of Object.entries(sel.palettes)) {
    out += `    /** ${p.n} */\n    val ${pascal(id)} = MkPalette(\n${COLOR_KEYS.map((k) => `        ${k} = Color(${argb(p[k])})`).join(",\n")},\n    )\n`;
  }
  if (pr) out += `    /** automático: segue o tema do sistema */\n    fun palette(dark: Boolean) = if (dark) ${pascal(pr.dark)} else ${pascal(pr.light)}\n`;
  out += `\n${entries(T.space).map(([k, t]) => `    val space${k} = ${pxn(v(t))}.dp`).join("\n")}\n`;
  out += `    val radiusS = ${pxn(v(T.radius.s))}.dp\n    val radiusM = ${pxn(v(T.radius.m))}.dp\n    val radiusL = ${pxn(v(T.radius.l))}.dp\n`;
  out += `    const val durationMs = ${ms(v(T.duration.default))}\n    val spring = CubicBezierEasing(${v(T.easing.spring).map((n) => n + "f").join(", ")})\n}\n`;
  return out;
}

function rust(T, sel) {
  const pr = pair(sel.palettes);
  const col = (c) => { const [r, g, b, a] = rgba(c); return `Rgba(0x${hex2(r)}, 0x${hex2(g)}, 0x${hex2(b)}, ${Math.round(a * 255)})`; };
  let out = `${header(T, sel.name, "//")}\n\n#[derive(Clone, Copy, Debug, PartialEq)]\npub struct Rgba(pub u8, pub u8, pub u8, pub u8);\n\n#[derive(Clone, Copy, Debug)]\npub struct Palette {\n${COLOR_KEYS.map((k) => `    pub ${k}: Rgba,`).join("\n")}\n}\n\n`;
  for (const [id, p] of Object.entries(sel.palettes)) {
    out += `/// ${p.n}\npub const ${snakeUp(id)}: Palette = Palette {\n${COLOR_KEYS.map((k) => `    ${k}: ${col(p[k])},`).join("\n")}\n};\n\n`;
  }
  if (pr) out += `/// automático: segue o tema do sistema\npub fn palette(dark: bool) -> Palette { if dark { ${snakeUp(pr.dark)} } else { ${snakeUp(pr.light)} } }\n\n`;
  out += `pub mod space {\n${entries(T.space).map(([k, t]) => `    pub const S${k}: f32 = ${pxn(v(t)).toFixed(1)};`).join("\n")}\n}\n`;
  out += `pub mod radius {\n    pub const S: f32 = ${pxn(v(T.radius.s)).toFixed(1)};\n    pub const M: f32 = ${pxn(v(T.radius.m)).toFixed(1)};\n    pub const L: f32 = ${pxn(v(T.radius.l)).toFixed(1)};\n}\n`;
  out += `pub const DURATION_MS: u32 = ${ms(v(T.duration.default))};\npub const SPRING: [f32; 4] = [${v(T.easing.spring).map((n) => (Number.isInteger(n) ? n + ".0" : n)).join(", ")}];\n`;
  return out;
}

const GEN = { json, css, tailwind, swift, kotlin, rust };
export function generate(format, T, sel) { return GEN[format](T, sel); }

/* paleta W3C → objeto simples */
export function palettesFrom(T) {
  return Object.fromEntries(entries(T.palette).map(([id, p]) => [id, { n: p.$description, grp: p.$extensions["mk.group"], sc: p.$extensions["mk.scheme"], ...Object.fromEntries(COLOR_KEYS.map((k) => [k, v(p[k])])) }]));
}
