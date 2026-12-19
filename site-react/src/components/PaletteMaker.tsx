// Porte do PaletteMaker.astro: a marcação é a mesma que o Astro gerava (PaletteMaker.html.js) e o script roda quando o componente aparece.
import { useEffect } from "react";
import HTML from "./PaletteMaker.html.js";
import { PALS, savePalette, removePalette, minePals, set, state, contrast, onFor } from "../scripts/theme.js";

function mount() {
  const offs: (() => void)[] = [];
  const on = (ev: string, f: any) => { addEventListener(ev, f); offs.push(() => removeEventListener(ev, f)); };

  const $ = (s: string) => document.querySelector(s) as HTMLElement;
  const $$ = (s: string) => [...document.querySelectorAll(s)] as HTMLElement[];
  const EN = document.documentElement.lang === "en";
  const num = (n: number) => (EN ? n.toFixed(1) : n.toFixed(1).replace(".", ","));
  const KEYS = ["bg", "surf", "surf2", "ink", "mute", "accent", "on", "acc2", "acc3", "base", "line", "ok", "err", "warn"];

  /* ---------- cor ---------- */
  const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const hx = (c: number[]) => "#" + c.map((v) => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
  const mix = (a: string, b: string, t: number) => { const x = rgb(a), y = rgb(b); return hx(x.map((v, i) => v + (y[i] - v) * t)); };
  const toHsl = (h: string) => { const [r, g, b] = rgb(h), M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m; let H = 0, S = 0;
    if (d) { S = d / (1 - Math.abs(2 * l - 1)); H = M === r ? ((g - b) / d) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; H *= 60; if (H < 0) H += 360; } return [H, S, l]; };
  const fromHsl = (H: number, S: number, L: number) => { const C = (1 - Math.abs(2 * L - 1)) * S, X = C * (1 - Math.abs(((H / 60) % 2) - 1)), m = L - C / 2;
    const [r, g, b] = H < 60 ? [C, X, 0] : H < 120 ? [X, C, 0] : H < 180 ? [0, C, X] : H < 240 ? [0, X, C] : H < 300 ? [X, 0, C] : [C, 0, X]; return hx([r + m, g + m, b + m]); };
  const rot = (h: string, d: number) => { const [H, S, L] = toHsl(h); return fromHsl((H + d + 360) % 360, S, L); };
  /* empurra a cor pro lado contrário do fundo até passar do mínimo */
  const fit = (c: string, bg: string, min = 4.5) => { const pole = contrast("#FFFFFF", bg) > contrast("#000000", bg) ? "#FFFFFF" : "#000000"; let o = c; for (let t = 0.04; t <= 1.001 && contrast(o, bg) < min; t += 0.04) o = mix(c, pole, t); return o; };
  const rgbaOf = (h: string, a: number) => `rgba(${rgb(h).map((v) => Math.round(v * 255)).join(",")},${a})`;

  /* três cores → as 14 */
  function fromThree(bg: string, ink: string, acc: string) {
    const dark = contrast("#FFFFFF", bg) > contrast("#000000", bg);
    const surf = mix(bg, ink, dark ? 0.035 : 0.03), surf2 = mix(bg, ink, dark ? 0.075 : 0.06);
    const inkF = fit(ink, surf2, 7);
    const accent = fit(acc, bg), worst = [bg, surf, surf2].reduce((w, b) => (contrast(accent, b) < contrast(accent, w) ? b : w));
    const a2 = fit(accent, worst);
    return {
      sc: dark ? "dark" : "light", bg, surf, surf2, ink: inkF, mute: fit(mix(inkF, bg, 0.28), surf2), accent: a2, on: onFor(a2),
      acc2: fit(rot(acc, -38), bg, 3), acc3: fit(rot(acc, 42), bg, 3), base: dark ? mix(bg, "#000000", 0.25) : mix(bg, "#FFFFFF", 0.4),
      line: rgbaOf(inkF, dark ? 0.09 : 0.12),
      ok: fit(dark ? "#A6E3A1" : "#40A02B", surf2), err: fit(dark ? "#F38BA8" : "#D20F39", surf2), warn: fit(dark ? "#F9E2AF" : "#DF8E1D", surf2, 3),
    } as any;
  }

  let P: any = null;
  let editing: string | null = null;
  const mock = $("#pmMock");
  function paint() {
    for (const k of KEYS) mock.style.setProperty("--" + k, P[k]);
    mock.style.setProperty("--on-accent", P.on);
    mock.style.colorScheme = P.sc;
    $$("#pmRoles .pm-role").forEach((r) => {
      const k = r.dataset.k!; (r.querySelector("input") as HTMLInputElement).value = P[k].toLowerCase(); r.querySelector("code")!.textContent = P[k];
      const vs = k === "on" ? P.accent : ["bg", "surf", "surf2", "base"].includes(k) ? null : k === "mute" ? P.surf2 : P.bg;
      const em = r.querySelector(".pm-r") as HTMLElement;
      if (!vs) { em.textContent = ""; return; }
      const c = contrast(P[k], vs), min = ["acc2", "acc3", "warn", "ok", "err", "accent"].includes(k) ? 3 : 4.5;
      em.textContent = num(c) + ":1"; em.classList.toggle("no", c < min); em.title = EN ? `against ${k === "on" ? "the accent" : k === "mute" ? "surface 2" : "the background"}, minimum ${min}:1` : `contra ${k === "on" ? "a principal" : k === "mute" ? "a superfície 2" : "o fundo"}, mínimo ${min}:1`;
    });
    const checks: [string, number, number][] = [[EN ? "Text on background" : "Texto no fundo", contrast(P.ink, P.bg), 4.5], [EN ? "Muted text" : "Texto suave", contrast(P.mute, P.surf2), 4.5], [EN ? "Accent on background" : "Principal no fundo", contrast(P.accent, P.bg), 3], [EN ? "Text on button" : "Texto no botão", contrast(P.on, P.accent), 4.5]];
    $("#pmCheck").innerHTML = checks.map(([n, r, m]) => `<div><i class="ph-fill ph-${r >= m ? "check" : "x"}-circle" style="color:var(--${r >= m ? "ok" : "err"})"></i>${n}<b>${num(r)}:1</b></div>`).join("");
    const bad = checks.filter(([, r, m]) => r < m).length;
    ($("#pmSave") as HTMLButtonElement).disabled = bad > 0;
    $("#pmMsg").textContent = bad
      ? (EN ? "A color fails the minimum (text 4.5:1, accent 3:1). Adjust the colors in red to be able to save." : "Alguma cor não passa do mínimo (texto 4,5:1, principal 3:1). Ajuste as cores em vermelho pra poder salvar.")
      : editing ? (EN ? "Editing one of your palettes: saving replaces the old version." : "Editando uma paleta sua: salvar troca a versão antiga.") : "";
  }
  function three() { P = fromThree(($("#pmBg") as HTMLInputElement).value.toUpperCase(), ($("#pmInk") as HTMLInputElement).value.toUpperCase(), ($("#pmAcc") as HTMLInputElement).value.toUpperCase()); paint(); }
  function copy(id: string) { const s = PALS[id]; P = { ...s }; delete P.grp; delete P.n; paint(); }

  $("#pmMode").addEventListener("click", (e) => {
    const b = (e.target as HTMLElement).closest("button"); if (!b) return;
    $$("#pmMode button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    const t = b.dataset.m === "tres"; $("#pmTres").hidden = !t; $("#pmCopia").hidden = t;
    t ? three() : copy(($("#pmBase") as HTMLSelectElement).value);
  });
  ["#pmBg", "#pmInk", "#pmAcc"].forEach((s) => $(s).addEventListener("input", three));
  $("#pmBase").addEventListener("change", (e) => copy((e.target as HTMLSelectElement).value));
  $("#pmRoles").addEventListener("input", (e) => {
    const i = e.target as HTMLInputElement; const k = i.dataset.k!; P[k] = i.value.toUpperCase();
    if (k === "ink") P.line = rgbaOf(P.ink, P.sc === "dark" ? 0.09 : 0.12);
    if (k === "bg") P.sc = contrast("#FFFFFF", P.bg) > contrast("#000000", P.bg) ? "dark" : "light";
    if (k === "accent") P.on = onFor(P.accent);
    paint();
  });

  const slug = (n: string) => "meu-" + (n.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "paleta");
  $("#pmSave").addEventListener("click", () => {
    const name = ($("#pmName") as HTMLInputElement).value.trim() || (EN ? "My palette" : "Minha paleta");
    const id = editing && minePals()[editing]?.n === name ? editing : slug(name);
    savePalette(id, { ...P, n: name });
    set({ p: id, acc: null, accN: null });
    editing = id;
    const ex = $("#pmExport") as HTMLAnchorElement; ex.hidden = false; ex.href = `${EN ? "/en" : ""}/ferramentas/tokens/#pal=${id}`;
    $("#pmMsg").textContent = EN ? `Saved as "${name}" and already in use on the site. It shows up in the theme panel, the theme chooser and the exporter.` : `Salva como "${name}" e já está em uso no site. Ela aparece no painel de tema, no escolhedor e no exportador.`;
    listMine();
  });

  function listMine() {
    const m = Object.entries(minePals());
    $("#pmMineBox").hidden = !m.length;
    $("#pmMine").innerHTML = m.map(([id, p]: any) => `<li><div class="li"><span class="sw" style="width:18px;height:18px;border-radius: calc(5px * var(--g2));background:linear-gradient(135deg in oklch,${p.bg} 50%,${p.accent} 50%);box-shadow:inset 0 0 0 1px var(--line)"></span><span class="tx">${p.n.replace(/[<>&]/g, "")}${state.p === id ? `<small>${EN ? "In use" : "Em uso"}</small>` : ""}</span><span class="end"><button class="btn gh p" data-edit="${id}">${EN ? "Edit" : "Editar"}</button><button class="btn gh p" data-del="${id}" aria-label="${EN ? "Delete" : "Apagar"} ${p.n.replace(/[<>&"]/g, "")}">${EN ? "Delete" : "Apagar"}</button></span></div></li>`).join("");
  }
  $("#pmMine").addEventListener("click", (e) => {
    const t = e.target as HTMLElement, ed = t.closest("[data-edit]") as HTMLElement, del = t.closest("[data-del]") as HTMLElement;
    if (ed) { const id = ed.dataset.edit!, p: any = minePals()[id]; editing = id; P = { ...p }; delete P.grp; delete P.n; ($("#pmName") as HTMLInputElement).value = p.n; paint(); }
    if (del) { const id = del.dataset.del!; if (!confirm(EN ? `Delete the palette "${minePals()[id].n}" from this browser?` : `Apagar a paleta "${minePals()[id].n}" deste navegador?`)) return; removePalette(id); if (editing === id) editing = null; listMine(); paint(); }
  });

  three();
  listMine();

  return () => offs.forEach((f) => f());
}

export default function PaletteMaker() {
  useEffect(() => mount(), []);
  return <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: HTML }} />;
}
