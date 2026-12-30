/* Shared HTML blocks, filled from data.js so every page shows the same content */
import { initMotion } from "./motion.js?v=3";
import { SERVICES, PROCESS, REVIEWS, EXPERIENCE, EDUCATION, SKILLS, SKILL_GROUPS, STRENGTHS, INTERESTS } from "./data.js?v=9";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const fill = (sel, html) => document.querySelectorAll(sel).forEach((el) => (el.innerHTML = html));
const stars = (n) => "★★★★★".slice(0, n) + "<i>" + "★★★★★".slice(n) + "</i>";

export function renderAll() {
  wireMenu();
  fill("[data-services]", SERVICES.map((s) => `
    <article class="svc glass tilt" data-svc="${s.key}" style="--c:#${s.color.toString(16).padStart(6, "0")}">
      <span class="svc__n">${s.n}</span>
      <h3>${esc(s.title)}</h3>
      <p>${esc(s.text)}</p>
      <a href="contact.html" class="svc__more">Start a project &rarr;</a>
    </article>`).join(""));

  fill("[data-process]", PROCESS.map(([n, t, d]) => `
    <li class="step" data-n="${n}"><em>${n}</em><strong>${esc(t)}</strong><span>${esc(d)}</span></li>`).join(""));

  fill("[data-reviews]", REVIEWS.map((r) => `
    <figure class="review glass tilt">
      <div class="review__stars" aria-label="${r.stars} out of 5 stars">${stars(r.stars)}</div>
      <blockquote>&ldquo;${esc(r.text)}&rdquo;</blockquote>
      <figcaption><strong>${esc(r.who)}</strong><span>${esc(r.what)}</span></figcaption>
    </figure>`).join(""));

  fill("[data-experience]", EXPERIENCE.map((e) => `
    <li class="tl__item glass tilt">
      <span class="mono">${esc(e.when)}</span>
      <h3>${esc(e.role)}</h3>
      <p class="tl__org">${esc(e.org)}</p>
      <ul>${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
    </li>`).join(""));

  fill("[data-education]", EDUCATION.map((e) => `
    <li class="tl__item glass tilt">
      <span class="mono">${esc(e.when)}</span>
      <h3>${esc(e.title)}</h3>
      <p class="tl__org">${esc(e.where)}</p>
      <p>${esc(e.text)}</p>
    </li>`).join(""));

  // skill cards: an animated progress ring per skill (fills when the block scrolls into view)
  const C = 2 * Math.PI * 34;
  fill("[data-skills]", SKILLS.map((k, i) => `
    <article class="skill tilt" style="--c:${k.color}; --off:${(C * (1 - k.pct / 100)).toFixed(1)}; --i:${i}">
      <div class="skill__ring">
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="40" cy="40" r="34" class="skill__track" />
          <circle cx="40" cy="40" r="34" class="skill__bar" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${C.toFixed(1)}" />
        </svg>
        <strong>${k.pct}<small>%</small></strong>
      </div>
      <div class="skill__body">
        <span class="skill__icon" aria-hidden="true">${esc(k.icon)}</span>
        <h3>${esc(k.name)}</h3>
        <p>${k.tools.map((t) => `<span>${esc(t)}</span>`).join("")}</p>
      </div>
    </article>`).join(""));

  // full toolkit: one card per category
  fill("[data-skillgroups]", SKILL_GROUPS.map((g, i) => `
    <article class="kit tilt reveal" style="--c:${g.color}; --i:${i}">
      <header><span class="kit__icon">${esc(g.icon)}</span><h3>${esc(g.name)}</h3><em>${String(g.items.length).padStart(2, "0")}</em></header>
      <ul>${g.items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    </article>`).join(""));
  // compact toolkit with category tabs (home page)
  document.querySelectorAll("[data-kittabs]").forEach((box) => {
    box.innerHTML = `<div class="kittabs__bar" role="tablist">${SKILL_GROUPS.map((g, i) =>
      `<button type="button" role="tab" style="--c:${g.color}" data-k="${i}"${i ? "" : ' class="is-on"'}>${esc(g.icon)} ${esc(g.name)}</button>`).join("")}</div><p class="kittabs__chips"></p>`;
    const chips = box.querySelector(".kittabs__chips");
    const show = (i) => {
      const g = SKILL_GROUPS[i];
      box.querySelectorAll("button").forEach((b) => b.classList.toggle("is-on", +b.dataset.k === i));
      chips.style.setProperty("--c", g.color);
      chips.innerHTML = g.items.map((t, j) => `<span style="--j:${j}">${esc(t)}</span>`).join("");
    };
    box.addEventListener("click", (e) => { const b = e.target.closest("button[data-k]"); if (b) show(+b.dataset.k); });
    show(0);
  });
  fill("[data-strengths]", STRENGTHS.map((k, i) => `
    <div class="strength tilt" style="--i:${i}"><i>${esc(k.icon)}</i><strong>${esc(k.name)}</strong><span>${esc(k.text)}</span></div>`).join(""));
  fill("[data-interests]", INTERESTS.map((k) => `<span><i>${esc(k.icon)}</i>${esc(k.name)}</span>`).join(""));
  initMotion();
}

/** Reviews visitors add themselves are kept in this browser only (there is no server). */
const KEY = "imran3d.reviews";
export function userReviews() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
}
export function addUserReview(r) {
  const list = userReviews();
  list.unshift(r);
  localStorage.setItem(KEY, JSON.stringify(list.slice(0, 20)));
}
export function renderUserReviews(el) {
  el.innerHTML = userReviews().map((r) => `
    <figure class="review glass">
      <div class="review__stars">${stars(r.stars)}</div>
      <blockquote>&ldquo;${esc(r.text)}&rdquo;</blockquote>
      <figcaption><strong>${esc(r.who)}</strong><span>${esc(r.what || "Visitor review")}</span></figcaption>
    </figure>`).join("");
}

/** Contact forms open the visitor's email app with the message filled in. */
export function wireMailForms(email) {
  document.querySelectorAll("form[data-mail]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form));
      const subject = `Project inquiry from ${d.name || "your portfolio"}`;
      const body = Object.entries(d).filter(([, v]) => v).map(([k, v]) => `${k[0].toUpperCase() + k.slice(1)}: ${v}`).join("\n");
      location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
  });
}

/** Light 3D tilt for any .tilt element. */
export function wireTilt() {
  if (matchMedia("(hover: none)").matches) return;
  document.querySelectorAll(".tilt").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(6px)`;
    });
    el.addEventListener("pointerleave", () => (el.style.transform = ""));
  });
}

/** Reveal-on-scroll for .reveal elements and meter bars. */
export function wireReveal() {
  const io = new IntersectionObserver((entries) => entries.forEach((en) => en.isIntersecting && en.target.classList.add("is-in")), { threshold: 0.2 });
  document.querySelectorAll(".reveal, .meters, .skills").forEach((el) => io.observe(el));
}

/** Header menu button: opens the full-screen page menu. */
function wireMenu() {
  const btn = document.querySelector(".nav__burger"), menu = document.getElementById("menu");
  if (!btn || !menu) return;
  const set = (open) => {
    document.body.classList.toggle("menu-open", open);
    btn.setAttribute("aria-expanded", open); btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.setAttribute("aria-hidden", !open);
  };
  btn.addEventListener("click", () => set(!document.body.classList.contains("menu-open")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a") || e.target === menu) set(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape") set(false); });
}
