// A gota da logo e o favicon pegam a cor principal do tema.
// Os tons azuis do desenho original (Sky) são recalculados em OKLCH: cada um mantém a claridade
// e ganha o matiz da cor principal, com a saturação na mesma proporção. Branco e o fundo da placa não mudam.
const REF = "#89DCEB"; // o Sky do Mocha, cor em que a gota foi desenhada
const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const gam = (c) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);
function toOklch(hex) {
  const n = parseInt(hex.slice(1), 16), [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255].map((v) => lin(v / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L, Math.hypot(A, B), Math.atan2(B, A)];
}
function toHex([L, C, H]) {
  const A = C * Math.cos(H), B = C * Math.sin(H);
  const l = (L + 0.3963377774 * A + 0.2158037573 * B) ** 3, m = (L - 0.1055613458 * A - 0.0638541728 * B) ** 3, s = (L - 0.0894841775 * A - 1.291485548 * B) ** 3;
  const rgb = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
  return "#" + rgb.map((v) => Math.round(Math.min(1, Math.max(0, gam(Math.max(0, v)))) * 255).toString(16).padStart(2, "0")).join("");
}
const hexOf = (css) => {
  const c = document.createElement("canvas").getContext("2d"); c.fillStyle = "#000"; c.fillStyle = css; // o canvas devolve #rrggbb
  return /^#[0-9a-f]{6}$/i.test(c.fillStyle) ? c.fillStyle : null;
};
const ref = toOklch(REF);
function recolor(svg, accent) {
  const [, Ca, Ha] = toOklch(accent), k = Ca / ref[1];
  return svg.replace(/#[0-9A-Fa-f]{6}\b/g, (h) => {
    const [L, C, H] = toOklch(h);
    if (C < 0.015 || Math.abs(Math.atan2(Math.sin(H - ref[2]), Math.cos(H - ref[2]))) > 0.6) return h; // branco, preto e a placa ficam
    return toHex([L, C * k, Ha]);
  });
}
const files = {};
const get = (u) => (files[u] ??= fetch(u).then((r) => r.text()).catch(() => null));
const url = (svg) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
let last;
async function paint() {
  const accent = hexOf(getComputedStyle(document.documentElement).getPropertyValue("--accent").trim());
  if (!accent || accent === last) return; last = accent;
  const [logo, fav] = await Promise.all([get("/logo.svg"), get("/favicon.svg")]);
  if (accent !== last) return;
  if (logo) document.documentElement.style.setProperty("--logo", url(recolor(logo, accent)));
  if (fav) {
    let link = document.getElementById("mk-favicon");
    if (!link) { link = document.createElement("link"); link.id = "mk-favicon"; link.rel = "icon"; link.type = "image/svg+xml"; }
    link.href = "data:image/svg+xml," + encodeURIComponent(recolor(fav, accent));
    document.head.append(link); // por último: o navegador usa este no lugar do .ico
  }
}
paint();
window.addEventListener("mk:theme", () => requestAnimationFrame(paint));
