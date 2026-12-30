// Site-wide motion layer (same on every page):
// Lenis smooth scroll, word-by-word heading rises, fade-ups, image curtain reveals,
// count-up numbers, cursor ring, glass header on scroll and a back-to-top button.
import Lenis from "lenis";

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(pointer: fine)").matches;
let started = false;
export let lenis = null;

export function initMotion() {
  if (started) return;
  started = true;
  document.documentElement.classList.add("motion");

  // 1. Smooth scroll (wheel only; touch keeps the native feel)
  if (!reduce) {
    document.documentElement.style.scrollBehavior = "auto";
    lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), anchors: true });
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    // the full-screen menu must not scroll the page behind it
    new MutationObserver(() => (document.body.classList.contains("menu-open") ? lenis.stop() : lenis.start()))
      .observe(document.body, { attributes: true, attributeFilter: ["class"] });
  }

  splitHeadings();
  markFadeUps();
  markImages();
  observe();
  counters();
  if (finePointer && !reduce) cursorRing();
  headerAndTop();
}

/* ---------- headings: each word rises out of its own mask ---------- */
function splitHeadings() {
  document.querySelectorAll(".display, .title, .pg-title").forEach((h) => {
    if (h.dataset.split) return;
    h.dataset.split = "1";
    let i = 0;
    const wrap = (inner) => {
      const w = document.createElement("span"); w.className = "w";
      const s = document.createElement("span"); s.className = "w__i"; s.style.setProperty("--wi", i++);
      s.append(inner); w.append(s); return w;
    };
    [...h.childNodes].forEach((node) => {
      if (node.nodeType === 3) {
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          frag.append(/^\s+$/.test(part) ? document.createTextNode(" ") : wrap(document.createTextNode(part)));
        });
        node.replaceWith(frag);
      } else if (node.nodeType === 1 && node.tagName !== "BR") {
        // keep <em> (gradient text) whole, one unit per word inside it
        const em = node, words = em.textContent.trim().split(/\s+/);
        if (em.children.length || words.length === 1) { const ph = document.createComment(""); em.replaceWith(ph); ph.replaceWith(wrap(em)); return; }
        const frag = document.createDocumentFragment();
        words.forEach((wd, k) => {
          const clone = em.cloneNode(false); clone.textContent = wd;
          if (k) frag.append(document.createTextNode(" "));
          frag.append(wrap(clone));
        });
        em.replaceWith(frag);
      }
    });
    h.classList.add("m-split");
  });
}

/* ---------- fade-up for copy, buttons and cards (uses `translate`, so 3D tilt transforms still work) ---------- */
const FADE = [
  ".kicker", ".lede", ".hero__copy .row", ".hero__actions", ".pg-hero__copy .row", ".pg-hero__copy > p:not(.kicker)",
  ".svc", ".step", ".review", ".tl > li", ".why > *", ".kit", ".strength", ".stack-cards > article", ".about__box",
  ".contact__card", ".cta", ".kittabs", ".stats > *", ".metrics > *", ".toolchips", ".socials", ".interests", ".worklist > *",
  ".banner", ".process", ".work-room__bar",
].join(",");
function markFadeUps() {
  document.querySelectorAll(FADE).forEach((el) => {
    if (el.closest(".menu, .lightbox, .reveal") || el.classList.contains("reveal") || el.classList.contains("m-up")) return;
    // stagger siblings that animate together
    const sibs = [...el.parentElement.children].filter((c) => c.matches(FADE));
    el.style.setProperty("--d", `${Math.min(sibs.indexOf(el), 8) * 80}ms`);
    el.classList.add("m-up");
  });
  document.querySelectorAll(".kicker").forEach((k) => k.classList.add("m-left"));
}

/* ---------- images: a curtain wipes off while the photo zooms out, then a soft parallax ---------- */
function markImages() { if (document.body.classList.contains("reel")) return; // the home page animates its own pictures
  document.querySelectorAll("main img").forEach((img) => {
    const box = img.parentElement;
    if (!box || box.closest(".lightbox, .menu") || box.classList.contains("m-img")) return;
    box.classList.add("m-img");
  });
}

function observe() {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add("m-in");
    io.unobserve(en.target);
  }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  document.querySelectorAll(".m-split, .m-up, .m-img").forEach((el) => io.observe(el));
  // anything added later (reviews, filters) just shows
  setTimeout(() => document.querySelectorAll(".m-up:not(.m-in)").forEach((el) => {
    const r = el.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) el.classList.add("m-in");
  }), 1200);

  // parallax on revealed images
  const imgs = [...document.querySelectorAll(".m-img img")];
  if (!imgs.length || reduce) return;
  const tick = () => {
    for (const img of imgs) {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) continue;
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; // -1..1
      img.style.setProperty("--py", `${(p * -7).toFixed(2)}%`);
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ---------- numbers count up when they come into view (40+, 4.7, 100%) ---------- */
function counters() {
  const els = [...document.querySelectorAll(".metrics strong, .stats strong, [data-count]")]
    .filter((el) => /^\s*[\d.]+/.test(el.textContent) && !el.children.length);
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    io.unobserve(en.target);
    const el = en.target, txt = el.textContent.trim(), m = txt.match(/^([\d.]+)(.*)$/);
    const end = parseFloat(m[1]), dec = (m[1].split(".")[1] || "").length, suffix = m[2];
    if (reduce) return;
    const t0 = performance.now(), dur = 1600;
    const step = (t) => {
      const k = Math.min(1, Math.max(0, (t - t0) / dur)), e = 1 - Math.pow(1 - k, 4);
      el.textContent = (end * e).toFixed(dec) + suffix;
      if (k < 1) requestAnimationFrame(step); else el.textContent = txt;
    };
    requestAnimationFrame(step);
  }), { threshold: 0.6 });
  els.forEach((el) => io.observe(el));
}

/* ---------- cursor ring that trails the pointer and grows over links ---------- */
function cursorRing() {
  const ring = document.createElement("div"); ring.className = "cursor-ring"; ring.setAttribute("aria-hidden", "true");
  const dot = document.createElement("div"); dot.className = "cursor-dot"; dot.setAttribute("aria-hidden", "true");
  document.body.append(ring, dot);
  let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, shown = false;
  addEventListener("pointermove", (e) => {
    x = e.clientX; y = e.clientY;
    if (!shown) { shown = true; rx = x; ry = y; document.documentElement.classList.add("has-cursor"); }
    const hot = e.target.closest && e.target.closest("a, button, [role=tab], input, textarea, select, .svc, .kit, .tilt");
    ring.classList.toggle("is-hot", !!hot);
  }, { passive: true });
  document.addEventListener("pointerleave", () => { shown = false; document.documentElement.classList.remove("has-cursor"); });
  addEventListener("pointerdown", () => ring.classList.add("is-down"));
  addEventListener("pointerup", () => ring.classList.remove("is-down"));
  const loop = () => {
    rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    dot.style.transform = `translate(${x}px, ${y}px)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}

/* ---------- header turns to glass after scrolling; back-to-top button ---------- */
function headerAndTop() {
  const nav = document.querySelector(".nav");
  const top = document.createElement("button");
  top.type = "button"; top.className = "to-top"; top.setAttribute("aria-label", "Back to top");
  top.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  document.body.append(top);
  top.addEventListener("click", () => (lenis ? lenis.scrollTo(0, { duration: 1.6 }) : scrollTo({ top: 0, behavior: "smooth" })));
  const onScroll = () => {
    const y = scrollY;
    nav && nav.classList.toggle("is-scrolled", y > 40);
    top.classList.toggle("is-on", y > innerHeight * 0.8);
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}
