// Interações do site: painel de tema, menu, Prompt (Ctrl K), eventos, abas de código e copiar.
import { PALS, MINE_GROUP, MINE_LABEL, state, set, reset, pal, palId, accName, accentFor, sysOn, SYS, isSaver, wallMode, onFor, ACCENTS, mkEvent } from "./theme.js";
// o idioma vem do endereço (/en/...) e a troca de idioma recarrega a página, então vale pra visita toda
const EN = document.documentElement.lang === "en";

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------- barra, painel de tema, menu e Prompt: montados uma vez, quando o React desenha a moldura ---------- */
let ready = false;
export function initShell() {
  if (ready) return; ready = true;

  const tp = $("#tp"), tb = $("#themeBtn");
  const toggleTp = (open = tp.hidden) => { tp.hidden = !open; tb.setAttribute("aria-expanded", open); if (open) $("#tpPal").focus(); };
  tb.addEventListener("click", () => toggleTp());
  document.addEventListener("click", (e) => { if (!tp.hidden && !tp.contains(e.target) && !tb.contains(e.target)) toggleTp(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !tp.hidden) { toggleTp(false); tb.focus(); } });
  $("#tpPal").addEventListener("change", (e) => set({ p: e.target.value }));
  /* paletas próprias no seletor de tema */
  const fillMine = () => {
    const sel = $("#tpPal");
    sel.querySelector("optgroup[data-mine]")?.remove();
    const mine = Object.entries(PALS).filter(([, p]) => p.grp === MINE_GROUP);
    if (mine.length) {
      const g = document.createElement("optgroup"); g.label = MINE_LABEL; g.dataset.mine = "";
      for (const [id, p] of mine) { const o = document.createElement("option"); o.value = id; o.textContent = p.n; g.append(o); }
      sel.append(g);
    }
    sel.value = state.p;
  };
  fillMine();
  addEventListener("mk:palettes", fillMine);
  $("#tpAcc").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-sys")) set({ acc: null, accN: null });
    else set({ acc: null, accN: b.dataset.acc });
  });
  $("#tpPick").addEventListener("input", (e) => set({ acc: e.target.value.toUpperCase(), accN: null }));
  $("#tpWall").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) set({ w: b.dataset.w }); });
  $("#tpWc").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) set({ wc: b.dataset.wc || null }); });
  $("#tpWcPick").addEventListener("input", (e) => set({ wc: e.target.value.toUpperCase() }));
  $("#tpReset").addEventListener("click", () => reset());

  function sync() {
    const p = pal(), a = accentFor(p), an = accName(p);
    $("#tpPal").value = state.p;
    const sys = $("#tpAcc [data-sys]");
    sys.hidden = !SYS.color;
    if (SYS.color) { sys.style.setProperty("--c", SYS.color); sys.style.color = onFor(SYS.color); }
    sys.setAttribute("aria-pressed", sysOn());
    $$("#tpAcc [data-acc]").forEach((b) => {
      const x = ACCENTS.find((t) => t.id === b.dataset.acc);
      b.style.setProperty("--c", p.sc === "light" ? x.light : x.dark);
      b.setAttribute("aria-pressed", b.dataset.acc === an);
    });
    $("#tpPick").value = a.toLowerCase();
    $("#tpNote").textContent = SYS.color
      ? (EN ? "The first dot is the system color, which is the default. The others are the Catppuccin hues." : "A primeira bolinha é a cor do sistema, que é o padrão. As outras são os tons do Catppuccin.")
      : (EN ? "This browser does not expose the system color, so the default is Sky." : "Este navegador não mostra a cor do sistema, então o padrão é o Sky.");
    $$("#tpWall button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.w === state.w));
    $("#tpSaver").hidden = !isSaver();
    const wsys = $("#tpWc [data-wc=sys]");
    wsys.hidden = !SYS.color;
    if (SYS.color) { wsys.style.setProperty("--c", SYS.color); wsys.style.color = onFor(SYS.color); }
    wsys.setAttribute("aria-pressed", state.wc === "sys");
    $("#tpWc [data-wc='']").setAttribute("aria-pressed", !state.wc);
    $("#tpWcPick").value = ((state.wc && state.wc !== "sys" ? state.wc : null) || a).toLowerCase();
    const sb = $("#sbTheme");
    if (sb) sb.textContent = `${p.n.replace("Catppuccin ", "").toLowerCase()} · ${an ?? (sysOn() ? (EN ? "system" : "sistema") : a.toLowerCase())} · ${wallMode()}`;
    $$("[data-ev]").forEach((b) => b.style.setProperty("--c", p[b.dataset.ev]));
  }
  window.addEventListener("mk:theme", sync);
  sync();

  /* ---------- menu no celular ---------- */
  const mb = $("#menuBtn");
  mb.addEventListener("click", () => { const o = $("#top").classList.toggle("open"); mb.setAttribute("aria-expanded", o); });

  /* ---------- Prompt (Ctrl K) ---------- */
  const dlg = $("#prompt"), inp = $("#promptIn"), list = $$("#promptList a");
  let cur = 0;
  const shown = () => list.filter((a) => !a.parentElement.hidden);
  const mark = () => shown().forEach((a, i) => a.classList.toggle("on", i === cur));
  const filter = () => {
    const q = inp.value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    list.forEach((a) => (a.parentElement.hidden = !!q && !a.dataset.q.normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(q)));
    $("#promptEmpty").hidden = shown().length > 0;
    cur = 0; mark();
  };
  const openPrompt = () => { inp.value = ""; filter(); dlg.showModal(); inp.focus(); };
  $("#openPrompt").addEventListener("click", openPrompt);
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); dlg.open ? dlg.close() : openPrompt(); }
  });
  inp.addEventListener("input", filter);
  inp.addEventListener("keydown", (e) => {
    const s = shown();
    if (e.key === "ArrowDown") { e.preventDefault(); cur = Math.min(s.length - 1, cur + 1); mark(); }
    if (e.key === "ArrowUp") { e.preventDefault(); cur = Math.max(0, cur - 1); mark(); }
    if (e.key === "Enter" && s[cur]) { dlg.close(); s[cur].click(); }
  });
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });




}

/* ---------- eventos no fundo ---------- */
document.addEventListener("click", (e) => { const b = e.target.closest("[data-ev]"); if (b) mkEvent(b.dataset.ev); });

/* ---------- abas de código: lembram a linguagem em todas as páginas ---------- */
const LANG = "mk-lang";
const pick = (lang) => {
  if (!lang) return;
  $$(".tabs").forEach((t) => {
    const tabs = $$("[role=tab]", t);
    const hit = tabs.find((b) => b.dataset.lang === lang);
    if (!hit) return;
    tabs.forEach((b) => { const on = b === hit; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; const pn = document.getElementById(b.getAttribute("aria-controls")); if (pn) pn.hidden = !on; });
  });
};
document.addEventListener("click", (e) => {
  const b = e.target.closest(".tabs [role=tab][data-lang]");
  if (b) { pick(b.dataset.lang); try { localStorage.setItem(LANG, b.dataset.lang); } catch {} }
  const c = e.target.closest(".tabs .copy");
  if (c) {
    const panel = $$("[role=tabpanel]", c.closest(".tabs")).find((p) => !p.hidden);
    navigator.clipboard?.writeText(panel.innerText.trim()).then(() => {
      const t = c.lastChild.textContent; c.lastChild.textContent = EN ? "Copied" : "Copiado"; setTimeout(() => (c.lastChild.textContent = t), 1400);
    });
  }
});
document.addEventListener("keydown", (e) => {
  const b = e.target.closest?.(".tabs [role=tab]");
  if (!b || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
  const tabs = $$("[role=tab]", b.parentElement), i = tabs.indexOf(b);
  const n = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
  n.click(); n.focus();
});
export const pickSaved = () => { try { const l = localStorage.getItem(LANG); if (l) pick(l); } catch {} };

