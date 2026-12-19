// style="a: b; c: d" escrito como texto (no jeito do HTML) vira o objeto que o React pede.
const camel = (s) => (s.startsWith("--") ? s : s.replace(/^-ms-/, "ms-").replace(/-([a-z])/g, (_, c) => c.toUpperCase()));
export function css(v) {
  if (v == null || typeof v === "object") return v;
  const o = {}; let cur = "", depth = 0, q = null;
  const push = (d) => { const i = d.indexOf(":"); if (i > 0) o[camel(d.slice(0, i).trim())] = d.slice(i + 1).trim(); };
  for (const ch of String(v)) {
    if (q) { if (ch === q) q = null; cur += ch; continue; }
    if (ch === '"' || ch === "'") { q = ch; cur += ch; continue; }
    if (ch === "(") depth++; else if (ch === ")") depth--;
    if (ch === ";" && depth === 0) { push(cur); cur = ""; } else cur += ch;
  }
  push(cur);
  return o;
}
