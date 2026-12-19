// Um bloco de código colorido (Catppuccin Latte no claro, Mocha no escuro).
// Mostra o texto puro até as cores chegarem, e só colore quando aparece na tela (aba escondida espera a vez).
import { useEffect, useRef, useState } from "react";
import { toHtml } from "../lib/highlight.js";

export default function Code({ code, lang }) {
  const src = String(code).trim();
  const [html, setHtml] = useState(null);
  const ref = useRef(null);
  useEffect(() => {
    let on = true;
    const io = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting)) return;
      io.disconnect();
      toHtml(src, lang).then((h) => on && h && setHtml(h));
    }, { rootMargin: "300px" });
    io.observe(ref.current);
    return () => { on = false; io.disconnect(); };
  }, [src, lang]);
  if (html) return <div className="mk-code" ref={ref} dangerouslySetInnerHTML={{ __html: html }} />;
  return <div className="mk-code" ref={ref}><pre className="astro-code"><code>{src}</code></pre></div>;
}
