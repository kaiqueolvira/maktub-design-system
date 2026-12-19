// Troca de fundo dentro de uma página.
import { useEffect, useState } from "react";
import { set, state } from "../scripts/theme.js";

const EN = document.documentElement.lang === "en";

export default function WallSeg({ id }) {
  const [w, setW] = useState(state.w);
  useEffect(() => { const f = () => setW(state.w); addEventListener("mk:theme", f); return () => removeEventListener("mk:theme", f); }, []);
  const B = ([k, ic, t]) => <button key={k} data-w={k} aria-pressed={String(w === k)} onClick={() => set({ w: k })}><i data-ic={ic}></i>{t}</button>;
  return <div className="seg" id={id} style={{ width: 300, maxWidth: "100%" }}>{[["lava", "lamp", "Lava"], ["bolhas", "circles-three", EN ? "Bubbles" : "Bolhas"], ["crt", "monitor", "LCD"]].map(B)}</div>;
}
