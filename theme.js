// Runs in <head> before the page paints, so a saved light theme never flashes dark first. ThemeButton.jsx calls setTheme.
(() => {
  const root = document.documentElement, KEY = "imran-theme";
  window.setTheme = (value, save) => {
    root.dataset.theme = value;
    if (save) try { localStorage.setItem(KEY, value); } catch { /* private mode: the choice lasts for this page */ }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", value === "light" ? "#F1ECFE" : "#100B20");
    dispatchEvent(new Event("themechange"));
  };
  let saved = null;
  try { saved = localStorage.getItem(KEY); } catch { /* private mode */ }
  window.setTheme(saved === "light" ? "light" : "dark");
  addEventListener("storage", (e) => e.key === KEY && window.setTheme(e.newValue === "light" ? "light" : "dark")); // other open tabs follow
})();
