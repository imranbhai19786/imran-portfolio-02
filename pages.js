// Inner pages of the motion edition: each page starts only its own part.
import { PROJECTS, SCHOOL_PROTOS, FLYERS, EXPERIENCE, EDUCATION, SKILLS, SKILL_GROUPS, STRENGTHS, INTERESTS, REVIEWS, categoryOf } from "./data.js?v=9";
import { WORK, show as showWork } from "./works.js?v=3";
import { userReviews, addUserReview } from "./ui.js?v=12";
import { lenis, calm, $, clamp, shapeOf, pic, el, watch, openLightbox, start } from "./core.js?v=6";

const TONES = [["#D8B4FE", "#21143A"], ["#F8F7FF", "#21143A"], ["#7C4DF0", "#fff"], ["#B794FC", "#21143A"], ["#4b2a9c", "#fff"], ["#E9D5FF", "#21143A"]];
const tone = (n, i) => { n.style.setProperty("--c", TONES[i % 6][0]); n.style.setProperty("--t", TONES[i % 6][1]); n.style.setProperty("--i", i); return n; };
const onSight = (n, threshold = 0.2) => { const o = new IntersectionObserver((e) => { if (e[0].isIntersecting) { n.classList.add("is-in"); o.disconnect(); } }, { threshold }); o.observe(n); };
let draw;

const pages = {
  about() {
    const add = (tab, title, where, body, i) => { // one paper file per job or course
      const f = tone(el("article", "file"), i); f.dataset.tab = tab;
      const box = el("div", "file__in"), a = el("div", ""); a.append(el("h3", "", { textContent: title }), el("p", "", { textContent: where })); box.append(a, body); f.append(box); $("files").append(f);
    };
    EXPERIENCE.forEach((e, i) => { const ul = el("ul", ""); ul.append(...e.points.map((p) => el("li", "", { textContent: p }))); add(e.when, e.role, e.org, ul, i); });
    EDUCATION.forEach((e, i) => add(e.when, e.title, e.where, el("p", "", { textContent: e.text }), i + EXPERIENCE.length));
    SKILLS.forEach((k, i) => { const b = tone(el("div", "bar"), i); b.style.setProperty("--p", k.pct); b.append(el("strong", "", { textContent: k.pct + "%" }), el("h3", "", { textContent: k.name }), el("p", "", { textContent: k.tools.join(", ") })); $("bars").append(b); });
    onSight($("bars"));
    SKILL_GROUPS.forEach((g) => { const d = el("div", ""); d.append(el("dt", "", { textContent: g.name }), el("dd", "", { textContent: g.items.join(", ") })); $("kit").append(d); });
    STRENGTHS.forEach((s, i) => {
      const b = el("button", "switch", { type: "button" }), t = el("span", ""); t.append(el("strong", "", { textContent: s.name }), el("span", "", { textContent: s.text })); b.append(t);
      b.setAttribute("aria-pressed", i % 2 === 0); b.addEventListener("click", () => b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true")); $("switches").append(b);
    });
    $("likes").append(...INTERESTS.map((k) => el("li", "", { textContent: k.name })));
  },

  services() {
    const deck = $("deck"), list = [...deck.children];
    const show = (i) => list.forEach((p, k) => { p.classList.toggle("is-on", k === i); p.querySelector(".panelx__tab").setAttribute("aria-expanded", k === i); });
    list.forEach((p, i) => { tone(p, i); const kind = p.className.match(/strip--(\w+)x/)[1]; if (WORK[kind]) showWork(p.querySelector(".strip__art"), p.querySelector("h2").textContent, WORK[kind]); p.querySelector(".panelx__tab").addEventListener("click", () => show(i)); });
    const size = () => deck.style.setProperty("--open", Math.max(320, ((deck.clientWidth - 40) * 7) / 11) + "px"); // open panel keeps its width while it slides
    new ResizeObserver(size).observe(deck); size(); show(0);
    const path = $("trail"), box = $("path"), on = watch(box), L = path.getTotalLength(); path.style.strokeDasharray = L;
    draw = () => { if (on()) { const r = box.getBoundingClientRect(); path.style.strokeDashoffset = L * (1 - clamp((innerHeight * 0.8 - r.top) / (r.height * 0.95))); } };
    if (calm) { path.style.strokeDashoffset = 0; draw = null; }
  },

  work() {
    const items = [...PROJECTS, ...SCHOOL_PROTOS, ...FLYERS].map((it) => ({ ...it, cat: categoryOf(it) }));
    const cols = Array.from({ length: 6 }, () => ({ tall: 0, set: [] })); // each picture goes to the shortest column
    [...items].sort((x, y) => (items.indexOf(x) * 7) % items.length - (items.indexOf(y) * 7) % items.length).slice(0, 60).forEach((it) => { const c = cols.reduce((m, k) => (k.tall < m.tall ? k : m)); c.set.push(it); c.tall += 1 / shapeOf(it) + 0.07; });
    cols.forEach(({ set }) => { const col = el("div", "lean__col"); col.append(...[...set, ...set].map((it) => pic(it))); $("lean").append(col); });
    const cards = items.map((it) => { const b = el("button", "", { type: "button" }); b.append(pic(it, { loading: "lazy" }), el("strong", "", { textContent: it.title }), el("span", "", { textContent: it.cat })); b.addEventListener("click", () => openLightbox(it)); $("shelf").append(b); return b; });
    ["All", "UI Design", "Web Design", "Branding", "Development", "Graphic Projects"].forEach((name, i) => {
      const hits = items.filter((it) => !i || it.cat === name).length, b = el("button", "", { type: "button", textContent: i ? name : "All projects" });
      b.append(el("sup", "", { textContent: hits })); b.setAttribute("aria-pressed", !i);
      b.addEventListener("click", () => {
        [...$("sift").children].forEach((x) => x.setAttribute("aria-pressed", x === b));
        cards.forEach((c, k) => (c.hidden = i > 0 && items[k].cat !== name));
        const y = $("sift").parentElement.getBoundingClientRect().top + scrollY - 20; if (scrollY > y) lenis ? lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y);
      });
      $("sift").append(b);
    });
  },

  reviews() {
    const bubble = (r) => { const f = el("figure", "say"), c = el("figcaption", "", { textContent: r.who + " " }); c.append(el("span", "", { textContent: `${r.what ? r.what + ", " : ""}${r.stars}/5` })); f.append(el("blockquote", "", { textContent: r.text }), c); return f; };
    const refresh = () => { const all = [...REVIEWS, ...userReviews()]; $("talk").replaceChildren(...all.map(bubble)); $("reviewCount").textContent = all.length; };
    refresh();
    const form = $("reviewForm"), read = () => { const d = Object.fromEntries(new FormData(form)); return { who: d.who.trim(), what: d.what.trim(), text: d.text.trim(), stars: +d.stars }; };
    const live = () => { const r = read(); const b = bubble({ ...r, who: r.who || "Your name", text: r.text || "Your review shows up here as you type." }); b.id = "preview"; $("preview").replaceWith(b); };
    form.addEventListener("input", live); live();
    form.addEventListener("submit", (e) => {
      e.preventDefault(); const r = read(); if (!r.who || !r.text) return;
      addUserReview(r); form.reset(); live(); refresh(); $("saved").textContent = "Thank you. Your review is in the chat above.";
      const y = $("talk").getBoundingClientRect().top + scrollY - 140; lenis ? lenis.scrollTo(y) : scrollTo(0, y);
    });
  },

  contact() { [...$("whys").children].forEach((n, i) => { tone(n, i); n.style.setProperty("--o", [30, -10, 44, 8][i] + "px"); }); },
};
pages[document.body.dataset.page]();
start((t, dt) => draw && draw(t, dt));
