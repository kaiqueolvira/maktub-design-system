// O Prompt (Ctrl K): vidro regular, linha "mk>" e a lista de páginas. Filtro e teclado ficam no ui.js.
import { Link } from "react-router";
import { langOf, pagesFor, t } from "../i18n.js";

// o idioma não muda sem recarregar (a troca de idioma recarrega), então a lista é montada uma vez
const lang = langOf(location.pathname);
const L = t(lang);
const items = [{ t: L.home, href: lang === "en" ? "/en/" : "/", sec: "Maktub", pronto: true }, ...pagesFor(lang)].filter((p) => p.pronto);

export default function Prompt() {
  return (
    <dialog className="prompt" id="prompt" aria-label={L.promptLabel}>
      <div className="box g grosso">
        <div className="line"><b>mk&gt;</b><input id="promptIn" placeholder={L.promptPh} autoComplete="off" spellCheck="false" aria-controls="promptList" /></div>
        <ul id="promptList">
          {items.map((p) => <li key={p.href}><Link to={p.href} data-q={`${p.t} ${p.sec} ${p.d ?? ""}`.toLowerCase()} onClick={(e) => e.currentTarget.closest("dialog").close()}>{p.t}<small>{p.sec}</small></Link></li>)}
        </ul>
        <p className="empty" id="promptEmpty" hidden>{L.nothing}</p>
      </div>
    </dialog>
  );
}
