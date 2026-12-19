// Diagrama: arrastar move, Ctrl + roda dá zoom, teclado (setas, + - 0) quando focado,
// e o minimapa mostra a área que aparece; clicar no mapinha leva pra lá.
const MIN = 0.4, MAX = 3;
function setup(el) {
  if (el.dataset.mkdg) return; el.dataset.mkdg = "1";
  const cv = el.querySelector(":scope > .cv"); const art = cv && cv.querySelector("svg"); if (!art) return;
  const vb = art.viewBox.baseVal; const W = vb.width || art.clientWidth, H = vb.height || art.clientHeight;
  el.tabIndex = 0; el.setAttribute("role", el.getAttribute("role") || "img");
  const mm = document.createElement("div"); mm.className = "mkdg-mm g fino";
  mm.innerHTML = `<div class="map" aria-hidden="true"><span class="vr"></span></div><div class="zr"><button type="button" aria-label="Afastar" data-z="out"><i data-ic="minus"></i></button><b aria-live="polite">100%</b><button type="button" aria-label="Aproximar" data-z="in"><i data-ic="plus"></i></button></div>`;
  const map = mm.querySelector(".map"); map.prepend(art.cloneNode(true)); el.append(mm);
  let s = +(el.dataset.zoom || 1), x = 0, y = 0;
  const pct = mm.querySelector("b"), vr = mm.querySelector(".vr");
  const draw = () => {
    cv.style.transform = `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) scale(${s})`;
    pct.textContent = Math.round(s * 100) + "%";
    const mw = map.clientWidth - 8, mh = map.clientHeight - 8, k = Math.min(mw / W, mh / H);
    const ox = 4 + (mw - W * k) / 2, oy = 4 + (mh - H * k) / 2;
    const vw = el.clientWidth / s, vh = el.clientHeight / s, cx = W / 2 - x / s, cy = H / 2 - y / s;
    let l = (cx - vw / 2) * k, t = (cy - vh / 2) * k, w = vw * k, h = vh * k;
    const L = Math.max(0, l), T = Math.max(0, t), R = Math.min(W * k, l + w), B = Math.min(H * k, t + h);
    Object.assign(vr.style, { left: ox + L + "px", top: oy + T + "px", width: Math.max(6, R - L) + "px", height: Math.max(6, B - T) + "px" });
    map.dataset.k = k; map.dataset.ox = ox; map.dataset.oy = oy;
  };
  const zoom = (f) => { const n = Math.min(MAX, Math.max(MIN, s * f)); x *= n / s; y *= n / s; s = n; draw(); };
  mm.addEventListener("click", (e) => { const b = e.target.closest("[data-z]"); if (b) { e.stopPropagation(); zoom(b.dataset.z === "in" ? 1.25 : 0.8); } });
  map.addEventListener("click", (e) => { const r = map.getBoundingClientRect(), k = +map.dataset.k; const px = (e.clientX - r.left - map.dataset.ox) / k, py = (e.clientY - r.top - map.dataset.oy) / k; x = (W / 2 - px) * s; y = (H / 2 - py) * s; draw(); });
  let d = null;
  el.addEventListener("pointerdown", (e) => { if (e.target.closest(".mkdg-mm")) return; d = { sx: e.clientX, sy: e.clientY, x, y }; el.classList.add("drag"); el.setPointerCapture(e.pointerId); });
  el.addEventListener("pointermove", (e) => { if (!d) return; x = d.x + e.clientX - d.sx; y = d.y + e.clientY - d.sy; draw(); });
  const up = () => { d = null; el.classList.remove("drag"); };
  el.addEventListener("pointerup", up); el.addEventListener("pointercancel", up);
  el.addEventListener("wheel", (e) => { if (!e.ctrlKey && !e.metaKey) return; e.preventDefault(); zoom(e.deltaY < 0 ? 1.1 : 1 / 1.1); }, { passive: false });
  el.addEventListener("keydown", (e) => {
    const m = { ArrowUp: [0, 40], ArrowDown: [0, -40], ArrowLeft: [40, 0], ArrowRight: [-40, 0] }[e.key];
    if (m) { x += m[0]; y += m[1]; draw(); }
    else if (e.key === "+" || e.key === "=") zoom(1.25);
    else if (e.key === "-") zoom(0.8);
    else if (e.key === "0") { s = 1; x = 0; y = 0; draw(); }
    else return;
    e.preventDefault();
  });
  new ResizeObserver(draw).observe(el); draw();
}
const run = () => document.querySelectorAll(".mkdg").forEach(setup);
run(); document.addEventListener("astro:page-load", run);
