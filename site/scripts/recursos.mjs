// Monta os arquivos pra baixar da página Recursos em public/recursos/ (fora do git).
// Sem dependência: o .zip é escrito na mão (deflate do zlib do Node e o cabeçalho do formato ZIP).
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync, statSync, copyFileSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { deflateRawSync, crc32 } from "node:zlib";

const SITE = join(dirname(fileURLToPath(import.meta.url)), "..");
const RAIZ = join(SITE, "..");
const OUT = join(SITE, "public", "recursos");
mkdirSync(OUT, { recursive: true });

const arquivos = (dir) => existsSync(dir)
  ? readdirSync(dir).flatMap((n) => { const p = join(dir, n); return statSync(p).isDirectory() ? arquivos(p) : [p]; })
  : [];

function zip(destino, entradas) {
  const partes = [], central = [];
  let pos = 0;
  for (const { nome, dados } of entradas) {
    const n = Buffer.from(nome, "utf8");
    const comp = deflateRawSync(dados, { level: 9 });
    const crc = crc32(dados) >>> 0;
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(20, 4); local.writeUInt16LE(0x0800, 6); local.writeUInt16LE(8, 8);
    local.writeUInt32LE(0x5d930000, 10); // data fixa (19/12/2026), pro arquivo sair igual a cada build
    local.writeUInt32LE(crc, 14); local.writeUInt32LE(comp.length, 18); local.writeUInt32LE(dados.length, 22);
    local.writeUInt16LE(n.length, 26); local.writeUInt16LE(0, 28);
    partes.push(local, n, comp);
    const c = Buffer.alloc(46);
    c.writeUInt32LE(0x02014b50, 0); c.writeUInt16LE(20, 4); c.writeUInt16LE(20, 6); c.writeUInt16LE(0x0800, 8); c.writeUInt16LE(8, 10);
    c.writeUInt32LE(0x5d930000, 12); c.writeUInt32LE(crc, 16); c.writeUInt32LE(comp.length, 20); c.writeUInt32LE(dados.length, 24);
    c.writeUInt16LE(n.length, 28); c.writeUInt32LE(pos, 42);
    central.push(c, n);
    pos += 30 + n.length + comp.length;
  }
  const dir = Buffer.concat(central);
  const fim = Buffer.alloc(22);
  fim.writeUInt32LE(0x06054b50, 0); fim.writeUInt16LE(entradas.length, 8); fim.writeUInt16LE(entradas.length, 10);
  fim.writeUInt32LE(dir.length, 12); fim.writeUInt32LE(pos, 16);
  writeFileSync(destino, Buffer.concat([...partes, dir, fim]));
}

const pasta = (dir, prefixo) => arquivos(join(RAIZ, dir)).map((p) => ({ nome: prefixo + relative(join(RAIZ, dir), p).replaceAll("\\", "/"), dados: readFileSync(p) }));

// marca: símbolo, wordmark, horizontal, empilhado, favicon e PNGs, com o README de uso
const marca = ["simbolo", "wordmark", "horizontal", "empilhado", "favicon", "png"].flatMap((d) => pasta(`logo/${d}`, `maktub-marca/${d}/`));
if (existsSync(join(RAIZ, "logo/README.md"))) marca.push({ nome: "maktub-marca/LEIA.md", dados: readFileSync(join(RAIZ, "logo/README.md")) });
if (marca.length) zip(join(OUT, "maktub-marca.zip"), marca);

// ícone de app: os modelos em SVG e os PNGs prontos
const icone = [...pasta("logo/icone-app", "maktub-icone-app/"), ...pasta("logo/png", "maktub-icone-app/png/").filter((e) => /icone-app|apple-touch/.test(e.nome))];
if (icone.length) zip(join(OUT, "maktub-icone-app.zip"), icone);

// kit de design do FigCraft, como está no projeto
const kit = join(RAIZ, "figcraft/maktub-kit.figcraft");
if (existsSync(kit)) copyFileSync(kit, join(OUT, "maktub-kit.figcraft"));

const tam = (f) => existsSync(join(OUT, f)) ? (statSync(join(OUT, f)).size / 1024 / 1024).toFixed(1) + " MB" : "—";
writeFileSync(join(OUT, "tamanhos.json"), JSON.stringify({ marca: tam("maktub-marca.zip"), icone: tam("maktub-icone-app.zip"), kit: tam("maktub-kit.figcraft") }));
console.log("recursos:", marca.length, "arquivos da marca,", icone.length, "do ícone, kit", tam("maktub-kit.figcraft"));
