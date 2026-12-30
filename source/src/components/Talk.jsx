import { useEffect } from "react";
import { REVIEWS } from "../data/data.js";
import { loadReviews, ownReviews } from "../lib/reviews.js";
import Bubble from "./Bubble.jsx";

/** The review chat: client reviews first, then the ones added in this browser. */
export default function Talk() {
  const own = ownReviews.use();
  useEffect(loadReviews, []);
  return <div className="chat__log talk" id="talk">{[...REVIEWS, ...own].map((r, i) => <Bubble key={i} review={r} />)}</div>;
}
