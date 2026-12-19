// Mostra as cores do tema que está ativo agora, com o contraste de cada uma. Muda junto com o painel de tema.
import { pal, accentFor, contrast, sysOn, accName } from "../scripts/theme.js";
import { useTheme } from "./useTheme.js";

const rows = [
  ["Fundo", "bg"], ["Superfície", "surf"], ["Superfície 2", "surf2"], ["Texto", "ink", "bg"], ["Texto suave", "mute", "surf"],
  ["Principal", "accent", "bg"], ["Texto na principal", "on", "accent"], ["Destaque 2", "acc2"], ["Destaque 3", "acc3"],
  ["Deu certo", "ok", "bg"], ["Deu errado", "err", "bg"], ["Atenção", "warn", "bg"],
];

export default function PaletteLive() {
  useTheme();
  const p = { ...pal() };
  p.accent = accentFor(p);
  p.on = getComputedStyle(document.documentElement).getPropertyValue("--on-accent").trim() || p.on;
  const an = accName(p);
  return (
    <div className="pl">
      <div className="pl-head"><b>{p.n}</b><span className="mute">{"cor principal: " + (sysOn() ? "a do sistema" : an ? an[0].toUpperCase() + an.slice(1) : "da paleta")}</span></div>
      <div className="pl-grid">
        {rows.map(([n, k, vs]) => {
          const r = vs ? contrast(p[k], p[vs]).toFixed(1).replace(".", ",") + ":1" : "";
          return <div key={k} className="pl-c"><i style={{ "--c": p[k] }}></i><div>{n}<small>{p[k]}{r ? " · " + r : ""}</small></div></div>;
        })}
      </div>
    </div>
  );
}
