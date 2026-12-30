export default function Projects() {
  return (
    <section className="wheel" id="projects">
      <div className="wheel__pin" id="pin">
        <canvas id="wheel" aria-hidden="true" />
        <div className="wheel__label" id="label">
          <span id="wCount" />
          <h2 id="wName" />
          <p id="wRole" />
          <button type="button" className="btn btn--solid" id="wOpen">
            Open project
          </button>
        </div>
        <div className="ticks" id="ticks" role="group" aria-label="Jump to a project" />
        <aside className="case" id="case" role="dialog" aria-modal="true" aria-labelledby="cName" hidden>
          <p className="case__role" id="cRole" />
          <h2 id="cName" />
          <p className="soft" id="cDesc" />
          <dl>
            <dt>Tools</dt>
            <dd id="cTools" />
          </dl>
          <div className="case__row">
            <a className="btn btn--solid" id="cLive" target="_blank" rel="noopener">
              View project
            </a>
            <button type="button" className="btn btn--glass" id="cFull">
              Full image
            </button>
            <button type="button" className="round" id="cPrev" aria-label="Previous project">
              <svg viewBox="0 0 24 24">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button type="button" className="round" id="cNext" aria-label="Next project">
              <svg viewBox="0 0 24 24">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          <button type="button" className="round case__x" id="cClose" aria-label="Close project">
            <svg viewBox="0 0 24 24">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </aside>
      </div>
    </section>
  );
}
