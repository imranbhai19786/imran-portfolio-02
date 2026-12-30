// Shared by every page of the motion edition.
import { A, CONTACT } from "./data.js?v=9";
import { SHAPES } from "./shapes.js?v=3";
import { renderAll, wireMailForms } from "./ui.js?v=12";
import { lenis } from "./motion.js?v=3";

renderAll();
wireMailForms(CONTACT.email);
export { lenis };
export const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
export const $ = (id) => document.getElementById(id);
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t, ease = (t) => t * t * (3 - 2 * t);
const key = (item) => item.thumb.replace(/\.\w+$/, "").replaceAll("/", "-");
export const thumb = (item) => `thumbs/${key(item)}.webp`;
export const shapeOf = (item) => { const [w, h] = SHAPES[key(item)]; return w / h; }; // width : height of the file in thumbs/
export const small = () => innerWidth <= 900;
export const isLight = () => document.documentElement.dataset.theme === "light";
export const el = (tag, cls, props = {}) => Object.assign(document.createElement(tag), { className: cls }, props);
/** A picture in its own width : height, never cropped. */
export function pic(item, props = {}) {
  const [width, height] = SHAPES[key(item)];
  const img = el("img", "", { width, height, alt: "", decoding: "async", ...props, src: thumb(item) }); let left = 3;
  img.addEventListener("error", () => { if (left--) setTimeout(() => (img.src = `${thumb(item)}?again=${left}`), 500); }); // a dropped request must not leave an empty card
  return img;
}
export const seen = new Map(); // which sections are on screen, so hidden ones cost nothing
const io = new IntersectionObserver((es) => es.forEach((e) => seen.set(e.target, e.isIntersecting)), { rootMargin: "80px" });
export const watch = (node) => { io.observe(node); return () => seen.get(node); };
export const through = (node) => { const r = node.getBoundingClientRect(); return clamp((innerHeight - r.top) / (innerHeight + r.height)); }; // 0 entering, 1 gone

/* ---------- popup with the full picture ---------- */
export const lb = $("lightbox"); let lbFrom = null;
export const hold = { on: false }; // true while something else (an open project) keeps the page still
export function openLightbox(item) {
  lbFrom = document.activeElement;
  $("lbImg").src = /^https?:/.test(item.img) ? item.img : A + item.img; $("lbImg").alt = item.title;
  $("lbTitle").textContent = item.title; $("lbRole").textContent = item.role; $("lbDesc").textContent = item.desc; $("lbTools").textContent = item.tools;
  $("lbLive").hidden = !item.live; if (item.live) $("lbLive").href = item.live;
  lb.hidden = false; document.body.style.overflow = "hidden"; lenis?.stop(); lb.querySelector(".lightbox__x").focus();
}
export function closeLightbox() { lb.hidden = true; if (!hold.on) { document.body.style.overflow = ""; lenis?.start(); } lbFrom?.focus({ preventScroll: true }); }
if (lb) {
  lb.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeLightbox(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) { e.stopImmediatePropagation(); closeLightbox(); } });
}

/* ---------- background: violet ribbons of light, drawn tiny and stretched so they stay soft ---------- */
const waves = (() => {
  const c = $("waves"), gl = c.getContext("webgl", { antialias: false });
  if (!gl) return () => {};
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, "attribute vec2 a; varying vec2 v; void main(){ v = a*.5+.5; gl_Position = vec4(a,0.,1.); }"));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, `precision highp float; varying vec2 v; uniform float t, y, r, l;
    float band(float d, float w){ return exp(-d*d/(w*w)); }
    void main(){
      vec2 p = vec2((v.x-.5)*r, v.y-.5); float s = y*.55;
      float a = p.y + .32*sin(p.x*1.7 + t*.16 + s) + .12*sin(p.x*3.1 - t*.11 + s*1.7) - .22*sin(s*.8);
      float b = p.y*.8 + p.x*.55 + .3*sin(p.x*1.3 - t*.13 + s*1.3 + 2.) + .18*cos(s*.9);
      float c = p.y - .5*p.x + .26*sin(p.x*2.2 + t*.1 - s + 4.) + .3;
      vec3 col = vec3(.063,.043,.125);
      col += vec3(.40,.19,.88) * band(a,.15)*.62;
      col += vec3(.60,.27,.95) * band(b,.11)*.42;
      col += vec3(.30,.13,.72) * band(c,.24)*.45;
      col += vec3(.85,.70,1.) * band(a-.05,.018)*.16;
      vec3 day = vec3(.945,.925,.996);
      day = mix(day, vec3(.77,.64,1.), band(a,.17)*.62);
      day = mix(day, vec3(.90,.74,1.), band(b,.13)*.60);
      day = mix(day, vec3(.74,.70,1.), band(c,.24)*.45);
      day = mix(day, vec3(1.), band(a-.05,.02)*.55);
      gl_FragColor = vec4(mix(col,day,l),1.); }`));
  gl.linkProgram(p); gl.useProgram(p);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, "a"); gl.linkProgram(p); gl.useProgram(p); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const u = (n) => gl.getUniformLocation(p, n), ut = u("t"), uy = u("y"), ur = u("r"), ul = u("l");
  const size = () => { c.width = Math.round(innerWidth / 4); c.height = Math.round(innerHeight / 4); gl.viewport(0, 0, c.width, c.height); };
  size(); addEventListener("resize", size);
  return (t) => { gl.uniform1f(ut, t); gl.uniform1f(ul, isLight() ? 1 : 0); gl.uniform1f(uy, scrollY / innerHeight); gl.uniform1f(ur, innerWidth / innerHeight); gl.drawArrays(gl.TRIANGLES, 0, 3); };
})();

/* ---------- windows tilt and outline words slide with the scroll ---------- */
const tilts = [...document.querySelectorAll("[data-tilt3d]")].map((g) => [g, watch(g)]), ghosts = [...document.querySelectorAll(".ghost")].map((g) => [g, watch(g)]);
function drawScroll() {
  ghosts.forEach(([g, on]) => on() && g.style.setProperty("--gx", ((through(g) - 0.5) * innerWidth * 0.5).toFixed(1)));
  tilts.forEach(([w, on]) => {
    if (!on()) return;
    const k = 1 - ease(clamp((innerHeight - w.getBoundingClientRect().top) / (innerHeight * 0.85)));
    w.style.transform = `perspective(1500px) rotateX(${(k * 16).toFixed(2)}deg) rotateY(${(-6 + (1 - k) * 4).toFixed(2)}deg) rotateZ(${(k * -5 - 1).toFixed(2)}deg) scale(${(1 - k * 0.1).toFixed(3)})`;
  });
}

const cover = $("hero")?.classList.contains("film") ? $("hero") : null;
/* ---------- one frame loop for the whole page ---------- */
export function start(draw = () => {}) {
  let last = performance.now();
  (function loop(now) {
    const dt = clamp((now - last) / 1000, 0, 0.05), t = calm ? 0 : now / 1000; last = now;
    if (!cover || cover.getBoundingClientRect().bottom < innerHeight) waves(t); // nothing to draw while the hero film hides it
    drawScroll(); draw(t, dt);
    requestAnimationFrame(loop);
  })(last);
}
