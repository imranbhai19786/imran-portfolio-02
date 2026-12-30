// Runs in <head> before the page paints, so a saved light theme never flashes dark first.
(() => {
  const root = document.documentElement, KEY = "imran-theme", store = { get() { try { return localStorage.getItem(KEY); } catch { return null; } }, set(v) { try { localStorage.setItem(KEY, v); } catch { /* private mode: the choice lasts for this page */ } } };
  const label = (b) => b && b.setAttribute("aria-label", root.dataset.theme === "light" ? "Switch to dark theme" : "Switch to light theme");
  const apply = (v) => {
    root.dataset.theme = v;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", v === "light" ? "#F1ECFE" : "#100B20");
    label(document.getElementById("themeBtn"));
    dispatchEvent(new Event("themechange"));
  };
  apply(store.get() === "light" ? "light" : "dark");
  addEventListener("storage", (e) => e.key === KEY && apply(e.newValue === "light" ? "light" : "dark")); // other open tabs follow
  document.addEventListener("DOMContentLoaded", () => {
    apply(root.dataset.theme);
    const btn = document.getElementById("themeBtn");
    btn.addEventListener("click", () => {
      const next = root.dataset.theme === "light" ? "dark" : "light"; store.set(next);
      if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return apply(next);
      const r = btn.getBoundingClientRect(), x = r.x + r.width / 2, y = r.y + r.height / 2, far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      // the new theme opens as a circle from the icon
      document.startViewTransition(() => apply(next)).ready.then(() => root.animate({ clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] }, { duration: 750, easing: "cubic-bezier(.6,0,.2,1)", pseudoElement: "::view-transition-new(root)" })).catch(() => {});
    });
  });
})();
