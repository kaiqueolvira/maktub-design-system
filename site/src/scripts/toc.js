// Páginas de documentação: cada título h2 ganha endereço próprio (#), o índice "Nesta página"
// mostra onde você está, e a barra lateral rola até a página aberta.
const EN = document.documentElement.lang === "en";
const slug = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
let spy;
function run() {
  const prose = document.querySelector(".docs .prose"), toc = document.querySelector(".docs .toc");
  const cur = document.querySelector(".side a[aria-current=page]");
  const side = cur?.closest(".side"); // só a barra rola, a página fica onde está
  if (side) side.scrollTop = cur.getBoundingClientRect().top - side.getBoundingClientRect().top + side.scrollTop - side.clientHeight / 2;
  spy?.disconnect();
  if (!prose || !toc) return;
  const hs = [...prose.querySelectorAll("h2")];
  const used = new Set();
  for (const h of hs) {
    if (!h.id) { let id = slug(h.textContent) || "secao", n = 2; while (used.has(id) || document.getElementById(id)) id = `${slug(h.textContent)}-${n++}`; h.id = id; }
    used.add(h.id);
    if (!h.querySelector(".anchor")) { const a = document.createElement("a"); a.className = "anchor"; a.href = "#" + h.id; a.setAttribute("aria-label", EN ? "Link to this section" : "Endereço desta seção"); a.textContent = "#"; h.append(a); }
  }
  if (hs.length < 3) { toc.hidden = true; toc.innerHTML = ""; return; }
  toc.hidden = false;
  toc.innerHTML = `<h4>${EN ? "On this page" : "Nesta página"}</h4>` + hs.map((h) => `<a href="#${h.id}">${h.firstChild.textContent.trim()}</a>`).join("");
  const links = new Map([...toc.querySelectorAll("a")].map((a) => [a.hash.slice(1), a]));
  const mark = (id) => links.forEach((a, k) => k === id ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  mark(hs[0].id);
  spy = new IntersectionObserver((es) => {
    const vis = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
    if (vis) mark(vis.target.id);
  }, { rootMargin: "-96px 0px -60% 0px" });
  hs.forEach((h) => spy.observe(h));
  if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
}
run();
document.addEventListener("astro:page-load", run);
