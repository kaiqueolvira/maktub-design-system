// Porte do TokenExport.astro: a marcação é a mesma que o Astro gerava (TokenExport.html.js) e o script roda quando o componente aparece.
import { useEffect } from "react";
import HTML from "./TokenExport.html.js";
import T from "../../tokens/maktub.tokens.json";
import { FORMATS, generate } from "../lib/exporters.js";
import { PALS, MINE_GROUP, state, palId, accentFor, onFor } from "../scripts/theme.js";

function mount() {
  const offs: (() => void)[] = [];
  const on = (ev: string, f: any) => { addEventListener(ev, f); offs.push(() => removeEventListener(ev, f)); };

  const $ = (s: string) => document.querySelector(s) as HTMLElement;
  const $$ = (s: string) => [...document.querySelectorAll(s)] as HTMLElement[];
  const EN = document.documentElement.lang === "en";
  let fmt = localStorage.getItem("mk-export-fmt") || "css";
  let acc = "site";
  const boxes = () => $$("#txPals input") as HTMLInputElement[];

  // paletas próprias
  const mine = Object.entries(PALS).filter(([, p]: any) => p.grp === MINE_GROUP);
  if (mine.length) {
    const fs = $("#txMine"); fs.hidden = false;
    for (const [id, p] of mine as any) fs.insertAdjacentHTML("beforeend", `<label class="cr"><input type="checkbox" class="ck" value="${id}"><span class="sw" style="--a:${p.bg};--b:${p.accent}"></span>${p.n.replace(/[<>&]/g, "")}</label>`);
  }

  function preset(k: string) {
    const want = k === "auto" ? ["mocha", "latte"] : k === "atual" ? [palId()] : Object.keys(PALS).filter((id) => !id.startsWith("meu-"));
    boxes().forEach((b) => (b.checked = want.includes(b.value)));
    $$("#txPreset button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.preset === k)));
    render();
  }
  function selection() {
    const palettes: Record<string, any> = {};
    for (const b of boxes()) if (b.checked) {
      const p = { ...PALS[b.value] };
      if (acc === "site") { p.accent = accentFor(p); p.on = p.accent === PALS[b.value].accent ? p.on : onFor(p.accent); }
      delete p.grp;
      palettes[b.value] = p;
    }
    const ids = Object.keys(palettes);
    const name = ids.length === 2 && ids.includes("mocha") && ids.includes("latte") ? (EN ? "Automatic" : "Automático") : ids.length === 1 ? palettes[ids[0]].n : `${ids.length} ${EN ? "palettes" : "paletas"}`;
    return { palettes, name };
  }
  let out = "";
  function render() {
    const sel = selection(), n = Object.keys(sel.palettes).length;
    const f = FORMATS.find((x) => x.id === fmt)!;
    $$("#txFmt [role=tab]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.f === fmt)));
    $("#txName").textContent = `maktub.${f.ext}`;
    if (!n) { out = ""; $("#txOut").textContent = EN ? "Pick at least one palette." : "Escolha pelo menos uma paleta."; ($("#txDl") as HTMLButtonElement).disabled = true; $("#txInfo").textContent = ""; return; }
    ($("#txDl") as HTMLButtonElement).disabled = false;
    out = generate(fmt, T, sel);
    $("#txOut").textContent = out;
    $("#txInfo").textContent = EN
      ? `${n} ${n === 1 ? "palette" : "palettes"} · ${out.split("\n").length} lines · ${(new Blob([out]).size / 1024).toFixed(1)} KB`
      : `${n} ${n === 1 ? "paleta" : "paletas"} · ${out.split("\n").length} linhas · ${(new Blob([out]).size / 1024).toFixed(1).replace(".", ",")} KB`;
    $("#txAccNote").textContent = acc === "site"
      ? (EN
        ? (state.acc ? "Uses the color you picked in the theme panel." : state.accN ? "Uses the Catppuccin hue you picked (the Latte version in light mode)." : "Uses the system color, or Sky when there isn't one.")
        : (state.acc ? "Usa a cor que você escolheu no painel de tema." : state.accN ? "Usa o tom do Catppuccin que você escolheu (a versão Latte no claro)." : "Usa a cor do sistema, ou o Sky quando não tem."))
      : (EN ? "Uses the color that comes with each palette." : "Usa a cor que vem em cada paleta.");
  }
  $("#txPreset").addEventListener("click", (e) => { const b = (e.target as HTMLElement).closest("button"); if (b) preset(b.dataset.preset!); });
  $("#txPals").addEventListener("change", () => { $$("#txPreset button").forEach((b) => b.setAttribute("aria-pressed", "false")); render(); });
  $("#txAcc").addEventListener("click", (e) => { const b = (e.target as HTMLElement).closest("button"); if (!b) return; acc = b.dataset.acc!; $$("#txAcc button").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); render(); });
  $("#txFmt").addEventListener("click", (e) => { const b = (e.target as HTMLElement).closest("[role=tab]") as HTMLElement; if (!b) return; fmt = b.dataset.f!; localStorage.setItem("mk-export-fmt", fmt); render(); });
  $("#txCopy").addEventListener("click", async () => { await navigator.clipboard.writeText(out); $("#txCopy").lastChild!.textContent = EN ? "Copied" : "Copiado"; setTimeout(() => ($("#txCopy").lastChild!.textContent = EN ? "Copy" : "Copiar"), 1500); });
  $("#txDl").addEventListener("click", () => {
    const f = FORMATS.find((x) => x.id === fmt)!;
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([out], { type: "text/plain;charset=utf-8" }));
    a.download = `maktub.${f.ext}`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  });
  on("mk:theme", render);
  // vindo do criador: #pal=meu-x
  const h = new URLSearchParams(location.hash.slice(1)).get("pal");
  if (h && PALS[h]) { boxes().forEach((b) => (b.checked = b.value === h)); $$("#txPreset button").forEach((b) => b.setAttribute("aria-pressed", "false")); render(); }
  else preset("auto");

  return () => offs.forEach((f) => f());
}

export default function TokenExport() {
  useEffect(() => mount(), []);
  return <div style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: HTML }} />;
}
