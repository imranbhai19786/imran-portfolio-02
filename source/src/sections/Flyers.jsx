export default function Flyers() {
  return (
    <section className="flyers" id="flyers">
      <h2 className="big">Flyers &amp; social posts</h2>
      <div className="flow" id="flow" />
      <div className="flow__bar">
        <button type="button" className="round" id="fPrev" aria-label="Previous flyer">
          <svg viewBox="0 0 24 24">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <p id="fName" aria-live="off" />
        <button type="button" className="round" id="fNext" aria-label="Next flyer">
          <svg viewBox="0 0 24 24">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}
