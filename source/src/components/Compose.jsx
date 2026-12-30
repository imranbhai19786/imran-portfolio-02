import { useState } from "react";
import { addUserReview, readReview } from "../lib/reviews.js";
import Bubble from "./Bubble.jsx";

const EMPTY = { who: "", what: "", text: "", stars: 5 };
const STAR = "M12 1.8l3.1 6.5 7.1.9-5.2 4.9 1.3 7.1L12 17.7l-6.3 3.5L7 14.1 1.8 9.2l7.1-.9z";

/** Review form with a live preview of the bubble. */
export default function Compose() {
  const [draft, setDraft] = useState(EMPTY), [saved, setSaved] = useState(false);
  const submit = (e) => {
    e.preventDefault();
    const form = e.currentTarget, review = readReview(form);
    if (!review.who || !review.text) return;
    addUserReview(review);
    form.reset();
    setDraft(EMPTY);
    setSaved(true);
    const y = document.getElementById("talk").getBoundingClientRect().top + scrollY - 140;
    dispatchEvent(new CustomEvent("page:scroll", { detail: { y } }));
  };
  return (
    <div className="win__body compose">
      <div>
        <h2>Share your experience</h2>
        <p className="soft">Your feedback helps me grow. It is saved in this browser only.</p>
        <Bubble id="preview" review={{ ...draft, who: draft.who || "Your name", text: draft.text || "Your review shows up here as you type." }} />
      </div>
      <form className="form" id="reviewForm" onInput={(e) => setDraft(readReview(e.currentTarget))} onSubmit={submit}>
        <label>Your name<input name="who" required maxLength={40} autoComplete="name" /></label>
        <label>Company or role<input name="what" maxLength={50} autoComplete="organization" /></label>
        <fieldset className="stars">
          <legend>Rating</legend>
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n}><input type="radio" name="stars" value={n} aria-label={`${n} of 5`} defaultChecked={n === 5} /><svg viewBox="0 0 24 24" aria-hidden="true"><path d={STAR} /></svg></label>
          ))}
        </fieldset>
        <label>Your review<textarea name="text" rows={4} required maxLength={220} /></label>
        <button className="btn btn--solid btn--full" type="submit">Submit review</button>
        <p className="saved" id="saved" role="status">{saved ? "Thank you. Your review is in the chat above." : ""}</p>
      </form>
    </div>
  );
}
