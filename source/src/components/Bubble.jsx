/** One review as a chat bubble. */
export default function Bubble({ review: r, id }) {
  return (
    <figure className="say" id={id}>
      <blockquote>{r.text}</blockquote>
      <figcaption>{r.who} <span>{r.what ? `${r.what}, ` : ""}{r.stars}/5</span></figcaption>
    </figure>
  );
}
