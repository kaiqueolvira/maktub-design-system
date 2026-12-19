// Mostra as cores do tema que está ativo agora, com o contraste de cada uma. Muda junto com o painel de tema.
import { pal, accentFor, contrast, sysOn, accName } from "../scripts/theme.js";
import { useTheme } from "./useTheme.js";

const EN = document.documentElement.lang === "en";
const rows = EN ? [
  ["Background", "bg"], ["Surface", "surf"], ["Surface 2", "surf2"], ["Text", "ink", "bg"], ["Muted text", "mute", "surf"],
  ["Accent", "accent", "bg"], ["Text on accent", "on", "accent"], ["Highlight 2", "acc2"], ["Highlight 3", "acc3"],
  ["Success", "ok", "bg"], ["Error", "err", "bg"], ["Warning", "warn", "bg"],
] : [
  ["Fundo", "bg"], ["Superfície", "surf"], ["Superfície 2", "surf2"], ["Texto", "ink", "bg"], ["Texto suave", "mute", "surf"],
  ["Principal", "accent", "bg"], ["Texto na principal", "on", "accent"], ["Destaque 2", "acc2"], ["Destaque 3", "acc3"],
  ["Deu certo", "ok", "bg"], ["Deu errado", "err", "bg"], ["Atenção", "warn", "bg"],
];
const num = (n) => (EN ? n.toFixed(1) : n.toFixed(1).replace(".", ","));

export default function PaletteLive() {
  useTheme();
  const p = { ...pal() };
  p.accent = accentFor(p);
  p.on = getComputedStyle(document.documentElement).getPropertyValue("--on-accent").trim() || p.on;
  const an = accName(p);
  return (
    <div className="pl">
      <div className="pl-head"><b>{p.n}</b><span className="mute">{(EN ? "accent color: " : "cor principal: ") + (sysOn() ? (EN ? "system color" : "a do sistema") : an ? an[0].toUpperCase() + an.slice(1) : (EN ? "the palette's own" : "da paleta"))}</span></div>
      <div className="pl-grid">
        {rows.map(([n, k, vs]) => {
          const r = vs ? num(contrast(p[k], p[vs])) + ":1" : "";
          return <div key={k} className="pl-c"><i style={{ "--c": p[k] }}></i><div>{n}<small>{p[k]}{r ? " · " + r : ""}</small></div></div>;
        })}
      </div>
    </div>
  );
}
