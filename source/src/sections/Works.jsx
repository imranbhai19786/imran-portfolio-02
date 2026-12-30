export default function Works() {
  return (
    <section className="fan" id="works">
      <div className="fan__stage" id="fan">
        <button
          type="button"
          className="folder"
          id="folder"
          aria-label="Open or close the work folder"
          aria-expanded="true"
        >
          <i className="folder__back" />
        </button>
        <div className="folder__front" aria-hidden="true">
          <span id="folderCount" />
        </div>
        <span className="folder__name" aria-hidden="true">
          imran-folio 2026
        </span>{" "}
        <svg className="fan__cursor" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M2 1.5 17.5 9 10.6 11 7.4 17.5Z" />
        </svg>
      </div>
      <div className="fan__copy">
        <h2>
          Open the
          <br />
          work folder
        </h2>
      </div>
      <div className="fan__now">
        <p>
          <strong id="fanName" />
          <span id="fanKind" />
        </p>
        <div>
          <button type="button" className="round" id="fanPrev" aria-label="Previous work">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <button type="button" className="round" id="fanNext" aria-label="Next work">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
