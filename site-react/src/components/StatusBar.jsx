// Barra de status no jeito do vim: segmentos em mono. O segmento do tema é preenchido pelo ui.js.
import THEME from "../generated/theme.json";

export default function StatusBar({ section }) {
  return (
    <footer className="status">
      <div className="wrap">
        <span className="seg-s a">MAKTUB</span>
        <span className="seg-s">v{THEME.version}</span>
        <span className="seg-s" id="sbTheme">tema</span>
        <span className="seg-s">{section}</span>
        <span className="sp"></span>
        <span>Feito com o próprio Maktub</span>
        <a href="/novidades/">Novidades</a>
        <a href="/privacidade/">Privacidade</a>
        <a href="/agradecimentos/">Agradecimentos</a>
        <a href="/tokens/maktub.tokens.json">tokens.json</a>
      </div>
    </footer>
  );
}
