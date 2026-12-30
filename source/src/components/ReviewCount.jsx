import { REVIEWS } from "../data/data.js";
import { ownReviews } from "../lib/reviews.js";

export default function ReviewCount() {
  return <strong id="reviewCount">{String(REVIEWS.length + ownReviews.use().length)}</strong>;
}
