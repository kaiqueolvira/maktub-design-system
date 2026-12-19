// Gera os formatos do Maktub a partir de tokens/maktub.tokens.json (fonte única).
// Saídas: src/styles/tokens.css, src/generated/theme.json e public/tokens/* (pra baixar).
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { FORMATS, generate, palettesFrom, g2Css } from "../src/lib/exporters.js";

const T = JSON.parse(readFileSync("tokens/maktub.tokens.json", "utf8"));
const v = (t) => t.$value;
const px = (o) => Object.entries(o).filter(([k]) => !k.startsWith("$"));

const COLOR_KEYS = ["bg", "surf", "surf2", "ink", "mute", "accent", "on", "acc2", "acc3", "base", "line", "ok", "err", "warn"];
const palVars = (p, accent) =>
  COLOR_KEYS.map((k) => `  --${k}: ${k === "accent" && accent ? accent : v(p[k])};`).join("\n");
const onFor = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  const Y = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  return 1.05 / (Y + 0.05) >= (Y + 0.05) / 0.0595 ? "#FFFFFF" : "#1A1625";
};

const sky = T.accent.sky;
const mocha = T.palette.mocha, latte = T.palette.latte;
const ease = (b) => `cubic-bezier(${v(b).join(",")})`;

const css = `/* Maktub ${v(T.meta.version)}: gerado por scripts/tokens.mjs a partir de tokens/maktub.tokens.json. Não edite à mão. */
:root {
  --sans: ${v(T.font.sans).map((f) => (f.includes(" ") ? `"${f}"` : f)).join(", ")};
  --mono: ${v(T.font.mono).map((f) => (f.includes(" ") ? `"${f}"` : f)).join(", ")};
${px(T.space).map(([k, t]) => `  --space-${k}: ${v(t)};`).join("\n")}
  --rs: ${v(T.radius.s)};
  --r: ${v(T.radius.m)};
  --rb: ${v(T.radius.l)};
  --rfull: ${v(T.radius.full)};
  --g2: 1;
  --corner: round;
  --dur-fast: ${v(T.duration.fast)};
  --dur-medium: ${v(T.duration.medium)};
  --dur: ${v(T.duration.default)};
  --dur-event: ${v(T.duration.event)};
  --spring: ${ease(T.easing.spring)};
  --ease: ${ease(T.easing.smooth)};
  --quick: ${ease(T.easing.quick)};
  --touch: ${v(T.touch.min)};
}
${g2Css(T)}/* tema padrão: Mocha no escuro, Latte no claro, com a cor principal Sky */
:root {
  color-scheme: dark;
${palVars(mocha, v(sky.dark))}
  --on-accent: ${onFor(v(sky.dark))};
}
@media (prefers-color-scheme: light) {
  :root {
    color-scheme: light;
${palVars(latte, v(sky.light)).replace(/^/gm, "  ")}
    --on-accent: ${onFor(v(sky.light))};
  }
}
`;

const theme = {
  version: v(T.meta.version),
  palettes: Object.fromEntries(
    px(T.palette).map(([id, p]) => [
      id,
      { n: p.$description, grp: p.$extensions["mk.group"], sc: p.$extensions["mk.scheme"], ...Object.fromEntries(COLOR_KEYS.map((k) => [k, v(p[k])])) },
    ]),
  ),
  accents: px(T.accent).map(([id, a]) => ({ id, n: a.$description, dark: v(a.dark), light: v(a.light) })),
};

mkdirSync("src/styles", { recursive: true });
mkdirSync("src/generated", { recursive: true });
mkdirSync("public/tokens", { recursive: true });
writeFileSync("src/styles/tokens.css", css);
writeFileSync("src/generated/theme.json", JSON.stringify(theme, null, 2));
writeFileSync("public/tokens/maktub.css", css);
copyFileSync("tokens/maktub.tokens.json", "public/tokens/maktub.tokens.json");
// arquivos prontos pra baixar: o par automático Mocha/Latte com Sky
const pals = palettesFrom(T);
const auto = { mocha: { ...pals.mocha, accent: v(sky.dark), on: onFor(v(sky.dark)) }, latte: { ...pals.latte, accent: v(sky.light), on: onFor(v(sky.light)) } };
for (const f of FORMATS.filter((f) => f.id !== "json" && f.id !== "css")) writeFileSync(`public/tokens/maktub.${f.ext}`, generate(f.id, T, { palettes: auto, name: "Automático" }));
console.log(`tokens: ${Object.keys(theme.palettes).length} paletas, ${theme.accents.length} tons`);
