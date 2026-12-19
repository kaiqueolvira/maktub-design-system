// O que cada página precisa ao abrir (antes era o CompWire e o fim do ui.js em toda página).
// Os cliques gerais (diálogo, etiqueta, barra de abas, sons) ficam num ouvinte só, no documento.
import { pickSaved } from "./ui.js";
import { play } from "./sound.js";

const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const rng = (r) => { const v = ((+r.value - +r.min) / (+r.max - +r.min)) * 100; r.style.setProperty("--v", v + "%"); const o = document.querySelector(`output[for="${r.id}"]`); if (o) o.textContent = r.value + (r.dataset.unit || ""); };
const blocks = (el, v) => {
  const n = +(el.dataset.n || 20);
  if (el.children.length !== n) el.innerHTML = "<i></i>".repeat(n);
  [...el.children].forEach((c, i) => c.classList.toggle("on", i < Math.round(v * n)));
  el.setAttribute("aria-valuenow", String(Math.round(v * 100)));
  const t = document.querySelector(`[data-blocks-txt="${el.id}"]`);
  if (t) t.textContent = `${"█".repeat(Math.round(v * 10))}${"░".repeat(10 - Math.round(v * 10))} ${Math.round(v * 100)}%`;
};
const showTab = (t, b) => $$("[role=tab]", t).forEach((x) => { const on = x === b; x.setAttribute("aria-selected", String(on)); x.tabIndex = on ? 0 : -1; const p = document.getElementById(x.getAttribute("aria-controls") || ""); if (p) p.hidden = !on; });

document.addEventListener("click", (e) => {
  const t = e.target;
  const o = t.closest("[data-open-dlg]"); if (o) document.getElementById(o.dataset.openDlg)?.showModal();
  const c = t.closest("[data-close]"); if (c) c.closest("dialog")?.close();
  const x = t.closest(".tag .x"); if (x) x.closest(".tag").remove();
  const tb = t.closest(".tabbar a, .tabbar button");
  if (tb) { e.preventDefault(); $$("[aria-current]", tb.parentElement).forEach((y) => y.removeAttribute("aria-current")); tb.setAttribute("aria-current", "page"); }
  const mt = t.closest(".mtabs [role=tab]"); if (mt) showTab(mt.closest(".mtabs"), mt);
  const bg = t.closest(".bgroup[data-single] .btn"); if (bg) $$(".btn", bg.closest(".bgroup")).forEach((y) => y.setAttribute("aria-pressed", String(y === bg)));
  const pl = t.closest("[data-blocks-play]");
  if (pl) { const el = document.getElementById(pl.dataset.blocksPlay); let v = 0; const tm = setInterval(() => { v = Math.min(1, v + 0.05); blocks(el, v); if (v >= 1) clearInterval(tm); }, 90); }
  const snd = t.closest("[data-snd]"); if (snd) play(snd.dataset.snd);
});
document.addEventListener("keydown", (e) => {
  const b = e.target.closest?.(".mtabs [role=tab]"); if (!b) return;
  const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return;
  e.preventDefault();
  const tabs = $$("[role=tab]", b.closest(".mtabs")), n = tabs[(tabs.indexOf(b) + d + tabs.length) % tabs.length];
  n.focus(); showTab(b.closest(".mtabs"), n);
});
document.addEventListener("input", (e) => { if (e.target.matches?.("input.rng")) rng(e.target); });
document.addEventListener("change", (e) => {
  const sel = e.target.closest?.(".preview [data-set]"); if (!sel) return;
  const pv = sel.closest(".preview"), target = pv.querySelector(".stage");
  $$("[data-set]", pv).forEach((s) => {
    const opts = [...s.options].map((o) => o.value).filter(Boolean);
    target.querySelectorAll(".btn").forEach((b) => { b.classList.remove(...opts); if (s.value) b.classList.add(s.value); });
  });
});

export function initPage(root) {
  $$("input.rng", root).forEach(rng);
  $$("[data-blocks]", root).forEach((el) => blocks(el, +el.dataset.blocks));
  pickSaved();
  // scripts copiados do Astro (como o diagram.js) esperam este evento a cada página
  document.dispatchEvent(new Event("astro:page-load"));
}
