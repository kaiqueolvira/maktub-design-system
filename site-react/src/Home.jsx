// Página inicial: herói sobre o fundo vivo, as três ideias, o mesmo botão em toda plataforma e por onde ir.
import { Link } from "react-router";
import CodeTabs from "./components/CodeTabs.jsx";
import { BUTTON } from "./data/samples.js";
import { NAV } from "./data/nav.js";

const PLATS = [
  ["device-mobile", "iPhone e iPad"], ["desktop", "Mac"], ["android-logo", "Android"],
  ["windows-logo", "Windows (Rust)"], ["globe", "Web"],
];

export default function Home() {
  return (
    <>
      <section className="hero wall" data-bubbles="18">
        <div className="wrap">
          <div className="onwall" style={{ maxWidth: 760 }}>
            <h1>Maktub</h1>
            <p className="lead">Um design system autoral pra iPhone, iPad, Mac, Android, Windows e web. Sóbrio na interface, vivo no fundo: vidro com alma de terminal na frente, lava lamp atrás.</p>
          </div>
          <div className="acts">
            <Link className="btn pri gg" to="/comecar/"><i data-ic="rocket-launch"></i>Começar</Link>
            <button className="btn gg glass g fino" onClick={(e) => { e.stopPropagation(); document.getElementById("themeBtn")?.click(); }}><i data-ic="palette"></i>Montar meu tema</button>
          </div>
          <div className="evbar onwall" style={{ width: "max-content", maxWidth: "100%" }}>
            <span>Testa um evento:</span>
            <button data-ev="ok">Deu certo</button><button data-ev="err">Deu errado</button><button data-ev="warn">Atenção</button>
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2>Três ideias</h2>
        <p>Tudo no Maktub sai de três decisões. O resto é consequência delas.</p>
        <div className="grid">
          <div className="tile"><span className="ic"><i data-ic="square-half"></i></span><h3>Vidro com propósito</h3><p>Vidro só no que flutua: barras, menus, diálogos. O que é leitura fica numa superfície sólida.</p></div>
          <div className="tile"><span className="ic"><i data-ic="terminal-window"></i></span><h3>Alma de terminal</h3><p>Pouco blur, borda na cor principal e linhas de CRT. O Prompt (Ctrl K) é o atalho pra tudo.</p></div>
          <div className="tile"><span className="ic"><i data-ic="lamp"></i></span><h3>Fundo vivo</h3><p>Lava lamp de padrão, bolhas com raios de sol ou LCD. O fundo reage quando algo dá certo ou errado.</p></div>
        </div>
      </section>

      <section className="wrap section">
        <h2>O mesmo botão em todo lugar</h2>
        <p>A cara é uma só. O código muda com a plataforma, e a aba que você escolher fica lembrada no site inteiro.</p>
        <div className="split">
          <div className="preview wall"><div className="stage">
            <button className="btn pri"><i data-ic="paper-plane-tilt"></i>Publicar</button>
            <button className="btn sec">Cancelar</button>
            <button className="btn glass g fino"><i data-ic="sparkle"></i>Vidro</button>
          </div></div>
          <CodeTabs items={BUTTON} id="home" />
        </div>
      </section>

      <section className="wrap section">
        <h2>Por onde ir</h2>
        <div className="grid">
          {NAV.map((s) => (
            <Link key={s.t} className="tile" to={(s.items.find((i) => i.pronto) ?? s.items[0]).href}><span className="ic"><i data-ic={s.ic}></i></span><h3>{s.t}</h3>
              <p>{s.items.filter((i) => i.pronto).map((i) => i.t).join(", ") || "Em breve"}</p></Link>
          ))}
        </div>
        <div className="plats">
          {PLATS.map(([ic, t]) => <span key={t} className="plat"><i data-ic={ic}></i>{t}</span>)}
        </div>
      </section>
    </>
  );
}
