// Laboratório da equação do traço: tamanho, negrito e selecionado.
import { useState } from "react";
import { stroke, weight, NAMES } from "../scripts/icons.js";

export default function IconLab() {
  const [z, setZ] = useState(16), [b, setB] = useState(false), [sel, setSel] = useState(false);
  const N = +b;
  return (
    <div className="ilab preview">
      <div className="stage"><span className={"ilab-s" + (sel ? " on" : "")} style={{ fontSize: z, fontWeight: N ? 700 : 400 }}><i data-ic="folder-simple"></i>Projetos</span></div>
      <div className="bar">
        <label>Tamanho <input type="range" min="10" max="72" value={z} onChange={(e) => setZ(+e.target.value)} aria-label="Tamanho da fonte" /> <output>{z} px</output></label>
        <label><input type="checkbox" className="ck" checked={b} onChange={(e) => setB(e.target.checked)} />Negrito</label>
        <label><input type="checkbox" className="ck" checked={sel} onChange={(e) => setSel(e.target.checked)} />Selecionado</label>
        <span style={{ marginLeft: "auto", fontFamily: "var(--mono)" }}>{`t = ${stroke(z, N).toFixed(2).replace(".", ",")} px → ${sel ? "preenchido" : NAMES[weight(z, N, z * 1.25)]}`}</span>
      </div>
    </div>
  );
}
