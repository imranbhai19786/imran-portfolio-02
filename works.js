// Swipeable stack of work for one category. Swipe, arrow buttons, arrow keys or a click beside the picture bring the next piece; a click on the picture opens its preview.
import { PROJECTS, SCHOOL_PROTOS, FLYERS, categoryOf } from "./data.js?v=9";
import { calm, el, pic, thumb, openLightbox } from "./core.js?v=6";

const every = [...PROJECTS, ...SCHOOL_PROTOS, ...FLYERS], of = (...cats) => every.filter((p) => cats.includes(categoryOf(p)));
export const WORK = { uiux: of("UI Design"), graphic: of("Branding", "Graphic Projects"), web: [...of("Development"), ...of("Web Design")], frontend: of("Development") };
const lead = (list, part) => list.sort((a, b) => b.thumb.includes(part) - a.thumb.includes(part)); // the piece shown first
lead(WORK.uiux, "lyfcare"); lead(WORK.graphic, "coffee");

/** One horizontal drag on `node`: move(dx) while dragging, end(dx) at the end. A drag never counts as a click. */
export function swipe(node, move, end) {
  let from = null, dragged = false;
  node.addEventListener("pointerdown", (e) => { if (e.button) return; from = e.clientX; dragged = false; });
  addEventListener("pointermove", (e) => { if (from === null) return; const d = e.clientX - from; if (Math.abs(d) > 6) dragged = true; if (dragged) move(d); });
  ["pointerup", "pointercancel"].forEach((n) => addEventListener(n, (e) => { if (from === null) return; const d = e.clientX - from; from = null; if (dragged) end(n === "pointerup" ? d : 0); }));
  node.addEventListener("click", (e) => { if (dragged) { e.preventDefault(); e.stopPropagation(); dragged = false; } }, true);
  let sum = 0, rest = 0; // sideways scrolling on a touchpad
  node.addEventListener("wheel", (e) => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); if (e.timeStamp < rest) return; sum += e.deltaX; if (Math.abs(sum) > 50) { end(-Math.sign(sum) * 99); sum = 0; rest = e.timeStamp + 650; } }, { passive: false });
}

const ARROW = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
export const icon = { prev: ARROW("M15 5l-7 7 7 7"), next: ARROW("M9 5l7 7-7 7"), open: ARROW("M9 4H4v5M15 20h5v-5M4 4l6 6M20 20l-6-6") };

export function show(art, label, items) {
  const first = art.querySelector("pre"), slides = first ? [first, ...items] : items, n = slides.length; let at = 0;
  const box = el("div", "show"), stage = el("button", "show__stage", { type: "button" }), bar = el("div", "show__bar"), text = el("p", "show__name"), name = el("strong"), count = el("span");
  const btn = (kind, aria, fn) => { const b = el("button", "show__btn", { type: "button", innerHTML: icon[kind] }); b.setAttribute("aria-label", aria); b.addEventListener("click", fn); return b; };
  stage.setAttribute("aria-label", `Next ${label} work`); text.setAttribute("aria-live", "polite"); text.append(name, count);
  const visit = () => { const it = slides[at]; if (it.live) window.open(it.live, "_blank", "noopener"); else openLightbox(it); }; // no link: the full picture opens here
  const open = btn("open", "", visit); open.classList.add("show__open"); open.textContent = "Preview";
  bar.append(text, btn("prev", `Previous ${label} work`, () => go(-1)), btn("next", `Next ${label} work`, () => go(1)), open);
  const card = (i) => { if (slides[i].nodeType) return slides[i]; return pic(slides[i], { draggable: false }); };
  let live = card(0); stage.append(live); box.append(stage, bar); art.replaceChildren(box);
  const caption = () => { const it = slides[at], code = !!it.nodeType; name.textContent = code ? "Clean, simple code" : it.title; count.textContent = `${at + 1} of ${n}`; open.hidden = code; stage.classList.toggle("is-link", !code); if (!code) { const say = it.live ? `Open the preview of ${it.title} in a new tab` : `Open ${it.title}`; open.setAttribute("aria-label", say); live.title = say; } };
  function go(d, from = 0) {
    at = (at + d + n) % n; const old = live, w = stage.clientWidth * 1.15; live = card(at); stage.append(live); caption();
    if (!calm) {
      const o = { duration: 520, easing: "cubic-bezier(.2,.8,.2,1)" };
      live.animate([{ transform: `translateX(${d * w}px) rotate(${d * 8}deg)` }, { transform: "none" }], o);
      old.getAnimations().forEach((a) => a.effect.target === old && !(a instanceof CSSTransition) && a.cancel());
      old.animate([{ transform: `translateX(${from}px)` }, { transform: `translateX(${-d * w}px) rotate(${-d * 8}deg)` }], { ...o, fill: "forwards" }).finished.then(() => old !== live && old.remove()).catch(() => old !== live && old.remove());
    } else old.remove();
    old.style.transform = "";
    const nx = slides[(at + d + n) % n]; if (!nx.nodeType) new Image().src = thumb(nx);
  }
  stage.addEventListener("click", (e) => (e.target === live && !live.matches("pre") ? visit() : go(1))); // the picture opens, the space round it brings the next one
  stage.addEventListener("keydown", (e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); go(e.key === "ArrowRight" ? 1 : -1); } });
  swipe(stage, (d) => (live.style.transform = `translateX(${d}px) rotate(${d * 0.02}deg)`), (d) => {
    if (Math.abs(d) > 40) return go(d < 0 ? 1 : -1, d);
    live.style.transform = ""; if (!calm) live.animate([{ transform: `translateX(${d}px)` }, { transform: "none" }], { duration: 250, easing: "ease-out" });
  });
  caption();
}
