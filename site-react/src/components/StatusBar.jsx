// Barra de status no jeito do vim: segmentos em mono. O segmento do tema é preenchido pelo ui.js.
import { useLocation } from "react-router";
import THEME from "../generated/theme.json";
import { langOf, t } from "../i18n.js";

export default function StatusBar({ section }) {
  const lang = langOf(useLocation().pathname);
  const L = t(lang);
  const P = lang === "en" ? "/en" : "";
  return (
    <footer className="status">
      <div className="wrap">
        <span className="seg-s a">MAKTUB</span>
        <span className="seg-s">v{THEME.version}</span>
        <span className="seg-s" id="sbTheme">tema</span>
        <span className="seg-s">{section}</span>
        <span className="sp"></span>
        <span>{L.madeWith}</span>
        <a href={P + "/novidades/"}>{lang === "en" ? "What's new" : "Novidades"}</a>
        <a href={P + "/privacidade/"}>{lang === "en" ? "Privacy" : "Privacidade"}</a>
        <a href={P + "/agradecimentos/"}>{lang === "en" ? "Thanks" : "Agradecimentos"}</a>
        <a href="/tokens/maktub.tokens.json">tokens.json</a>
      </div>
    </footer>
  );
}
