// Peças que as páginas MDX usam sem importar. <script>{`...`}</script> nas páginas roda quando a página abre
// (no Astro o navegador rodava sozinho; no React um <script> desenhado não roda).
import { useEffect } from "react";

function InlineScript({ children, src, type }) {
  useEffect(() => {
    if (src || type === "module") return; // exemplos de código, não código do site
    const code = [].concat(children ?? []).join("");
    if (!code.trim()) return;
    // espera o resto da página entrar no DOM
    const id = requestAnimationFrame(() => { try { new Function(code)(); } catch (e) { console.error("script da página:", e); } });
    return () => cancelAnimationFrame(id);
  }, []);
  return null;
}

export function useMDXComponents(components) {
  return { MkScript: InlineScript, ...components };
}
