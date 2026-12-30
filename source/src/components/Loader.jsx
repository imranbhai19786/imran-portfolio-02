export default function Loader() {
  return (
    <div className="loader" id="loader">
      <div className="loader__mark" aria-label="IMRAN">
        {[..."IMRAN"].map((letter, i) => <span key={i} style={{ "--l": i }}>{letter}</span>)}
      </div>
      <div className="loader__bar"><i id="loaderBar" /></div>
      <span className="loader__pct" id="loaderPct">0%</span>
    </div>
  );
}
