// Inner pages of the motion edition: each page starts only its own part.
import { WORK, show as showWork } from "./works.js";
import { calm, $, clamp, watch, start } from "./core.js";
import { tone as colours } from "../lib/work.js";

const tone = (n, i) => { for (const [k, v] of Object.entries(colours(i))) n.style.setProperty(k, v); return n; };
let draw;

const pages = {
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

  contact() { [...$("whys").children].forEach((n, i) => { tone(n, i); n.style.setProperty("--o", [30, -10, 44, 8][i] + "px"); }); },
};
pages[document.body.dataset.page]?.();
start((t, dt) => draw && draw(t, dt));
