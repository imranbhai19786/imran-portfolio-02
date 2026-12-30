export default function Reviews() {
  return (
    <section className="chat" id="reviews">
      <div className="chat__head">
        <h2 className="big">What clients say</h2>
        <p>
          <strong>4.7</strong> average rating
        </p>
        <p>
          <strong>50+</strong> projects completed
        </p>
        <a href="reviews.html" className="btn btn--glass">
          Read and give a review
        </a>
      </div>
      <div className="chat__log" id="log" />
    </section>
  );
}
