// O site é uma página só: a moldura (barra, painel de tema, status, Prompt) e o fundo vivo ficam montados,
// e só o conteúdo troca. Antes cada clique recarregava tudo: fontes, WebGL, os 5 CSS de ícones.
import { Component, lazy, Suspense, useEffect, useLayoutEffect, useRef } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router";
import { flushSync } from "react-dom";
import TopBar from "./components/TopBar.jsx";
import StatusBar from "./components/StatusBar.jsx";
import Prompt from "./components/Prompt.jsx";
import Docs from "./components/Docs.jsx";
import Home from "./Home.jsx";
import HomeEn from "./HomeEn.jsx";
import { langOf, pagesFor, t } from "./i18n.js";
import { initShell } from "./scripts/ui.js";
import { initPage } from "./scripts/page.js";
import { paint } from "./scripts/icons.js";

// cada página MDX vira um pedaço separado, baixado só quando abre (e antes, quando o mouse passa no link)
const files = import.meta.glob("./pages/**/*.mdx");
const pathOf = (f) => f.replace("./pages", "").replace(/index\.mdx$/, "").replace(/\.mdx$/, "/");
const LOADERS = Object.fromEntries(Object.entries(files).map(([f, load]) => [pathOf(f), load]));
// a página MDX vem com o frontmatter (title, lead, section) e entra no layout de documentação
// se o pedaço da página falhar (site atualizado no meio da visita), recarrega uma vez pra pegar a versão nova
const retry = (href, load) => () => load().then((m) => { sessionStorage.removeItem("mk-retry"); return m; }, (e) => {
  if (sessionStorage.getItem("mk-retry") !== href) { sessionStorage.setItem("mk-retry", href); location.assign(href); return new Promise(() => {}); }
  throw e;
});
const PAGE = Object.fromEntries(Object.entries(LOADERS).map(([href, load]) => [href, lazy(() => retry(href, load)().then((m) => ({
  default: () => <Docs {...m.frontmatter}><m.default /></Docs>,
})))]));
// as páginas dos dois idiomas: /x/ em português e /en/x/ em inglês
const PAGES = [...pagesFor("pt"), ...pagesFor("en")];
const META = Object.fromEntries(PAGES.map((p) => [p.href, p]));
const LANG = langOf(location.pathname); // a troca de idioma recarrega a página
const L = t(LANG);
const READY = pagesFor(LANG).filter((p) => p.pronto);
const norm = (p) => (p.endsWith("/") ? p : p + "/");

function MdxPage({ href }) {
  const C = PAGE[href];
  const m = META[href] ?? {};
  // o título e o resumo vêm do frontmatter; enquanto carrega, usa o que está no mapa do site
  return (
    <Suspense fallback={<Docs title={m.t} section={m.sec} lead={m.d}><p className="mute">{LANG === "en" ? "Loading…" : "Carregando…"}</p></Docs>}>
      <C />
    </Suspense>
  );
}

// uma página quebrada não derruba o site: mostra o erro dentro da moldura
class Guard extends Component {
  state = { err: null };
  static getDerivedStateFromError(err) { return { err }; }
  componentDidUpdate(prev) { if (prev.k !== this.props.k && this.state.err) this.setState({ err: null }); }
  render() {
    if (!this.state.err) return this.props.children;
    return (
      <Docs title={LANG === "en" ? "This page broke" : "Esta página quebrou"} section="Maktub" lead={LANG === "en" ? "Something in the content failed to render." : "Algo no conteúdo deu erro ao desenhar."}>
        <div className="alert" role="alert"><i data-ic="x-circle"></i><div><b>{LANG === "en" ? "Error" : "Erro"}</b><p><code>{String(this.state.err.message || this.state.err)}</code></p></div></div>
      </Docs>
    );
  }
}

function Soon({ href }) {
  const p = META[href];
  return (
    <Docs title={p.t} section={p.sec} lead={LANG === "en" ? "This page is still being written." : "Esta página ainda está sendo escrita."}>
      <p>{LANG === "en" ? "It comes in one of the next versions of the site. Meanwhile, here is what is ready:" : "Ela entra numa das próximas versões do site. Enquanto isso, dá pra ver o que já está pronto:"}</p>
      <ul>{READY.map((r) => <li key={r.href}><a href={r.href}>{r.t}</a> <span className="mute">· {r.sec}</span></li>)}</ul>
    </Docs>
  );
}
function NotFound() {
  if (LANG === "en") return (
    <Docs title="Page not found" section="Maktub" lead="This address does not exist on the site.">
      <p>Use the Prompt (<kbd>Ctrl K</kbd>) to find what you are looking for, or go back <a href="/en/">home</a>.</p>
    </Docs>
  );
  return (
    <Docs title="Página não encontrada" section="Maktub" lead="Esse endereço não existe no site.">
      <p>Use o Prompt (<kbd>Ctrl K</kbd>) pra achar o que procura, ou volte pro <a href="/">início</a>.</p>
    </Docs>
  );
}

export default function App() {
  const loc = useLocation();
  const nav = useNavigate();
  const here = norm(loc.pathname);
  const main = useRef(null);
  const section = here === "/" || here === "/en/" ? "Maktub" : META[here]?.sec ?? "Maktub";

  // moldura pronta: liga painel de tema, menu e Prompt uma vez
  useEffect(() => { initShell(); }, []);

  // links comuns dentro das páginas (<a href="/...">) também trocam sem recarregar, com a mola da troca de tela
  useEffect(() => {
    const go = (e) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest("a[href]");
      if (!a || a.target || a.hasAttribute("download") || a.hasAttribute("data-reload")) return;
      const u = new URL(a.href, location.href);
      if (u.origin !== location.origin || /\.[a-z0-9]+$/i.test(u.pathname)) return;
      e.preventDefault();
      if (u.pathname === location.pathname && u.hash) { location.hash = u.hash; return; }
      const to = norm(u.pathname) + u.search + u.hash;
      if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const vt = document.startViewTransition(() => flushSync(() => nav(to)));
        vt.ready.catch(() => {}); vt.finished.catch(() => {}); vt.updateCallbackDone.catch(() => {});
      } else nav(to);
    };
    // pré-carrega o pedaço da página quando o mouse passa no link
    const pre = (e) => { const a = e.target.closest?.("a[href^='/']"); if (a) LOADERS[norm(new URL(a.href).pathname)]?.(); };
    document.addEventListener("click", go);
    document.addEventListener("pointerover", pre, { passive: true });
    return () => { document.removeEventListener("click", go); document.removeEventListener("pointerover", pre); };
  }, [nav]);

  // a cada página: rola pro topo (ou pra âncora), fecha o menu, marca o título e liga os exemplos
  useLayoutEffect(() => {
    if (loc.hash) document.getElementById(decodeURIComponent(loc.hash.slice(1)))?.scrollIntoView();
    else window.scrollTo(0, 0);
    document.getElementById("top")?.classList.remove("open");
  }, [here]);
  useEffect(() => {
    const t = META[here]?.t;
    document.title = here === "/" || here === "/en/" ? L.tagline : t ? `${t} · Maktub` : "Maktub";
    // o conteúdo pode chegar depois (página carregando): repete quando mudar
    const run = () => { if (main.current) { initPage(main.current); paint(main.current); } };
    run();
    const mo = new MutationObserver(() => { mo.disconnect(); requestAnimationFrame(run); });
    mo.observe(main.current, { childList: true, subtree: true });
    const stop = setTimeout(() => mo.disconnect(), 4000);
    return () => { mo.disconnect(); clearTimeout(stop); };
  }, [here]);

  return (
    <>
      <a className="skip" href="#conteudo">{L.skip}</a>
      <TopBar section={section} />
      <main id="conteudo" ref={main}>
        <Guard k={here}><Routes>
          <Route path="/" element={<Home />} />
          <Route path="/en/" element={<HomeEn />} />
          {PAGES.map((p) => <Route key={p.href} path={p.href} element={PAGE[p.href] ? <MdxPage href={p.href} /> : <Soon href={p.href} />} />)}
          <Route path="*" element={<NotFound />} />
        </Routes></Guard>
      </main>
      <StatusBar section={section} />
      <Prompt />
    </>
  );
}
