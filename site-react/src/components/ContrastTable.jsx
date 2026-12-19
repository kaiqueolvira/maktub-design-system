// Contraste das 19 paletas, par a par. Texto 4,5:1; principal e ícones de evento 3:1.
import THEME from "../generated/theme.json";
import { contrast as cr } from "../scripts/theme.js";

const sky = THEME.accents.find((a) => a.id === "sky");
const rows = Object.entries(THEME.palettes).map(([id, p]) => {
  const acc = p.grp.startsWith("Oficiais") ? (p.sc === "light" ? sky.light : sky.dark) : p.accent;
  const bgs = [p.bg, p.surf, p.surf2];
  const min = (c) => Math.min(...bgs.map((b) => cr(c, b)));
  return { id, n: p.n, ink: min(p.ink), mute: min(p.mute), acc: min(acc), ev: Math.min(...["ok", "err", "warn"].map((k) => min(p[k]))) };
});
const EN = document.documentElement.lang === "en";
const f = (n) => (EN ? n.toFixed(1) : n.toFixed(1).replace(".", ","));

export default function ContrastTable() {
  return (
    <>
      <div className="ctab">
        <table>
          {EN
            ? <thead><tr><th>Palette</th><th>Text <small>4.5</small></th><th>Muted text <small>4.5</small></th><th>Accent <small>3</small></th><th>Events <small>3</small></th></tr></thead>
            : <thead><tr><th>Paleta</th><th>Texto <small>4,5</small></th><th>Texto suave <small>4,5</small></th><th>Principal <small>3</small></th><th>Eventos <small>3</small></th></tr></thead>}
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}><td>{r.n}</td>{[[r.ink, 4.5], [r.mute, 4.5], [r.acc, 3], [r.ev, 3]].map(([n, lim], i) => <td key={i} className={"n" + (n >= lim ? "" : " no")}>{f(n)}{n >= lim ? "" : " ✗"}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
      {EN
        ? <p className="ctab-note">The lowest contrast of each color against the background and the two surfaces. The accent is Sky in the Catppuccin palettes and the palette's own color in the others.</p>
        : <p className="ctab-note">O menor contraste de cada cor contra o fundo e as duas superfícies. A principal é o Sky nas paletas Catppuccin e a cor da própria paleta nas outras.</p>}
    </>
  );
}
