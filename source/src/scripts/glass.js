// Liquid glass extras: 1) light on the glass follows the pointer, 2) the rim bends what is behind it (Chrome / Edge on desktop).
const root = document.documentElement;
const CARD = ".glass, .svc, .kit, .skill, .review, .step, .strength, .stats > div, .tl > li, .stack-cards > article, .btn--glass";
if (matchMedia("(pointer: fine)").matches) {
  let queued = false, ev = null;
  addEventListener("pointermove", (e) => {
    ev = e;
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      const el = ev.target.closest && ev.target.closest(CARD);
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--lx", (ev.clientX - r.left).toFixed(0) + "px");
      el.style.setProperty("--ly", (ev.clientY - r.top).toFixed(0) + "px");
    });
  }, { passive: true });
}

// Only Chromium can use an SVG filter as a backdrop; every other browser keeps the frosted version from glass.css.
const chromium = !!(navigator.userAgentData && navigator.userAgentData.brands.some((b) => b.brand === "Chromium"));
const wanted = chromium && innerWidth > 900 && !matchMedia("(prefers-reduced-transparency: reduce)").matches;

if (wanted) {
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("aria-hidden", "true");
  svg.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
  document.body.append(svg);
  let n = 0;

  // red = sideways shift, green = up/down shift, 128 = none. Strongest at the rim, zero in the middle.
  function map(w, h, radius, bezel) {
    const s = Math.min(1, 420 / Math.max(w, h)), W = Math.max(2, Math.round(w * s)), H = Math.max(2, Math.round(h * s));
    const c = document.createElement("canvas"); c.width = W; c.height = H;
    const g = c.getContext("2d"), im = g.createImageData(W, H), d = im.data;
    const r = Math.min(radius, w / 2, h / 2);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const px = (x + .5) / s - w / 2, py = (y + .5) / s - h / 2;
      const qx = Math.abs(px) - (w / 2 - r), qy = Math.abs(py) - (h / 2 - r);
      let nx = 0, ny = 0, dist;
      if (qx > 0 && qy > 0) { const l = Math.hypot(qx, qy) || 1; dist = r - l; nx = qx / l; ny = qy / l; }
      else if (qx > qy) { dist = r - qx; nx = 1; } else { dist = r - qy; ny = 1; }
      const t = Math.max(0, 1 - Math.max(0, dist) / bezel), k = t * t * 127, i = (y * W + x) * 4;
      d[i] = 128 - Math.sign(px) * nx * k; d[i + 1] = 128 - Math.sign(py) * ny * k; d[i + 2] = 128; d[i + 3] = 255;
    }
    g.putImageData(im, 0, 0);
    return c.toDataURL();
  }

  function lens(el, pseudo, blur, strength) {
    const id = "lens" + n++;
    const f = document.createElementNS(NS, "filter");
    f.id = id;
    f.setAttribute("filterUnits", "userSpaceOnUse"); f.setAttribute("primitiveUnits", "userSpaceOnUse"); f.setAttribute("color-interpolation-filters", "sRGB");
    const img = document.createElementNS(NS, "feImage"), dis = document.createElementNS(NS, "feDisplacementMap");
    img.setAttribute("result", "m"); img.setAttribute("preserveAspectRatio", "none");
    dis.setAttribute("in", "SourceGraphic"); dis.setAttribute("in2", "m"); dis.setAttribute("scale", strength);
    dis.setAttribute("xChannelSelector", "R"); dis.setAttribute("yChannelSelector", "G");
    f.append(img, dis); svg.append(f);
    let last = "";
    const build = () => {
      const cs = getComputedStyle(el, pseudo);
      const w = Math.round(pseudo ? parseFloat(cs.width) + 2 : el.offsetWidth), h = Math.round(pseudo ? parseFloat(cs.height) + 2 : el.offsetHeight);
      if (!w || !h || last === w + "x" + h) return;
      last = w + "x" + h;
      const url = map(w, h, parseFloat(cs.borderTopLeftRadius) || 20, Math.min(26, h * .42));
      [f, img].forEach((e) => { e.setAttribute("x", 0); e.setAttribute("y", 0); e.setAttribute("width", w); e.setAttribute("height", h); });
      img.setAttribute("href", url);
      el.style.setProperty(pseudo ? "--lens-p" : "--lens", `blur(${blur}px) url(#${id}) saturate(175%)`);
    };
    let timer;
    new ResizeObserver(() => { clearTimeout(timer); timer = setTimeout(build, 140); }).observe(el);
    if (pseudo && el.matches(".nav")) el.addEventListener("transitionend", (e) => { if (e.target === el) build(); });
  }

  const start = () => {
    document.querySelectorAll(".nav, .hero__copy, .side-copy, .center-copy, .pg-hero__copy").forEach((el) => lens(el, "::before", el.matches(".nav") ? 4 : 9, 70));
    document.querySelectorAll(".work-room__bar, .work-room__now, .project-now, .to-top, .nav__icon, .btn--glass").forEach((el) => { if (!el.closest(".glass .glass, .menu")) lens(el, null, 4, 44); });
    root.classList.add("has-lens");
  };
  if (document.readyState === "complete") start(); else addEventListener("load", start);
}
