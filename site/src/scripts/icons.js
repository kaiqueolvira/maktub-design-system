// Ícones Phosphor com o peso escolhido pela equação do Maktub:
// t = s · (0,06 + 0,06·N) + 0,4   (s = tamanho da fonte em px, N = 1 se o texto está em negrito)
// O peso escolhido é o que tem o traço (I·k/256) mais perto de t. Selecionado fica preenchido.
const K = [["ph-thin", 8], ["ph-light", 12], ["ph", 16], ["ph-bold", 24]];
export const stroke = (s, N) => s * (0.06 + 0.06 * N) + 0.4;
export const weight = (s, N, I) => {
  const t = stroke(s, N);
  let best = "ph", d = 1e9;
  for (const [c, k] of K) { const x = Math.abs(Math.log((I * k) / 256 / t)); if (x < d) { d = x; best = c; } }
  return best;
};
// selecionado: ícone cheio e texto em negrito, sempre juntos (a regra do negrito está no maktub.css)
const SELECTED = '.on,[aria-pressed="true"],[aria-selected="true"],[aria-current]:not([aria-current="false"])';
export function paint(scope = document) {
  scope.querySelectorAll("i[data-ic]").forEach((i) => {
    const p = i.parentElement, cs = getComputedStyle(p);
    const I = parseFloat(getComputedStyle(i).fontSize);
    const txt = [...p.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    const s = txt ? parseFloat(cs.fontSize) : I / 1.25;
    const N = +(txt && parseInt(cs.fontWeight) >= 600);
    const w = i.closest(SELECTED) ? "ph-fill" : weight(s, N, I);
    const c = `${w} ph-${i.dataset.ic}`;
    if (i.className !== c) i.className = c;
  });
}
let q = 0;
new MutationObserver(() => { if (!q) q = requestAnimationFrame(() => { q = 0; paint(); }); })
  .observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "aria-pressed", "aria-selected", "aria-current"] });
paint();
