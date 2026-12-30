import { useEffect, useState } from "react";
import ThemeButton from "./ThemeButton.jsx";

const PAGES = ["Home", "About", "Services", "Work", "Reviews", "Contact"];
const file = (name) => (name === "Home" ? "index" : name.toLowerCase());

/** Top bar and the full-screen page menu. */
export default function Header({ page }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    if (!open) return;
    const onKey = (e) => { if (e.key === "Escape") setOpen(false); };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="nav">
        <a href={page === "index" ? "#hero" : "index.html"} className="brand"><strong className="brand__name">IMRAN</strong></a>
        <div className="nav__actions">
          <ThemeButton />
          <a href="tel:+916397435909" className="nav__icon nav__call" aria-label="Call Imran"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg></a>
          <a href="contact.html" className="nav__cta">Let’s Talk <span aria-hidden="true">→</span></a>
          <button type="button" className="nav__icon nav__burger" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="menu"><i /><i /><i /></button>
        </div>
      </header>

      <div className="menu" id="menu" aria-hidden={!open} onClick={(e) => { if (e.target === e.currentTarget || e.target.closest("a")) setOpen(false); }}>
        <div className="menu__inner">
          <nav className="menu__nav" aria-label="Pages">
            <p className="mono menu__label">Menu</p>
            <ol className="menu__links">
              {PAGES.map((name, i) => {
                const here = file(name) === page;
                return (
                  <li key={name} style={{ "--i": i }}>
                    <a href={`${file(name)}.html`} className={here ? "is-active" : undefined} aria-current={here ? "page" : undefined}><em>0{i + 1}</em>{name}</a>
                  </li>
                );
              })}
            </ol>
          </nav>
          <div className="menu__side">
            <p className="mono menu__label">Get in touch</p>
            <a href="mailto:imran.codewithdesign@gmail.com">imran.codewithdesign@gmail.com</a>
            <a href="https://wa.me/916397435909" target="_blank" rel="noopener">+91 639-743-5909</a>
            <span>DLF Phase 3, Gurugram, India</span>
            <a href="assets/Imran-Resume.pdf?v=2" target="_blank" rel="noopener" className="btn btn--glass">Resume ↗</a>
          </div>
        </div>
      </div>
    </>
  );
}
