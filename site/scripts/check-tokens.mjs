// Confere se um arquivo de tokens segue o formato estável do W3C Design Tokens Community Group (2025.10).
// Uso: node scripts/check-tokens.mjs [arquivo]   (padrão: tokens/maktub.tokens.json)
// Também confere o JSON que a página Exportar tokens gera, com todas as paletas.
import { readFileSync } from "node:fs";
import { generate, palettesFrom } from "../src/lib/exporters.js";

const TYPES = new Set(["color", "dimension", "fontFamily", "fontWeight", "duration", "cubicBezier", "number",
  "strokeStyle", "border", "transition", "shadow", "gradient", "typography"]);
const SPACES = new Set(["srgb", "srgb-linear", "hsl", "hwb", "lab", "lch", "oklab", "oklch", "display-p3", "a98-rgb", "prophoto-rgb", "rec2020", "xyz-d65", "xyz-d50"]);

function check(T, label) {
  const errs = [], tokens = new Map();
  const isObj = (x) => x && typeof x === "object" && !Array.isArray(x);
  (function collect(o, path, type) {
    for (const [k, x] of Object.entries(o)) {
      if (k.startsWith("$")) continue;
      const p = path ? `${path}.${k}` : k;
      if (/[{}.]/.test(k)) errs.push(`${p}: nome com { } ou .`);
      if (!isObj(x)) { errs.push(`${p}: não é token nem grupo`); continue; }
      const t = x.$type ?? type;
      if ("$value" in x) tokens.set(p, { t, v: x.$value });
      else collect(x, p, t);
    }
  })(T, "", undefined);

  const alias = (v) => typeof v === "string" && /^\{[^{}]+\}$/.test(v);
  const resolve = (v, seen = new Set()) => {
    if (!alias(v)) return v;
    const ref = v.slice(1, -1);
    if (seen.has(ref) || !tokens.has(ref)) return undefined;
    seen.add(ref); return resolve(tokens.get(ref).v, seen);
  };
  const dim = (v, p) => { v = resolve(v); if (!isObj(v) || typeof v.value !== "number" || !["px", "rem"].includes(v.unit)) errs.push(`${p}: dimensão inválida ${JSON.stringify(v)}`); };
  const checks = {
    color: (v, p) => {
      if (!isObj(v) || !SPACES.has(v.colorSpace) || !Array.isArray(v.components) || v.components.length !== 3) return errs.push(`${p}: cor inválida`);
      if (v.colorSpace === "srgb" && v.components.some((c) => typeof c !== "number" || c < 0 || c > 1)) errs.push(`${p}: componente fora de 0–1`);
      if ("alpha" in v && (typeof v.alpha !== "number" || v.alpha < 0 || v.alpha > 1)) errs.push(`${p}: alpha inválido`);
      if ("hex" in v && !/^#[0-9a-fA-F]{6}$/.test(v.hex)) errs.push(`${p}: hex inválido`);
    },
    dimension: dim,
    duration: (v, p) => { v = resolve(v); if (!isObj(v) || typeof v.value !== "number" || !["ms", "s"].includes(v.unit)) errs.push(`${p}: duração inválida`); },
    number: (v, p) => { if (typeof resolve(v) !== "number") errs.push(`${p}: número inválido`); },
    fontFamily: (v, p) => { v = resolve(v); if (!(typeof v === "string" || (Array.isArray(v) && v.every((s) => typeof s === "string")))) errs.push(`${p}: fontFamily inválida`); },
    fontWeight: (v, p) => { v = resolve(v); if (!(typeof v === "number" && v >= 1 && v <= 1000) && typeof v !== "string") errs.push(`${p}: fontWeight inválido`); },
    cubicBezier: (v, p) => { v = resolve(v); if (!Array.isArray(v) || v.length !== 4 || v.some((n) => typeof n !== "number") || v[0] < 0 || v[0] > 1 || v[2] < 0 || v[2] > 1) errs.push(`${p}: cubicBezier inválido`); },
    typography: (v, p) => {
      if (!isObj(v)) return errs.push(`${p}: tipografia inválida`);
      for (const f of ["fontFamily", "fontSize", "fontWeight", "letterSpacing", "lineHeight"]) if (!(f in v)) errs.push(`${p}: falta ${f}`);
      checks.fontFamily(v.fontFamily, `${p}.fontFamily`); dim(v.fontSize, `${p}.fontSize`); checks.fontWeight(v.fontWeight, `${p}.fontWeight`);
      dim(v.letterSpacing, `${p}.letterSpacing`); checks.number(v.lineHeight, `${p}.lineHeight`);
    },
  };
  for (const [p, { t, v }] of tokens) {
    if (!t) { errs.push(`${p}: sem $type`); continue; }
    if (!TYPES.has(t)) { errs.push(`${p}: tipo "${t}" não existe no formato`); continue; }
    if (alias(v)) { if (resolve(v) === undefined) errs.push(`${p}: alias quebrado ${v}`); continue; }
    checks[t]?.(v, p);
  }
  console.log(errs.length ? `✗ ${label}: ${errs.length} problema(s)\n  ${errs.slice(0, 30).join("\n  ")}` : `✓ ${label}: ${tokens.size} tokens no formato 2025.10`);
  return errs.length;
}

const file = process.argv[2] ?? "tokens/maktub.tokens.json";
const T = JSON.parse(readFileSync(file, "utf8"));
let bad = check(T, file);
if (!process.argv[2]) bad += check(JSON.parse(generate("json", T, { palettes: palettesFrom(T), name: "Todas" })), "JSON exportado (todas as paletas)");
process.exit(bad ? 1 : 0);
