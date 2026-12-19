// O Prompt (Ctrl K): vidro regular, linha "mk>" e a lista de páginas. Filtro e teclado ficam no ui.js.
import { Link } from "react-router";
import { PAGES } from "../data/nav.js";

const items = [{ t: "Início", href: "/", sec: "Maktub", pronto: true }, ...PAGES].filter((p) => p.pronto);

export default function Prompt() {
  return (
    <dialog className="prompt" id="prompt" aria-label="Buscar no site">
      <div className="box g grosso">
        <div className="line"><b>mk&gt;</b><input id="promptIn" placeholder="buscar página, componente ou token" autoComplete="off" spellCheck="false" aria-controls="promptList" /></div>
        <ul id="promptList">
          {items.map((p) => <li key={p.href}><Link to={p.href} data-q={`${p.t} ${p.sec} ${p.d ?? ""}`.toLowerCase()} onClick={(e) => e.currentTarget.closest("dialog").close()}>{p.t}<small>{p.sec}</small></Link></li>)}
        </ul>
        <p className="empty" id="promptEmpty" hidden>Nada encontrado.</p>
      </div>
    </dialog>
  );
}
