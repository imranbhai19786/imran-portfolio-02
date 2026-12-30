import { createStore } from "../lib/store.js";
import { useEffect } from "react";

const theme = createStore("dark");

export default function ThemeButton() {
  const now = theme.use();
  useEffect(() => {
    const read = () => theme.set(document.documentElement.dataset.theme);
    read();
    addEventListener("themechange", read); // also fired when another open tab changes the theme
    return () => removeEventListener("themechange", read);
  }, []);

  const flip = (e) => {
    const root = document.documentElement, next = now === "light" ? "dark" : "light";
    const apply = () => window.setTheme(next, true);
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply();
    const r = e.currentTarget.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2;
    const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    // the new theme opens as a circle from the icon
    document.startViewTransition(apply).ready.then(() => root.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] },
      { duration: 750, easing: "cubic-bezier(.6,0,.2,1)", pseudoElement: "::view-transition-new(root)" },
    )).catch(() => {});
  };

  return (
    <button type="button" className="nav__icon nav__theme" id="themeBtn" onClick={flip} aria-label={now === "light" ? "Switch to dark theme" : "Switch to light theme"}>
      <svg viewBox="0 0 24 24" aria-hidden="true"><mask id="moonCut"><rect x="-4" y="-4" width="32" height="32" fill="#fff"/><circle cx="32" cy="-8" r="8" fill="#000"/></mask><circle className="sun-core" cx="12" cy="12" r="5" mask="url(#moonCut)"/><path className="rays" d="M12 1.5v2.5M12 20v2.5M1.5 12H4M20 12h2.5M4.6 4.6l1.8 1.8M17.6 17.6l1.8 1.8M4.6 19.4l1.8-1.8M17.6 6.4l1.8-1.8"/></svg>
    </button>
  );
}
