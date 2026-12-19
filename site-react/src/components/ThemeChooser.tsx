// Porte do ThemeChooser.astro: a marcação é a mesma que o Astro gerava (ThemeChooser.html.js) e o script roda quando o componente aparece.
import { useEffect } from "react";
import HTML from "./ThemeChooser.html.js";
import { PALS, MINE_GROUP, state, set, pal, accentFor, accName, sysOn, SYS, ACCENTS, onFor, contrast } from "../scripts/theme.js";

function mount() {
  const offs: (() => void)[] = [];
  const on = (ev: string, f: any) => { addEventListener(ev, f); offs.push(() => removeEventListener(ev, f)); };

  const $ = (s: string) => document.querySelector(s) as HTMLElement;
  const $$ = (s: string) => [...document.querySelectorAll(s)] as HTMLElement[];
  const EN = document.documentElement.lang === "en";
  const pre = EN ? "/en" : "";

  // paletas próprias também aparecem
  for (const [id, p] of Object.entries(PALS) as any) if (p.grp === MINE_GROUP)
    $("#tcPals").insertAdjacentHTML("beforeend", `<button class="tc-pal" data-p="${id}" aria-pressed="false"><span class="tc-sw"><i style="background:${p.bg}"></i><i style="background:${p.surf2}"></i><i style="background:${p.accent}"></i><i style="background:${p.acc2}"></i></span>${p.n.replace(/[<>&]/g, "")}<small>${EN ? "Mine" : "Minha"}</small></button>`);

  // link com o tema: #p=mocha&a=sky&w=lava
  const q = new URLSearchParams(location.hash.slice(1));
  if (q.size) {
    const patch: any = {};
    const p = q.get("p"); if (p && (p === "auto" || PALS[p])) patch.p = p;
    const a = q.get("a");
    if (a === "sys") { patch.acc = null; patch.accN = null; }
    else if (a && ACCENTS.some((x: any) => x.id === a)) { patch.acc = null; patch.accN = a; }
    else if (a && /^[0-9a-f]{6}$/i.test(a)) { patch.acc = "#" + a.toUpperCase(); patch.accN = null; }
    const w = q.get("w"); if (w && ["lava", "bolhas", "crt"].includes(w)) patch.w = w;
    const wc = q.get("wc"); patch.wc = wc && /^[0-9a-f]{6}$/i.test(wc) ? "#" + wc.toUpperCase() : null;
    set(patch);
  }
  const link = () => {
    const u = new URLSearchParams({ p: state.p, a: state.acc ? state.acc.slice(1) : state.accN || "sys", w: state.w });
    if (state.wc && state.wc !== "sys") u.set("wc", state.wc.slice(1));
    return `${location.origin}${location.pathname}#${u}`;
  };

  $("#tcPals").addEventListener("click", (e) => { const b = (e.target as HTMLElement).closest("[data-p]") as HTMLElement; if (b) set({ p: b.dataset.p }); });
  $("#tcAcc").addEventListener("click", (e) => { const b = (e.target as HTMLElement).closest("button"); if (!b) return; set(b.hasAttribute("data-sys") ? { acc: null, accN: null } : { acc: null, accN: b.dataset.acc }); });
  $("#tcPick").addEventListener("input", (e) => set({ acc: (e.target as HTMLInputElement).value.toUpperCase(), accN: null }));
  $("#tcWall").addEventListener("click", (e) => { const b = (e.target as HTMLElement).closest("button"); if (b) set({ w: b.dataset.w }); });
  $("#tcWc").addEventListener("click", (e) => { const b = (e.target as HTMLElement).closest("button"); if (b) set({ wc: null }); });
  $("#tcWcPick").addEventListener("input", (e) => set({ wc: (e.target as HTMLInputElement).value.toUpperCase() }));
  $("#tcLink").addEventListener("click", async () => { await navigator.clipboard.writeText(link()); const s = $("#tcLink").lastChild!; s.textContent = EN ? "Link copied" : "Link copiado"; setTimeout(() => (s.textContent = EN ? "Copy link" : "Copiar link"), 1500); });

  const pct = (n: number) => (EN ? n.toFixed(1) : n.toFixed(1).replace(".", ","));
  function sync() {
    const p = pal(), a = accentFor(p), an = accName(p);
    $$("#tcPals [data-p]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.p === state.p)));
    const sys = $("#tcAcc [data-sys]"); sys.hidden = !SYS.color;
    if (SYS.color) { sys.style.setProperty("--c", SYS.color); sys.style.color = onFor(SYS.color); }
    sys.setAttribute("aria-pressed", String(sysOn()));
    $$("#tcAcc [data-acc]").forEach((b) => { const x: any = ACCENTS.find((t: any) => t.id === b.dataset.acc); b.style.setProperty("--c", p.sc === "light" ? x.light : x.dark); b.setAttribute("aria-pressed", String(b.dataset.acc === an)); });
    ($("#tcPick") as HTMLInputElement).value = a.toLowerCase();
    $("#tcAccName").textContent = state.acc ? (EN ? `Custom color ${a}` : `Cor livre ${a}`) : sysOn() ? (EN ? `System color, adjusted: ${a}` : `Cor do sistema, ajustada: ${a}`) : an ? `${(ACCENTS.find((x: any) => x.id === an) as any).n} ${a}` : (EN ? `The palette's own ${a}` : `A da paleta ${a}`);
    $$("#tcWall button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.w === state.w)));
    $("#tcWc [data-wc]").setAttribute("aria-pressed", String(!state.wc));
    ($("#tcWcPick") as HTMLInputElement).value = ((state.wc && state.wc !== "sys" ? state.wc : null) || a).toLowerCase();
    const on = a === p.accent ? p.on : onFor(a);
    const checks: [string, number, number][] = [[EN ? "Text on background" : "Texto no fundo", contrast(p.ink, p.bg), 4.5], [EN ? "Muted text" : "Texto suave", contrast(p.mute, p.surf), 4.5], [EN ? "Accent on background" : "Principal no fundo", contrast(a, p.bg), 3], [EN ? "Text on button" : "Texto no botão", contrast(on, a), 4.5]];
    $("#tcCheck").innerHTML = checks.map(([n, r, min]) => `<div class="${r >= min ? "ok" : "no"}"><i class="ph${r >= min ? "-fill ph-check-circle" : "-fill ph-x-circle"}" style="color:var(--${r >= min ? "ok" : "err"})"></i>${n}<b>${pct(r)}:1</b></div>`).join("");
    ($("#tcExport") as HTMLAnchorElement).href = pre + "/ferramentas/tokens/" + (state.p === "auto" ? "" : `#pal=${state.p}`);
  }
  on("mk:theme", sync);
  sync();

  return () => offs.forEach((f) => f());
}

export default function ThemeChooser() {
  useEffect(() => mount(), []);
  return <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: HTML }} />;
}
