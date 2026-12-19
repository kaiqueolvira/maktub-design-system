// Página inicial em inglês (/en/), o mesmo desenho da Home.jsx. Página inicial: herói sobre o fundo vivo, as três ideias, o mesmo botão em toda plataforma e por onde ir.
import { Link } from "react-router";
import CodeTabs from "./components/CodeTabs.jsx";
import { BUTTON_EN as BUTTON } from "./data/samples.js";
import { navFor } from "./i18n.js";

const NAV = navFor("en");

const PLATS = [
  ["device-mobile", "iPhone and iPad"], ["desktop", "Mac"], ["android-logo", "Android"],
  ["windows-logo", "Windows (Rust)"], ["globe", "Web"],
];

export default function HomeEn() {
  return (
    <>
      <section className="hero wall" data-bubbles="18">
        <div className="wrap">
          <div className="onwall" style={{ maxWidth: 760 }}>
            <h1><span className="gota" aria-hidden="true"></span>Maktub</h1>
            <p className="lead">An independent design system for iPhone, iPad, Mac, Android, Windows and the web. Calm on the surface, alive underneath: glass with a terminal soul in front, a lava lamp behind.</p>
          </div>
          <div className="acts">
            <Link className="btn pri gg" to="/en/comecar/"><i data-ic="rocket-launch"></i>Get started</Link>
            <button className="btn gg glass g fino" onClick={(e) => { e.stopPropagation(); document.getElementById("themeBtn")?.click(); }}><i data-ic="palette"></i>Build my theme</button>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2>Three ideas</h2>
        <p>Everything in Maktub comes from three decisions. The rest follows from them.</p>
        <div className="grid">
          <div className="tile"><span className="ic"><i data-ic="square-half"></i></span><h3>Glass with a purpose</h3><p>Glass only on what floats: bars, menus, dialogs. Anything you read sits on a solid surface.</p></div>
          <div className="tile"><span className="ic"><i data-ic="terminal-window"></i></span><h3>Terminal soul</h3><p>Little blur, an accent-color border and CRT lines. The Prompt (Ctrl K) is the shortcut to everything.</p></div>
          <div className="tile"><span className="ic"><i data-ic="lamp"></i></span><h3>Live background</h3><p>A patterned lava lamp, bubbles with sun rays or LCD. The background reacts when something works or fails.</p></div>
        </div>
      </section>

      <section className="wrap section">
        <h2>The same button everywhere</h2>
        <p>The look is one. The code changes with the platform, and the tab you pick is remembered across the whole site.</p>
        <div className="split">
          <div className="preview wall"><div className="stage">
            <button className="btn pri"><i data-ic="paper-plane-tilt"></i>Publish</button>
            <button className="btn sec">Cancel</button>
            <button className="btn glass g fino"><i data-ic="sparkle"></i>Glass</button>
          </div></div>
          <CodeTabs items={BUTTON} id="home" />
        </div>
      </section>

      <section className="wrap section">
        <h2>Where to go</h2>
        <div className="grid">
          {NAV.map((s) => (
            <Link key={s.t} className="tile" to={(s.items.find((i) => i.pronto) ?? s.items[0]).href}><span className="ic"><i data-ic={s.ic}></i></span><h3>{s.t}</h3>
              <p>{s.items.filter((i) => i.pronto).map((i) => i.t).join(", ") || "Coming soon"}</p></Link>
          ))}
        </div>
        <div className="plats">
          {PLATS.map(([ic, t]) => <span key={t} className="plat"><i data-ic={ic}></i>{t}</span>)}
        </div>
      </section>
    </>
  );
}
