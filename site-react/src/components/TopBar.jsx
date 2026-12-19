// Barra superior em vidro fino e o painel de tema (vidro grosso). O comportamento fica em scripts/ui.js.
import { Link } from "react-router";
import { NAV } from "../data/nav.js";
import THEME from "../generated/theme.json";

const groups = [...new Set(Object.values(THEME.palettes).map((p) => p.grp))];
const first = (s) => (s.items.find((i) => i.pronto) ?? s.items[0]).href;

export default function TopBar({ section }) {
  return (
    <header className="top" id="top">
      <nav className="topbar g fino" aria-label="Principal">
        <Link className="logo" to="/"><span className="mark" aria-hidden="true"></span>Maktub</Link>
        <div className="links" id="links">
          {NAV.map((s) => <Link key={s.t} to={first(s)} aria-current={section === s.t ? "page" : undefined}>{s.t}</Link>)}
        </div>
        <button className="search" id="openPrompt" aria-haspopup="dialog"><i data-ic="magnifying-glass"></i><span>Buscar</span><kbd>Ctrl K</kbd></button>
        <button className="btn gh ico" id="themeBtn" aria-expanded="false" aria-controls="tp" title="Tema" aria-label="Tema"><i data-ic="palette"></i></button>
        <button className="btn gh ico menu-btn" id="menuBtn" aria-expanded="false" aria-controls="links" aria-label="Menu"><i data-ic="list"></i></button>
      </nav>

      <div className="tp g grosso" id="tp" role="dialog" aria-label="Tema" hidden>
        <div>
          <h3>Tema</h3>
          <select id="tpPal" aria-label="Tema" defaultValue="auto">
            <option value="auto">Automático: Mocha no escuro, Latte no claro</option>
            {groups.map((g) => (
              <optgroup key={g} label={g}>
                {Object.entries(THEME.palettes).filter(([, p]) => p.grp === g).map(([id, p]) => <option key={id} value={id}>{p.n}</option>)}
              </optgroup>
            ))}
          </select>
        </div>
        <div>
          <h3>Cor principal</h3>
          <div className="dots" id="tpAcc">
            <button className="dot" data-sys="" title="Cor do sistema" aria-label="Cor do sistema" aria-pressed="false" hidden><i data-ic="device-mobile"></i></button>
            {THEME.accents.map((a) => <button key={a.id} className="dot" data-acc={a.id} style={{ "--c": a.dark }} title={a.n} aria-label={a.n} aria-pressed="false"></button>)}
            <input type="color" id="tpPick" aria-label="Escolher qualquer cor" />
          </div>
          <small id="tpNote"></small>
        </div>
        <div>
          <h3>Fundo</h3>
          <div className="seg" id="tpWall">
            <button data-w="lava" aria-pressed="false"><i data-ic="lamp"></i>Lava</button>
            <button data-w="bolhas" aria-pressed="false"><i data-ic="circles-three"></i>Bolhas</button>
            <button data-w="crt" aria-pressed="false"><i data-ic="monitor"></i>LCD</button>
          </div>
          <small id="tpSaver" hidden>Bateria baixa: o fundo virou o LCD pra economizar.</small>
        </div>
        <div>
          <h3>Cor do fundo</h3>
          <div className="dots" id="tpWc">
            <button className="btn sec p" data-wc="" aria-pressed="false">Igual à principal</button>
            <button className="dot" data-wc="sys" title="Cor do sistema" aria-label="Fundo na cor do sistema" aria-pressed="false" hidden><i data-ic="device-mobile"></i></button>
            <input type="color" id="tpWcPick" aria-label="Escolher a cor do fundo" />
          </div>
        </div>
        <button className="btn sec" id="tpReset"><i data-ic="arrow-counter-clockwise"></i>Voltar pro padrão</button>
      </div>
    </header>
  );
}
