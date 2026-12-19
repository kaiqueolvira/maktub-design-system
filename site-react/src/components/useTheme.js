// Redesenha o componente quando o tema muda (o evento mk:theme sai do theme.js).
import { useEffect, useState } from "react";
export function useTheme() {
  const [, bump] = useState(0);
  useEffect(() => { const f = () => bump((n) => n + 1); addEventListener("mk:theme", f); return () => removeEventListener("mk:theme", f); }, []);
}
