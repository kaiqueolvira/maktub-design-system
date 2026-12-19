// Barra superior em vidro fino e o painel de tema (vidro grosso). O comportamento fica em scripts/ui.js.
import { Link, useLocation } from "react-router";
import { grpName, langOf, navFor, other, t } from "../i18n.js";
import THEME from "../generated/theme.json";

const groups = [...new Set(Object.values(THEME.palettes).map((p) => p.grp))];
const first = (s) => (s.items.find((i) => i.pronto) ?? s.items[0]).href;

export default function TopBar({ section }) {
  const here = useLocation().pathname;
  const lang = langOf(here);
  const L = t(lang);
  const NAV = navFor(lang);
  return (
    <header className="top" id="top">
      <nav className="topbar g fino" aria-label={L.mainNav}>
        <Link className="logo" to={lang === "en" ? "/en/" : "/"}><span className="mark" aria-hidden="true"></span>Maktub</Link>
        <div className="links" id="links">
          {NAV.map((s) => <Link key={s.t} to={first(s)} aria-current={section === s.t ? "page" : undefined}>{s.t}</Link>)}
        </div>
        <button className="search" id="openPrompt" aria-haspopup="dialog"><i data-ic="magnifying-glass"></i><span>{L.search}</span><kbd>Ctrl K</kbd></button>
        {/* a troca de idioma recarrega a página: os textos dos scripts leem o idioma uma vez */}
        <a className="btn gh lang" href={other(here)} data-reload="" hrefLang={lang === "en" ? "pt-BR" : "en"} title={L.switchLangLabel} aria-label={L.switchLangLabel}>{L.switchLangShort}</a>
        <button className="btn gh ico" id="themeBtn" aria-expanded="false" aria-controls="tp" title={L.theme} aria-label={L.theme}><i data-ic="palette"></i></button>
        <button className="btn gh ico menu-btn" id="menuBtn" aria-expanded="false" aria-controls="links" aria-label={L.menu}><i data-ic="list"></i></button>
      </nav>

      <div className="tp g grosso" id="tp" role="dialog" aria-label={L.theme} hidden>
        <div>
          <h3>{L.theme}</h3>
          <select id="tpPal" aria-label={L.theme} defaultValue="auto">
            <option value="auto">{L.auto}</option>
            {groups.map((g) => (
              <optgroup key={g} label={grpName(g, lang)}>
                {Object.entries(THEME.palettes).filter(([, p]) => p.grp === g).map(([id, p]) => <option key={id} value={id}>{p.n}</option>)}
              </optgroup>
            ))}
          </select>
        </div>
        <div>
          <h3>{L.accent}</h3>
          <div className="dots" id="tpAcc">
            <button className="dot" data-sys="" title={L.sysColor} aria-label={L.sysColor} aria-pressed="false" hidden><i data-ic="device-mobile"></i></button>
            {THEME.accents.map((a) => <button key={a.id} className="dot" data-acc={a.id} style={{ "--c": a.dark }} title={a.n} aria-label={a.n} aria-pressed="false"></button>)}
            <input type="color" id="tpPick" aria-label={L.anyColor} />
          </div>
          <small id="tpNote"></small>
        </div>
        <div>
          <h3>{L.wall}</h3>
          <div className="seg" id="tpWall">
            <button data-w="lava" aria-pressed="false"><i data-ic="lamp"></i>{L.lava}</button>
            <button data-w="bolhas" aria-pressed="false"><i data-ic="circles-three"></i>{L.bubbles}</button>
            <button data-w="crt" aria-pressed="false"><i data-ic="monitor"></i>{L.lcd}</button>
          </div>
          <small id="tpSaver" hidden>{L.saver}</small>
        </div>
        <div>
          <h3>{L.wallColor}</h3>
          <div className="dots" id="tpWc">
            <button className="btn sec p" data-wc="" aria-pressed="false">{L.sameAsAccent}</button>
            <button className="dot" data-wc="sys" title={L.sysColor} aria-label={L.wallSys} aria-pressed="false" hidden><i data-ic="device-mobile"></i></button>
            <input type="color" id="tpWcPick" aria-label={L.wallPick} />
          </div>
        </div>
        <button className="btn sec" id="tpReset"><i data-ic="arrow-counter-clockwise"></i>{L.reset}</button>
      </div>
    </header>
  );
}
