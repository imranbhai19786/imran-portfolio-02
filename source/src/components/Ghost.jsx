/** Big outline words that slide behind a section as you scroll. */
export default function Ghost({ words }) {
  return (
    <div className="ghost" aria-hidden="true">
      {words.map((word, i) => <p key={i}>{Array.from({ length: 8 }, (_, k) => <span key={k}>{word}</span>)}</p>)}
    </div>
  );
}
