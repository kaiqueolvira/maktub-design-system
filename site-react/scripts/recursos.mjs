// A página Recursos baixa arquivos montados pelo script do site em Astro (zips da marca,
// do ícone de app e o kit do FigCraft). Gera lá e copia pra public/recursos/ daqui (fora do git).
import { execFileSync } from "node:child_process";
import { cpSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const AQUI = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = join(AQUI, "..", "site");
execFileSync(process.execPath, [join(SITE, "scripts", "recursos.mjs")], { stdio: "inherit" });
cpSync(join(SITE, "public", "recursos"), join(AQUI, "public", "recursos"), { recursive: true });
console.log("recursos: copiados pra public/recursos/");
