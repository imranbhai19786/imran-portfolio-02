const PAGES = ["Home", "About", "Services", "Work", "Reviews", "Contact"];

export default function SiteFooter() {
  return (
    <>
      <nav className="links" aria-label="Footer">
        {PAGES.map((name) => <a key={name} href={name === "Home" ? "index.html" : `${name.toLowerCase()}.html`}>{name}</a>)}
      </nav>
      <footer className="end"><span>© 2026 Imran • imranportfolio02</span><a href="https://imranbhai19786.github.io/imran-portfolio-01/">Imran Portfolio 01</a></footer>
    </>
  );
}
