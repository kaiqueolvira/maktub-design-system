// Português e inglês. A página em inglês mora no mesmo endereço com /en na frente (/componentes/botao/ → /en/componentes/botao/).
import { NAV } from "./data/nav.js";
import { SEC_EN, PAGE_EN } from "./data/nav.en.js";

export const langOf = (path) => (path === "/en" || path.startsWith("/en/") ? "en" : "pt");
export const toPt = (path) => (langOf(path) === "en" ? path.replace(/^\/en(?=\/|$)/, "") || "/" : path);
export const toEn = (path) => (langOf(path) === "en" ? path : "/en" + (path === "/" ? "/" : path));
export const other = (path) => (langOf(path) === "en" ? toPt(path) : toEn(path));

// o mapa do site no idioma da página
export function navFor(lang) {
  if (lang !== "en") return NAV;
  return NAV.map((s) => ({
    ...s,
    t: SEC_EN[s.t] ?? s.t,
    items: s.items.map((i) => ({ ...i, t: PAGE_EN[i.href]?.[0] ?? i.t, d: PAGE_EN[i.href]?.[1] ?? i.d, href: toEn(i.href) })),
  }));
}
export const pagesFor = (lang) => navFor(lang).flatMap((s) => s.items.map((i) => ({ ...i, sec: s.t })));

// os textos fixos do site (barra, tema, Prompt, rodapé)
const T = {
  pt: {
    htmlLang: "pt-BR",
    tagline: "Maktub: sóbrio na interface, vivo no fundo",
    desc: "Maktub: design system autoral pra iPhone, iPad, Mac, Android, Windows e web.",
    skip: "Pular pro conteúdo",
    mainNav: "Principal",
    search: "Buscar",
    theme: "Tema",
    menu: "Menu",
    auto: "Automático: Mocha no escuro, Latte no claro",
    accent: "Cor principal",
    sysColor: "Cor do sistema",
    anyColor: "Escolher qualquer cor",
    wall: "Fundo",
    lava: "Lava", bubbles: "Bolhas", lcd: "LCD",
    saver: "Bateria baixa: o fundo virou o LCD pra economizar.",
    wallColor: "Cor do fundo",
    sameAsAccent: "Igual à principal",
    wallSys: "Fundo na cor do sistema",
    wallPick: "Escolher a cor do fundo",
    reset: "Voltar pro padrão",
    promptLabel: "Buscar no site",
    promptPh: "buscar página, componente ou token",
    nothing: "Nada encontrado.",
    home: "Início",
    sections: "Seções",
    soon: "em breve",
    prevNext: "Anterior e próxima",
    prev: "Anterior", next: "Próxima",
    onThisPage: "Nesta página",
    madeWith: "Feito com o próprio Maktub",
    switchLang: "English", switchLangShort: "EN", switchLangLabel: "Read this page in English",
  },
  en: {
    htmlLang: "en",
    tagline: "Maktub: calm on the surface, alive underneath",
    desc: "Maktub: an independent design system for iPhone, iPad, Mac, Android, Windows and the web.",
    skip: "Skip to content",
    mainNav: "Main",
    search: "Search",
    theme: "Theme",
    menu: "Menu",
    auto: "Automatic: Mocha when dark, Latte when light",
    accent: "Accent color",
    sysColor: "System color",
    anyColor: "Pick any color",
    wall: "Background",
    lava: "Lava", bubbles: "Bubbles", lcd: "LCD",
    saver: "Low battery: the background switched to LCD to save power.",
    wallColor: "Background color",
    sameAsAccent: "Same as accent",
    wallSys: "Background in the system color",
    wallPick: "Pick the background color",
    reset: "Back to default",
    promptLabel: "Search the site",
    promptPh: "search a page, component or token",
    nothing: "Nothing found.",
    home: "Home",
    sections: "Sections",
    soon: "soon",
    prevNext: "Previous and next",
    prev: "Previous", next: "Next",
    onThisPage: "On this page",
    madeWith: "Made with Maktub itself",
    switchLang: "Português", switchLangShort: "PT", switchLangLabel: "Ler esta página em português",
  },
};
export const t = (lang) => T[lang] ?? T.pt;

// nomes dos grupos de paletas (vêm do theme.json em português)
const GRP_EN = { "Oficiais · Catppuccin": "Official · Catppuccin", "Oficiais": "Official", "Extras": "Extras", "Temas do VS Code": "VS Code themes" };
export const grpName = (g, lang) => (lang === "en" ? GRP_EN[g] ?? g.replace(/^Oficiais/, "Official") : g);
