// Home page of the motion edition.
import * as THREE from "three";
import { PROJECTS, FLYERS, TOOLS, REVIEWS } from "../data/data.js";
import { lenis, calm, $, clamp, mix, ease, thumb, shapeOf, pic, small, isLight, el, seen, watch, through, lb, hold, openLightbox, start } from "./core.js";

import { WORK, show, swipe } from "./works.js";
import { drawFilm } from "./hero.js";
import { strong } from "../lib/gpu.js";

/* ---------- 1. folder: a slow conveyor of work along an arc ---------- */
const fan = $("works"), stage = $("fan"), fanSeen = watch(fan);
const SEQ = WORK.graphic.flatMap((g, i) => [WORK.web[i % WORK.web.length], g]); // only web and graphic work, turn by turn
const SLOTS = 13, BADGE = 2, held = Array(SLOTS).fill(-1);
const TINT = ["#D8B4FE", "#B794FC", "#9A6BF8", "#8B5CF6", "#6D3BEB", "#4b2a9c"];
const cards = Array.from({ length: SLOTS }, (_, i) => {
  const badge = i === BADGE, c = el(badge ? "div" : "button", "card" + (badge ? " card--badge" : ""));
  if (!badge) { c.type = "button"; c.addEventListener("click", () => (picked === i && settled() ? openLightbox(SEQ[held[i]]) : pick(i))); }
  else { // a scalloped sticker among the cards
    const petals = Array.from({ length: 10 }, (_, k) => `<circle cx="${50 + 34 * Math.cos(k * Math.PI / 5)}" cy="${50 + 34 * Math.sin(k * Math.PI / 5)}" r="15"/>`).join("");
    c.innerHTML = `<svg viewBox="0 0 100 100" aria-hidden="true"><g fill="#F8F7FF"><circle cx="50" cy="50" r="38"/>${petals}</g><path id="ringPath" d="M50 50m-32 0a32 32 0 1 1 64 0a32 32 0 1 1-64 0" fill="none"/><text><textPath href="#ringPath" textLength="196">Open to work ✦ Open to work ✦</textPath></text><path d="M50 27C51 44 56 49 73 50 56 51 51 56 50 73 49 56 44 51 27 50 44 49 49 44 50 27Z" fill="#8B5CF6"/></svg>`;
  }
  c.style.setProperty("--tint", TINT[i % TINT.length]);
  stage.append(c);
  return c;
});
$("folderCount").textContent = `${WORK.web.length + WORK.graphic.length} web and graphic designs`;
let geo;
function fanLayout() {
  const W = innerWidth, H = fan.offsetHeight, m = small();
  geo = m ? { x: W * 0.3, y: H * 0.3, cx: W * 0.32, cy: H * 0.8, rx: W * 0.56, ry: H * 0.52 } : { x: W * 0.36, y: H * 0.36, cx: W * 0.42, cy: H * 1.02, rx: W * 0.45, ry: H * 0.69 };
  stage.style.setProperty("--fx", geo.x + "px"); stage.style.setProperty("--fy", geo.y + "px");
}
fanLayout(); addEventListener("resize", fanLayout);
let open = 0, openTo = 0, run = 0.5, slow = 1, hoverFan = false;
/* click a card and the arc turns until it stands in front, then it opens; swipe, arrows and page scroll turn the arc too */
const FRONT = 0.36; let told = -1, picked = -1, goal = null, wait = 0, dragFrom = null, scrollWas = scrollY;
const spot = (i) => (((i / SLOTS + run) % 1) + 1) % 1, settled = () => goal === null || Math.abs(goal - run) < 0.02;
function pick(i) { setFolder(true); picked = i; goal = run + FRONT - spot(i); wait = 5; tell(i); }
const tell = (i) => { const it = SEQ[held[i]]; if (!it) return; $("fanName").textContent = it.title; $("fanKind").textContent = WORK.web.includes(it) ? "Web design" : "Graphic design"; };
const ahead = () => cards.map((_, i) => i).filter((i) => i !== BADGE).sort((a, b) => Math.abs(spot(a) - FRONT) - Math.abs(spot(b) - FRONT))[0];
const stepFan = (d) => { const from = picked < 0 ? ahead() : picked; let i = from; do i = (i - d + SLOTS) % SLOTS; while (i === BADGE); pick(i); };
$("fanPrev").addEventListener("click", () => stepFan(-1)); $("fanNext").addEventListener("click", () => stepFan(1));
swipe(stage, (d) => { if (dragFrom === null) { dragFrom = run; picked = -1; } goal = dragFrom + d / (innerWidth * (small() ? 1.6 : 1.1)); wait = 2; }, (d) => { if (dragFrom === null) return stepFan(d < 0 ? -1 : 1); dragFrom = null; pick(ahead()); });
addEventListener("scroll", () => { const d = scrollY - scrollWas; scrollWas = scrollY; if (fanSeen() && !calm && goal === null) run += clamp(d, -80, 80) * 0.00022; }, { passive: true });
function dress(c, i) { // a card that comes round again carries the next piece of work
  const lap = Math.floor(i / SLOTS + run), k = (((lap * SLOTS - i) % SEQ.length) + SEQ.length) % SEQ.length; if (held[i] === k) return; held[i] = k;
  const it = SEQ[k], img = pic(it, { draggable: false, decoding: "sync" }), r = img.width / img.height; c.replaceChildren(img); new Image().src = thumb(SEQ[(k + SLOTS) % SEQ.length]); c.style.setProperty("--r", r); c.style.setProperty("--q", Math.sqrt(r)); c.setAttribute("aria-label", it.title);
}
cards.forEach((c, i) => i !== BADGE && dress(c, i)); tell(ahead());
const setFolder = (on) => { openTo = +on; fan.classList.toggle("is-open", on); $("folder").setAttribute("aria-expanded", on); };
$("folder").addEventListener("click", () => setFolder(!openTo));
stage.addEventListener("pointerover", (e) => (hoverFan = !!e.target.closest(".card")));
stage.addEventListener("pointerleave", () => (hoverFan = false));
function drawFan(dt) {
  wait -= dt; if (goal !== null && wait <= 0 && dragFrom === null && lb.hidden) { goal = null; picked = -1; }
  if (goal !== null) run += (goal - run) * Math.min(1, dt * 7);
  slow += ((hoverFan || goal !== null ? 0 : 1) - slow) * Math.min(1, dt * 5);
  open += (openTo - open) * Math.min(1, dt * 2.6);
  if (!calm) run += dt * 0.022 * slow;
  if (goal === null) { const a = ahead(); if (held[a] !== told) { told = held[a]; tell(a); } }
  cards.forEach((c, i) => {
    if (i !== BADGE) dress(c, i);
    const u = spot(i); // 0 = in the folder, 1 = end of the arc
    const deg = mix(-7, 104, u), a = (deg * Math.PI) / 180, out = clamp(u / 0.1) * open;
    const x = mix(geo.x, geo.cx + geo.rx * Math.sin(a), ease(out)), y = mix(geo.y - stage.firstElementChild.offsetHeight * 0.02, geo.cy - geo.ry * Math.cos(a), ease(out));
    const up = (c.up = (c.up ?? 0) + ((picked === i ? 1 : 0) - (c.up ?? 0)) * Math.min(1, dt * 7)) * out; // the picked card stands up in front
    c.style.transform = `translate(${x.toFixed(1)}px, ${(y + up * stage.clientHeight * 0.04).toFixed(1)}px) rotate(${(mix(0, deg * 0.86, out) * (1 - up)).toFixed(2)}deg) scale(${(mix(0.6, 1, out) * (1 + up * (held[i] >= 0 && shapeOf(SEQ[held[i]]) < 0.7 ? 0.04 : small() ? 0.5 : 0.3))).toFixed(3)})`;
    c.style.zIndex = up > 0.4 ? 199 : 100 - Math.round(u * 90);
    if (i !== BADGE) c.style.setProperty("--t", (clamp((u - 0.72) / 0.14) * open * (1 - up)).toFixed(2));
    c.style.opacity = clamp((1 - u) / 0.04).toFixed(2);
  });
}

/* ---------- 3, 4. giant sentence and service strips follow the scroll ---------- */
const wall = $("wall"), wallRows = [...wall.children], wallSeen = watch(wall);
document.querySelectorAll("[data-work]").forEach((s) => {
  show(s.querySelector(".strip__art"), s.querySelector("h3").textContent, WORK[s.dataset.work]);
  s.addEventListener("click", (e) => { if (!e.target.closest("button")) s.querySelector(".show__stage").click(); }); // the whole panel brings the next piece
});
const strips = $("strips"), stripList = [...strips.children], stripSeen = watch(strips);
function drawScroll() {
  if (wallSeen()) { const p = through(wall) - 0.5; wallRows.forEach((r, i) => (r.style.transform = `translateX(${(p * [34, -30, 40][i]).toFixed(2)}vw)`)); }
  if (stripSeen() && !small()) {
    const r = strips.getBoundingClientRect(), p = clamp((innerHeight - r.top) / (innerHeight * 0.8));
    stripList.forEach((s, i) => s.style.setProperty("--y", ((1 - ease(clamp(p * 1.7 - i * 0.14))) * 320).toFixed(1)));
  }
}

/* ---------- 5. wheel of projects ---------- */
const pin = $("pin"), section = $("projects"), wheelSeen = watch(section), N = PROJECTS.length;
const FRAME = ["#8B5CF6", "#D8B4FE", "#6D3BEB", "#F8F7FF", "#A77BFA"];
let renderer = null, painted = "", pictures = 0; // painted: what the last frame showed, used without a graphics card
try { renderer = new THREE.WebGLRenderer({ canvas: $("wheel"), antialias: strong, alpha: true }); } catch { /* no WebGL at all: the names and buttons still work */ }
renderer?.setPixelRatio(strong ? Math.min(devicePixelRatio, small() ? 1.5 : 1.75) : 0.75);
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
cam.position.z = 11;
const AREA = 7.6, RIM = 0.09; // every sheet has the same area but keeps the shape of its picture
function bent(CW, CH) { // a sheet of card curling away at its sides
  const g = new THREE.PlaneGeometry(CW, CH, 28, 1), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setZ(i, -0.13 * p.getX(i) ** 2);
  return g;
}
function face(item, i, w, h) {
  const c = document.createElement("canvas"), W = c.width = Math.round(w * 250), H = c.height = Math.round(h * 250), b = RIM * 250;
  const g = c.getContext("2d"), col = FRAME[i % FRAME.length], t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const paint = (img) => {
    g.clearRect(0, 0, W, H); g.fillStyle = col; g.beginPath(); g.roundRect(2, 2, W - 4, H - 4, 44); g.fill();
    g.save(); g.beginPath(); g.roundRect(b, b, W - 2 * b, H - 2 * b, 26); g.clip(); g.fillStyle = "#21143A"; g.fillRect(0, 0, W, H);
    if (img) g.drawImage(img, b, b, W - 2 * b, H - 2 * b);
    g.restore(); t.needsUpdate = true; pictures++;
  };
  paint();
  const img = new Image(); img.onload = () => paint(img); img.src = thumb(item);
  return t;
}
const plates = PROJECTS.map((item, i) => {
  const r = shapeOf(item), w = Math.sqrt(AREA * r) + 2 * RIM, h = Math.sqrt(AREA / r) + 2 * RIM;
  const m = new THREE.Mesh(bent(w, h), new THREE.MeshBasicMaterial({ map: face(item, i, w, h), transparent: true, side: THREE.DoubleSide, toneMapped: false, depthTest: false, depthWrite: false }));
  Object.assign(m.userData, { i, w, h }); scene.add(m); return m;
});
const glow = (() => {
  const c = document.createElement("canvas"); c.width = c.height = 512; const g = c.getContext("2d");
  g.translate(256, 256);
  for (let i = 0; i < 26; i++) { g.save(); g.rotate(i * 2.4); const l = 120 + ((i * 53) % 130), r = g.createLinearGradient(0, 0, l, 0); r.addColorStop(0, "rgba(216,180,254,.34)"); r.addColorStop(1, "rgba(216,180,254,0)"); g.fillStyle = r; g.beginPath(); g.moveTo(0, -3); g.lineTo(l, -9 - (i % 4) * 3); g.lineTo(l, 9); g.lineTo(0, 3); g.fill(); g.restore(); }
  const r = g.createRadialGradient(0, 0, 0, 0, 0, 200); r.addColorStop(0, "#fff"); r.addColorStop(0.12, "rgba(248,247,255,.95)"); r.addColorStop(0.3, "rgba(167,123,250,.4)"); r.addColorStop(1, "rgba(139,92,246,0)");
  g.fillStyle = r; g.fillRect(-256, -256, 512, 512);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
  s.position.set(0, 0, -3); scene.add(s); return s;
})();
let vw = 1, vh = 1;
function wheelSize() { const w = pin.clientWidth, h = pin.clientHeight; renderer?.setSize(w, h, false); painted = ""; cam.aspect = w / h; cam.updateProjectionMatrix(); vh = 2 * 11 * Math.tan((19 * Math.PI) / 180); vw = vh * cam.aspect; }
new ResizeObserver(wheelSize).observe(pin); wheelSize();

const ticks = PROJECTS.map((p, i) => { const b = el("button", "", { type: "button", title: p.title }); b.setAttribute("aria-label", p.title); b.addEventListener("click", () => goTo(i)); $("ticks").append(b); return b; });
const span = () => section.offsetHeight - innerHeight;
const topOf = (i) => section.getBoundingClientRect().top + scrollY + (span() * i) / (N - 1);
function goTo(i, now) { const y = topOf(clamp(i, 0, N - 1)); lenis ? lenis.scrollTo(y, { immediate: !!now, force: true }) : scrollTo({ top: y, behavior: now || calm ? "instant" : "smooth" }); }
let turn = 0, active = -1, caseOpen = false, zoom = 0, hot = null;
const mouse = new THREE.Vector2(9, 9), ray = new THREE.Raycaster();
function setActive(i) {
  if (i === active) return; active = i;
  const p = PROJECTS[i];
  $("wCount").textContent = `${i + 1} of ${N}`; $("wName").textContent = p.title.split(" – ")[0]; $("wRole").textContent = p.role.replace(" • ", ", ");
  ticks.forEach((b, k) => b.classList.toggle("is-on", k === i));
  if (caseOpen) fillCase(p);
}
function fillCase(p) {
  $("cName").textContent = p.title; $("cRole").textContent = p.role.replace(" • ", ", "); $("cDesc").textContent = p.desc; $("cTools").textContent = p.tools;
  $("cLive").hidden = !p.live; if (p.live) $("cLive").href = p.live;
}
function openCase(i) { goTo(i, true); turn = i; active = -1; caseOpen = hold.on = true; setActive(i); pin.classList.add("is-case"); $("case").hidden = false; lenis?.stop(); document.body.style.overflow = "hidden"; $("cClose").focus({ preventScroll: true }); }
function closeCase() { caseOpen = hold.on = false; pin.classList.remove("is-case"); $("case").hidden = true; document.body.style.overflow = ""; lenis?.start(); $("wOpen").focus({ preventScroll: true }); }
const stepCase = (d) => { const i = (active + d + N) % N; goTo(i, true); turn = i; setActive(i); };
setActive(0);
$("wOpen").addEventListener("click", () => openCase(active)); $("cClose").addEventListener("click", closeCase);
$("cPrev").addEventListener("click", () => stepCase(-1)); $("cNext").addEventListener("click", () => stepCase(1)); $("cFull").addEventListener("click", () => openLightbox(PROJECTS[active]));
addEventListener("keydown", (e) => {
  if (e.key === "Escape") return caseOpen && closeCase();
  if (caseOpen && lb.hidden && e.key === "ArrowRight") stepCase(1);
  if (caseOpen && lb.hidden && e.key === "ArrowLeft") stepCase(-1);
});
let grab = null;
const aim = (e) => { const r = pin.getBoundingClientRect(); mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2); };
const hitPlate = () => { ray.setFromCamera(mouse, cam); return ray.intersectObjects(plates).find((h) => h.object.material.opacity > 0.3)?.object ?? null; };
pin.addEventListener("pointerdown", (e) => { if (!caseOpen && !e.target.closest("button, a")) grab = { x: e.clientX, y: scrollY, moved: false, mouse: e.pointerType === "mouse" }; });
addEventListener("pointermove", (e) => {
  if (seen.get(section)) aim(e);
  if (!grab?.mouse) return;
  const d = e.clientX - grab.x; if (Math.abs(d) > 6) grab.moved = true;
  if (grab.moved) { pin.classList.add("is-drag"); const y = clamp(grab.y - d * 2.2, topOf(0), topOf(N - 1)); lenis ? lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y); }
});
addEventListener("pointercancel", () => (grab = null));
addEventListener("pointerup", (e) => {
  if (grab && !grab.moved && Math.abs(e.clientX - grab.x) < 8) { aim(e); const h = hitPlate(); if (h) openCase(h.userData.i); }
  grab = null; pin.classList.remove("is-drag");
});
function drawWheel(t, dt) {
  const p = clamp(-section.getBoundingClientRect().top / span()) * (N - 1);
  if (!caseOpen) { turn += (p - turn) * Math.min(1, dt * 7); setActive(Math.round(clamp(p, 0, N - 1))); }
  zoom += (+caseOpen - zoom) * Math.min(1, dt * 5);
  const m = small(), cx = m ? 0 : vw * 0.07, cy = m ? vh * 0.1 : -vh * 0.02, rx = m ? vw * 0.52 : vw * 0.31, ry = vh * (m ? 0.22 : 0.33), focus = m ? 105 : 150;
  const base = m ? 0.42 : 0.72, kz = ease(zoom);
  plates.forEach((o, i) => {
    let d = i - turn; d = ((d + N / 2) % N + N) % N - N / 2; // shortest way round
    const a = ((focus + d * 32.7) * Math.PI) / 180, near = (Math.cos((clamp(d, -5.5, 5.5) / 5.5) * Math.PI) + 1) / 2; // 11 places on the wheel, the rest wait out of sight
    const isOn = i === active, k = isOn ? kz : 0;
    const x = cx + Math.cos(a) * rx * mix(0.8, 1.1, near), y = cy + Math.sin(a) * ry, z = mix(-8, 1.4, near);
    o.position.set(mix(x, m ? 0 : -vw * 0.165, k), mix(y, m ? vh * 0.2 : 0, k), mix(z, 1, k));
    const open1 = Math.min((m ? vw * 0.86 : vw * 0.45) / o.userData.w, (vh * (m ? 0.42 : 0.74)) / o.userData.h) * (10 / 11), lift = o === hot && !caseOpen ? 1.06 : 1;
    o.scale.setScalar(mix(base * mix(0.85, 1.5, near ** 5), open1, k) * lift);
    o.rotation.set(mix(0.1, 0, k) + Math.sin(t * 0.7 + i) * 0.03, mix(0.34 * Math.cos(a) * -1, 0.12 + Math.sin(t * 0.6) * 0.05 + mouse.x * 0.05 * k, k), mix(clamp(-d * 0.16, -0.5, 0.5) - 0.1, 0, k));
    o.material.opacity = isOn ? 1 : clamp(mix(0.1, 1.25, near)) * clamp(5.5 - Math.abs(d)) * (1 - kz * 0.92);
    o.renderOrder = isOn ? 100 : Math.round(near * 50);
  });
  glow.material.blending = isLight() ? THREE.NormalBlending : THREE.AdditiveBlending; glow.position.x = cx; glow.position.y = cy; glow.material.rotation = t * 0.04; glow.material.opacity = 1 - kz * 0.8; glow.scale.setScalar((m ? 7 : 11) * (1 + Math.sin(t * 1.3) * 0.03));
  if (!caseOpen && !grab?.moved) { hot = hitPlate(); pin.classList.toggle("is-hot", !!hot); }
  if (!strong) { // draw a frame only when it differs from the last one
    const now = [turn.toFixed(2), zoom.toFixed(2), hot?.userData.i, isLight(), pictures === PROJECTS.length * 2].join();
    if (now === painted) return; painted = now;
  }
  renderer?.render(scene, cam);
}

/* ---------- 6. flyers: centre-focus gallery ---------- */
const flow = $("flow"), flowSeen = watch(flow), F = FLYERS.length;
let at = 0, atTo = 0, rest = 0, pull = null;
const leaves = FLYERS.map((f, i) => {
  const b = el("button", "", { type: "button", tabIndex: -1 }); b.setAttribute("aria-label", "Open " + f.title);
  const img = pic(f, { loading: "lazy", draggable: false }), r = img.width / img.height; b.append(img); b.style.setProperty("--r", r); b.style.setProperty("--q", Math.sqrt(r));
  b.addEventListener("click", () => { if (flow.dataset.moved) return; const d = near(i); Math.abs(d) < 0.5 ? openLightbox(f) : nudge(Math.round(d)); });
  flow.append(b); return b;
});
const near = (i) => { const d = i - at; return ((d + F / 2) % F + F) % F - F / 2; };
const nudge = (d) => { atTo = Math.round(atTo) + d; rest = 0; };
$("fPrev").addEventListener("click", () => nudge(-1)); $("fNext").addEventListener("click", () => nudge(1));
flow.addEventListener("pointerdown", (e) => { pull = { x: e.clientX, at: atTo }; delete flow.dataset.moved; });
addEventListener("pointermove", (e) => { if (!pull) return; const d = e.clientX - pull.x; if (Math.abs(d) > 6) flow.dataset.moved = 1; atTo = pull.at - d / (flow.offsetHeight * 0.5); rest = 0; });
["pointerup", "pointercancel"].forEach((n) => addEventListener(n, () => { if (pull) { atTo = Math.round(atTo); pull = null; } }));
let shown = -1;
function drawFlow(dt) {
  rest += dt; if (rest > 2.6 && !pull && !calm && lb.hidden) nudge(1);
  at += (atTo - at) * Math.min(1, dt * 6);
  const w = flow.offsetHeight * 0.76;
  leaves.forEach((b, i) => {
    const d = near(i), n = Math.abs(d), on = n < 5.5;
    b.style.visibility = on ? "visible" : "hidden"; if (!on) return;
    const x = Math.sign(d) * (Math.min(n, 1) * w * 0.86 + Math.max(0, n - 1) * w * 0.54);
    b.style.transform = `translateX(${x.toFixed(1)}px) translateZ(${(-Math.min(n, 1) * 130 - Math.max(0, n - 1) * 90).toFixed(1)}px) rotateY(${(clamp(d, -1, 1) * -38).toFixed(1)}deg)`;
    b.style.filter = `brightness(${clamp(1 - n * 0.24, 0.12).toFixed(2)})`; b.style.zIndex = 50 - Math.round(n * 5);
  });
  const c = ((Math.round(at) % F) + F) % F;
  if (c !== shown) { leaves[shown] && (leaves[shown].tabIndex = -1); shown = c; leaves[c].tabIndex = 0; $("fName").textContent = FLYERS[c].title; }
}

/* ---------- 7. tools in orbit ---------- */
const sky = $("sky"), skySeen = watch(sky);
const moons = TOOLS.map(([s, name, color], i) => { const m = el("div", "moon"); m.style.setProperty("--c", color); m.append(el("b", "", { textContent: s }), name); sky.append(m); return m; });
function drawSky(t) {
  const R = sky.offsetWidth / 2;
  moons.forEach((m, i) => {
    const inner = i < 3, n = inner ? 3 : 5, k = inner ? i : i - 3, a = (k / n) * 6.283 + (calm ? 0 : t * (inner ? 0.16 : -0.09)) + (inner ? 0.4 : 0), r = R * (inner ? 0.6 : 0.96);
    m.style.transform = `translate(${(Math.cos(a) * r).toFixed(1)}px, ${(Math.sin(a) * r).toFixed(1)}px)`;
  });
}

/* ---------- 8. chat ---------- */
REVIEWS.forEach((r) => {
  const f = el("figure", "say"), c = el("figcaption", "", { textContent: r.who + " " });
  c.append(el("span", "", { textContent: `${r.what}, ${r.stars}/5` })); f.append(el("blockquote", "", { textContent: r.text }), c); $("log").append(f);
});
if (!calm) {
  $("log").classList.add("js-in");
  const pop = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); pop.unobserve(e.target); } }), { threshold: 0.15 });
  document.querySelectorAll(".say").forEach((s) => pop.observe(s));
}

/* ---------- start ---------- */
const first = cards.map((c) => c.querySelector("img")).filter(Boolean); let got = 0;
const done = () => { if ($("loader").classList.contains("is-done")) return; $("loader").classList.add("is-done"); setTimeout(() => setFolder(true), 350); };
const count = () => { got++; const p = Math.round((got / first.length) * 100) + "%"; $("loaderBar").style.width = $("loaderPct").textContent = p; if (got >= first.length) done(); };
first.forEach((i) => (i.complete ? count() : (i.addEventListener("load", count), i.addEventListener("error", count))));
setTimeout(done, 5000);
start((t, dt) => {
  drawScroll(); drawFilm(t, dt);
  if (fanSeen()) drawFan(dt);
  if (wheelSeen()) drawWheel(t, dt);
  if (flowSeen()) drawFlow(dt);
  if (skySeen()) drawSky(t);
});
