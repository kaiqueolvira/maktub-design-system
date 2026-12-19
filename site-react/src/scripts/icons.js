// Ícones Phosphor com o peso escolhido pela equação do Maktub:
// t = s · (0,06 + 0,06·N) + 0,4   (s = tamanho da fonte em px, N = 1 se o texto está em negrito)
// O peso escolhido é o que tem o traço (I·k/256) mais perto de t. Selecionado fica preenchido.
// No React os ícones são SVG de verdade (só os que o site usa, em src/generated/icons.js), não as 5 fontes inteiras.
import ICONS from "../generated/icons.js";

const K = [["thin", 8], ["light", 12], ["regular", 16], ["bold", 24]];
export const NAMES = { thin: "fino", light: "leve", regular: "regular", bold: "negrito", fill: "preenchido" };
export const stroke = (s, N) => s * (0.06 + 0.06 * N) + 0.4;
export const weight = (s, N, I) => {
  const t = stroke(s, N);
  let best = "regular", d = 1e9;
  for (const [c, k] of K) { const x = Math.abs(Math.log((I * k) / 256 / t)); if (x < d) { d = x; best = c; } }
  return best;
};
export const svg = (name, w = "regular") => {
  const p = ICONS[name]?.[w];
  if (p == null) { if (import.meta.env.DEV) console.warn(`ícone "${name}" não está em src/generated/icons.js (rode npm run gen)`); return ""; }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true">${p}</svg>`;
};
// selecionado: ícone cheio e texto em negrito, sempre juntos (a regra do negrito está no maktub.css)
const SELECTED = '.on,[aria-pressed="true"],[aria-selected="true"],[aria-current]:not([aria-current="false"])';
export function paint(scope = document) {
  scope.querySelectorAll("i[data-ic]").forEach((i) => {
    const p = i.parentElement; if (!p) return;
    const cs = getComputedStyle(p);
    const I = parseFloat(getComputedStyle(i).fontSize);
    const txt = [...p.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    const s = txt ? parseFloat(cs.fontSize) : I / 1.25;
    const N = +(txt && parseInt(cs.fontWeight) >= 600);
    const w = i.closest(SELECTED) ? "fill" : weight(s, N, I);
    const key = i.dataset.ic + ":" + w;
    if (i.dataset.mkw !== key) { i.dataset.mkw = key; i.innerHTML = svg(i.dataset.ic, w); }
  });
}
let q = 0;
new MutationObserver(() => { if (!q) q = requestAnimationFrame(() => { q = 0; paint(); }); })
  .observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "aria-pressed", "aria-selected", "aria-current", "data-ic"] });
paint();
