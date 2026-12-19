// Páginas de documentação: topo sobre o fundo vivo, barra lateral e "anterior / próxima".
import { Link, useLocation } from "react-router";
import { langOf, navFor, pagesFor, t } from "../i18n.js";

export default function Docs({ title, lead, section, children }) {
  const here = useLocation().pathname;
  const lang = langOf(here);
  const L = t(lang);
  const NAV = navFor(lang);
  const READY = pagesFor(lang).filter((p) => p.pronto);
  const i = READY.findIndex((p) => p.href === here);
  const prev = i > 0 ? READY[i - 1] : null;
  const mine = NAV.find((s) => s.items.some((p) => p.href === here));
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
        <details className="secnav" key={"m" + here}>
          <summary><i data-ic={mine?.ic ?? "list"}></i><span>{section}</span><b>{title}</b></summary>
          <div>{(mine?.items ?? []).map((p) => <Link key={p.href} to={p.href} className={p.pronto ? undefined : "soon"} aria-current={p.href === here ? "page" : undefined}>{p.t}{!p.pronto && <small>{L.soon}</small>}</Link>)}</div>
        </details>
        <nav className="side" aria-label={L.sections}>
          {NAV.map((s) => (
            <details key={s.t + (s === mine ? here : "")} open={s === mine}>
              <summary><i data-ic={s.ic}></i>{s.t}</summary>
              {s.items.map((p) => <Link key={p.href} to={p.href} className={p.pronto ? undefined : "soon"} aria-current={p.href === here ? "page" : undefined}>{p.t}{!p.pronto && <small>{L.soon}</small>}</Link>)}
            </details>
          ))}
        </nav>
        <article>
          <div className="prose" key={here}>{children}</div>
          <nav className="pn" aria-label={L.prevNext}>
            {prev && <Link to={prev.href}><small>{L.prev}</small>{prev.t}</Link>}
            {next && <Link className="next" to={next.href}><small>{L.next}</small>{next.t}</Link>}
          </nav>
        </article>
        <aside className="toc" aria-label={L.onThisPage} hidden key={"t" + here}></aside>
      </div>
    </>
  );
}
