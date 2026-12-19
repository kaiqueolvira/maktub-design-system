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

/* Os tokens seguem o formato estável do W3C Design Tokens Community Group (2025.10): cor é
   { colorSpace, components, alpha?, hex } e medida/duração é { value, unit }. Os geradores trabalham
   com texto ("#RRGGBB", "rgba(...)", "8px", "420ms"), então val() converte na leitura. */
export function val(x) {
  if (Array.isArray(x) || x === null || typeof x !== "object") return x;
  if ("colorSpace" in x) {
    const [r, g, b] = x.components.map((c) => Math.round(c * 255)), a = x.alpha ?? 1;
    return a < 1 ? `rgba(${r},${g},${b},${a})` : (x.hex ?? `#${[r, g, b].map(hex2).join("")}`).toUpperCase();
  }
  if ("value" in x && "unit" in x) return `${x.value}${x.unit}`;
  return Object.fromEntries(Object.entries(x).map(([k, y]) => [k, val(y)]));
}
export const v = (t) => val(t.$value);
/* versão e textos do sistema ficam em $extensions, porque "string" não é um tipo do formato */
export const meta = (T) => T.$extensions["mk.meta"];
/* texto → cor no formato 2025.10 (pra exportar o JSON) */
export function colorToken(c) {
  const [r, g, b, a] = rgba(c);
  const o = { colorSpace: "srgb", components: [r, g, b].map((x) => +(x / 255).toFixed(6)) };
  if (a < 1) o.alpha = a;
  o.hex = `#${hex2(r)}${hex2(g)}${hex2(b)}`;
  return o;
}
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
/* canto contínuo (G2). Na web, onde existe corner-shape, o canto vira uma superelipse que começa
   (1 + suavização) × raio antes da quina e passa pelo mesmo ponto do círculo na diagonal; o expoente sai daí */
export function g2(T) {
  const xi = v(T.radius.smoothing), scale = 1 + xi;
  const t = 1 - (1 - Math.SQRT1_2) / scale, n = Math.log(0.5) / Math.log(t);
  const k = Math.round(Math.log2(n) * 100) / 100;
  const r = (t) => `${+(pxn(v(t)) * scale).toFixed(2)}px`;
  return { xi, scale, k, s: r(T.radius.s), m: r(T.radius.m), l: r(T.radius.l) };
}
/* o mesmo caminho G2 do Compose e do Rust, em SVG (pra desenhar e comparar) */
export function cornerPath(w, h, r, xi = 0.6) {
  const half = Math.min(w, h) / 2; r = Math.max(0, Math.min(r, half));
  xi = r > 0 ? Math.max(0, Math.min(xi, half / r - 1)) : 0;
  const rad = (x) => (x * Math.PI) / 180, p = (1 + xi) * r, arc = 90 * (1 - xi);
  const s = Math.sin(rad(arc / 2)) * r * Math.SQRT2, alpha = (90 - arc) / 2;
  const c = r * Math.tan(rad(alpha / 2)) * Math.cos(rad(45 * xi)), d = c * Math.tan(rad(45 * xi));
  const b = (p - s - c - d) / 3, a = 2 * b, f = (n) => +n.toFixed(3);
  const [A, AB, ABC, BC, C, D, S, R] = [a, a + b, a + b + c, b + c, c, d, s, r].map(f);
  return `M ${f(w - p)} 0 c ${A} 0 ${AB} 0 ${ABC} ${D} a ${R} ${R} 0 0 1 ${S} ${S} c ${D} ${C} ${D} ${BC} ${D} ${ABC} ` +
    `L ${f(w)} ${f(h - p)} c 0 ${A} 0 ${AB} ${-D} ${ABC} a ${R} ${R} 0 0 1 ${-S} ${S} c ${-C} ${D} ${-BC} ${D} ${-ABC} ${D} ` +
    `L ${f(p)} ${f(h)} c ${-A} 0 ${-AB} 0 ${-ABC} ${-D} a ${R} ${R} 0 0 1 ${-S} ${-S} c ${-D} ${-C} ${-D} ${-BC} ${-D} ${-ABC} ` +
    `L 0 ${f(p)} c 0 ${-A} 0 ${-AB} ${D} ${-ABC} a ${R} ${R} 0 0 1 ${S} ${-S} c ${C} ${-D} ${BC} ${-D} ${ABC} ${-D} Z`;
}
const header = (T, name, cmt) => `${cmt} Maktub ${meta(T).version}${name ? ` · ${name}` : ""}: gerado a partir de maktub.tokens.json. Não edite à mão.`;

/* o modo automático: uma paleta escura e uma clara viram o par que segue o sistema */
function pair(pals) {
  const ids = Object.keys(pals);
  const dark = ids.find((i) => pals[i].sc === "dark"), light = ids.find((i) => pals[i].sc === "light");
  return ids.length === 2 && dark && light ? { dark, light } : null;
}

function json(T, sel) {
  const out = { $description: T.$description, $extensions: T.$extensions, palette: {} };
  for (const [id, p] of Object.entries(sel.palettes)) {
    out.palette[id] = { $description: p.n, $extensions: { "mk.scheme": p.sc } };
    for (const k of COLOR_KEYS) out.palette[id][k] = { $type: "color", $value: colorToken(p[k]) };
  }
  for (const k of ["font", "type", "space", "breakpoint", "radius", "duration", "easing", "glass", "touch", "contrast"]) if (T[k]) out[k] = T[k];
  return JSON.stringify(out, null, 2) + "\n";
}

function staticCss(T, pre = "") {
  const font = (f) => v(f).map((x) => (x.includes(" ") ? `"${x}"` : x)).join(", ");
  return [
    `  --${pre}sans: ${font(T.font.sans)};`,
    `  --${pre}mono: ${font(T.font.mono)};`,
    ...entries(T.space).map(([k, t]) => `  --${pre}space-${k}: ${v(t)};`),
    `  --${pre}rs: ${v(T.radius.s)};`, `  --${pre}r: ${v(T.radius.m)};`, `  --${pre}rb: ${v(T.radius.l)};`, `  --${pre}g2: 1;`, `  --${pre}corner: round;`,
    ...entries(T.duration).map(([k, t]) => `  --${pre}dur-${k}: ${v(t)};`),
    ...entries(T.easing).map(([k, t]) => `  --${pre}ease-${k}: cubic-bezier(${v(t).join(", ")});`),
  ].join("\n");
}
const palCss = (p, pre = "", ind = "  ") => COLOR_KEYS.map((k) => `${ind}--${pre}${k}: ${p[k]};`).join("\n");

export const g2Css = (T, pre = "") => { const G = g2(T); return `/* canto contínuo (G2): todo elemento que usa --${pre}rs, --${pre}r ou --${pre}rb leva junto corner-shape: var(--${pre}corner).
   Pílulas e círculos também, sem exceção. Onde o navegador não tem corner-shape, o g2.js do site calcula a curva na mão. */
@supports (corner-shape: superellipse(2)) {
  :root { --${pre}g2: ${G.scale}; --${pre}rs: ${G.s}; --${pre}r: ${G.m}; --${pre}rb: ${G.l}; --${pre}corner: superellipse(${G.k}) }
}
`; };

function css(T, sel) {
  const pr = pair(sel.palettes), ids = Object.keys(sel.palettes);
  let out = `/* ${header(T, sel.name, "").trim()} */\n:root {\n${staticCss(T)}\n}\n${g2Css(T)}`;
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
  { const G = g2(T); out += `/* canto contínuo (G2): use corner-mk junto com rounded-mk (ex.: rounded-mk corner-mk). Sem corner-shape no navegador, fica o canto de círculo */\n:root { --corner-mk: round }\n@supports (corner-shape: superellipse(2)) {\n  :root { --radius-mk-s: ${G.s}; --radius-mk: ${G.m}; --radius-mk-l: ${G.l}; --corner-mk: superellipse(${G.k}) }\n}\n@utility corner-mk {\n  corner-shape: var(--corner-mk);\n}\n`; }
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
  out += `    public enum radius {\n        public static let s: CGFloat = ${pxn(v(T.radius.s))}\n        public static let m: CGFloat = ${pxn(v(T.radius.m))}\n        public static let l: CGFloat = ${pxn(v(T.radius.l))}\n        /// canto contínuo (G2) em todo lugar, como o hardware da Apple\n        public static let style: RoundedCornerStyle = .continuous\n    }\n    /// a forma padrão do Maktub: retângulo com canto contínuo (G2)\n    public static func shape(_ r: CGFloat = radius.m) -> RoundedRectangle { RoundedRectangle(cornerRadius: r, style: .continuous) }\n`;
  out += `    /// mola suave: ${v(T.duration.default)}\n    public static let spring = Animation.spring(duration: ${ms(v(T.duration.default)) / 1000}, bounce: 0.18)\n}\n`;
  return out;
}

function kotlin(T, sel) {
  const pr = pair(sel.palettes);
  let out = `${header(T, sel.name, "//")}\npackage dev.maktub.tokens\n\nimport androidx.compose.animation.core.CubicBezierEasing\nimport androidx.compose.ui.geometry.Rect\nimport androidx.compose.ui.geometry.Size\nimport androidx.compose.ui.graphics.Color\nimport androidx.compose.ui.graphics.Outline\nimport androidx.compose.ui.graphics.Path\nimport androidx.compose.ui.graphics.Shape\nimport androidx.compose.ui.unit.Density\nimport androidx.compose.ui.unit.Dp\nimport androidx.compose.ui.unit.LayoutDirection\nimport androidx.compose.ui.unit.dp\nimport kotlin.math.PI\nimport kotlin.math.cos\nimport kotlin.math.min\nimport kotlin.math.sin\nimport kotlin.math.sqrt\nimport kotlin.math.tan\n\ndata class MkPalette(\n${COLOR_KEYS.map((k) => `    val ${k}: Color`).join(",\n")},\n)\n\nobject Mk {\n`;
  for (const [id, p] of Object.entries(sel.palettes)) {
    out += `    /** ${p.n} */\n    val ${pascal(id)} = MkPalette(\n${COLOR_KEYS.map((k) => `        ${k} = Color(${argb(p[k])})`).join(",\n")},\n    )\n`;
  }
  if (pr) out += `    /** automático: segue o tema do sistema */\n    fun palette(dark: Boolean) = if (dark) ${pascal(pr.dark)} else ${pascal(pr.light)}\n`;
  out += `\n${entries(T.space).map(([k, t]) => `    val space${k} = ${pxn(v(t))}.dp`).join("\n")}\n`;
  out += `    val radiusS = ${pxn(v(T.radius.s))}.dp\n    val radiusM = ${pxn(v(T.radius.m))}.dp\n    val radiusL = ${pxn(v(T.radius.l))}.dp\n    /** suavização do canto contínuo (G2) */\n    const val cornerSmoothing = ${v(T.radius.smoothing)}f\n`;
  out += `    const val durationMs = ${ms(v(T.duration.default))}\n    val spring = CubicBezierEasing(${v(T.easing.spring).map((n) => n + "f").join(", ")})\n}\n`;
  out += KT_SHAPE;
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
  out += `pub mod radius {\n    pub const S: f32 = ${pxn(v(T.radius.s)).toFixed(1)};\n    pub const M: f32 = ${pxn(v(T.radius.m)).toFixed(1)};\n    pub const L: f32 = ${pxn(v(T.radius.l)).toFixed(1)};\n    /// suavização do canto contínuo (G2)\n    pub const SMOOTHING: f32 = ${v(T.radius.smoothing)};\n}\n`;
  out += RS_SHAPE;
  out += `pub const DURATION_MS: u32 = ${ms(v(T.duration.default))};\npub const SPRING: [f32; 4] = [${v(T.easing.spring).map((n) => (Number.isInteger(n) ? n + ".0" : n)).join(", ")}];\n`;
  return out;
}

/* forma G2 pro Compose e pro Slint: o canto de círculo vira arco menor no meio + duas curvas de Bézier
   que levam a curvatura de zero (na reta) até a do arco, como o "corner smoothing" do Figma e o .continuous da Apple */
const KT_SHAPE = `
/**
 * Canto contínuo (G2) do Maktub. Use no lugar de RoundedCornerShape:
 * Modifier.clip(MkCornerShape(Mk.radiusM)).background(cor, MkCornerShape(Mk.radiusM))
 */
class MkCornerShape(private val radius: Dp, private val smoothing: Float = Mk.cornerSmoothing) : Shape {
    override fun createOutline(size: Size, layoutDirection: LayoutDirection, density: Density): Outline {
        val w = size.width; val h = size.height; val half = min(w, h) / 2f
        val r = min(with(density) { radius.toPx() }, half)
        val xi = maxOf(0f, min(smoothing, if (r > 0f) half / r - 1f else 0f))
        val p = (1f + xi) * r
        val deg = (PI / 180).toFloat()
        val arc = 90f * (1f - xi)
        val arcLen = sin(arc / 2f * deg) * r * sqrt(2f)
        val alpha = (90f - arc) / 2f
        val c = r * tan(alpha / 2f * deg) * cos(45f * xi * deg)
        val d = c * tan(45f * xi * deg)
        val b = (p - arcLen - c - d) / 3f
        val a = 2f * b
        val path = Path().apply {
            moveTo(w - p, 0f)
            relativeCubicTo(a, 0f, a + b, 0f, a + b + c, d)
            arcTo(Rect(w - 2 * r, 0f, w, 2 * r), -45f - arc / 2f, arc, false)
            relativeCubicTo(d, c, d, b + c, d, a + b + c)
            lineTo(w, h - p)
            relativeCubicTo(0f, a, 0f, a + b, -d, a + b + c)
            arcTo(Rect(w - 2 * r, h - 2 * r, w, h), 45f - arc / 2f, arc, false)
            relativeCubicTo(-c, d, -(b + c), d, -(a + b + c), d)
            lineTo(p, h)
            relativeCubicTo(-a, 0f, -(a + b), 0f, -(a + b + c), -d)
            arcTo(Rect(0f, h - 2 * r, 2 * r, h), 135f - arc / 2f, arc, false)
            relativeCubicTo(-d, -c, -d, -(b + c), -d, -(a + b + c))
            lineTo(0f, p)
            relativeCubicTo(0f, -a, 0f, -(a + b), d, -(a + b + c))
            arcTo(Rect(0f, 0f, 2 * r, 2 * r), 225f - arc / 2f, arc, false)
            relativeCubicTo(c, -d, b + c, -d, a + b + c, -d)
            close()
        }
        return Outline.Generic(path)
    }
}
`;
const RS_SHAPE = `
/// Canto contínuo (G2) do Maktub como caminho SVG, pro \`Path { commands: ... }\` do Slint
/// ou qualquer desenho vetorial. \`w\` e \`h\` são o tamanho, \`r\` o raio (radius::M, por exemplo).
pub fn corner_path(w: f32, h: f32, r: f32) -> String {
    let half = w.min(h) / 2.0;
    let r = r.min(half).max(0.0);
    let xi = if r > 0.0 { radius::SMOOTHING.min(half / r - 1.0).max(0.0) } else { 0.0 };
    let p = (1.0 + xi) * r;
    let arc = 90.0 * (1.0 - xi);
    let s = (arc / 2.0_f32).to_radians().sin() * r * 2.0_f32.sqrt();
    let alpha = (90.0 - arc) / 2.0;
    let c = r * (alpha / 2.0_f32).to_radians().tan() * (45.0 * xi).to_radians().cos();
    let d = c * (45.0 * xi).to_radians().tan();
    let b = (p - s - c - d) / 3.0;
    let a = 2.0 * b;
    let (ab, abc, bc) = (a + b, a + b + c, b + c);
    format!(
        "M {} 0 c {a} 0 {ab} 0 {abc} {d} a {r} {r} 0 0 1 {s} {s} c {d} {c} {d} {bc} {d} {abc} \\
         L {w} {} c 0 {a} 0 {ab} {} {abc} a {r} {r} 0 0 1 {} {s} c {} {d} {} {d} {} {d} \\
         L {p} {h} c {} 0 {} 0 {} {} a {r} {r} 0 0 1 {} {} c {} {} {} {} {} {} \\
         L 0 {p} c 0 {} 0 {} {d} {} a {r} {r} 0 0 1 {s} {} c {c} {} {bc} {} {abc} {} Z",
        w - p,
        h - p, -d, -s, -c, -bc, -abc,
        -a, -ab, -abc, -d, -s, -s, -d, -c, -d, -bc, -d, -abc,
        -a, -ab, -abc, -s, -d, -d, -d
    )
}
`;

const GEN = { json, css, tailwind, swift, kotlin, rust };
export function generate(format, T, sel) { return GEN[format](T, sel); }

/* paleta W3C → objeto simples */
export function palettesFrom(T) {
  return Object.fromEntries(entries(T.palette).map(([id, p]) => [id, { n: p.$description, grp: p.$extensions["mk.group"], sc: p.$extensions["mk.scheme"], ...Object.fromEntries(COLOR_KEYS.map((k) => [k, v(p[k])])) }]));
}
