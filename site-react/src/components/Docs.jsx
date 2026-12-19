// Páginas de documentação: topo sobre o fundo vivo, barra lateral e "anterior / próxima".
import { Fragment } from "react";
import { Link, useLocation } from "react-router";
import { NAV, READY } from "../data/nav.js";

export default function Docs({ title, lead, section, children }) {
  const here = useLocation().pathname;
  const i = READY.findIndex((p) => p.href === here);
  const prev = i > 0 ? READY[i - 1] : null;
  const next = i >= 0 && i < READY.length - 1 ? READY[i + 1] : null;
  return (
    <>
      <header className="pagehead wall" data-bubbles="10" key={here}>
        <div className="wrap">
          <div className="onwall">
            <span className="crumb">{section}</span>
            <h1>{title}</h1>
            {lead && <p>{lead}</p>}
          </div>
        </div>
      </header>
      <div className="wrap docs">
        <nav className="side" aria-label="Seções">
          {NAV.map((s) => (
            <Fragment key={s.t}>
              <h4><i data-ic={s.ic}></i>{s.t}</h4>
              {s.items.map((p) => <Link key={p.href} to={p.href} className={p.pronto ? undefined : "soon"} aria-current={p.href === here ? "page" : undefined}>{p.t}{!p.pronto && <small>em breve</small>}</Link>)}
            </Fragment>
          ))}
        </nav>
        <article>
          <div className="prose" key={here}>{children}</div>
          <nav className="pn" aria-label="Anterior e próxima">
            {prev && <Link to={prev.href}><small>Anterior</small>{prev.t}</Link>}
            {next && <Link className="next" to={next.href}><small>Próxima</small>{next.t}</Link>}
          </nav>
        </article>
      </div>
    </>
  );
}
