// Abas de código: uma por linguagem. A escolha vale pro site inteiro (ui.js guarda e repete em toda página).
import { useId } from "react";
import Code from "./Code.jsx";

const EN = document.documentElement.lang === "en";

export default function CodeTabs({ items, id }) {
  const auto = useId().replace(/[^a-z0-9]/gi, "");
  const base = id ?? "t" + auto;
  return (
    <div className="tabs">
      <div role="tablist" aria-label={EN ? "Language" : "Linguagem"}>
        {items.map((it, i) => (
          <button key={i} role="tab" id={`${base}-b${i}`} aria-controls={`${base}-p${i}`} aria-selected={i === 0 ? "true" : "false"} tabIndex={i === 0 ? 0 : -1} data-lang={it.label}>{it.label}</button>
        ))}
        <button className="btn gh p copy" type="button"><i data-ic="copy"></i><span>{EN ? "Copy" : "Copiar"}</span></button>
      </div>
      {items.map((it, i) => (
        <div key={i} role="tabpanel" id={`${base}-p${i}`} aria-labelledby={`${base}-b${i}`} hidden={i !== 0}>
          <Code code={it.code} lang={it.lang} />
        </div>
      ))}
    </div>
  );
}
