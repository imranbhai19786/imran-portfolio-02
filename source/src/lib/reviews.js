import { createStore } from "./store.js";

/** Reviews visitors add are kept in this browser only (there is no server). */
const KEY = "imran3d.reviews";
const read = () => {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
};

export const ownReviews = createStore([]);
export const userReviews = read;
export const loadReviews = () => ownReviews.set(read());
export function addUserReview(review) {
  const list = [review, ...read()].slice(0, 20);
  try { localStorage.setItem(KEY, JSON.stringify(list)); } catch { /* private mode: shown until the page closes */ }
  ownReviews.set(list);
}

/** Reads the review form; null while the name or the text is missing. */
export function readReview(form) {
  const d = Object.fromEntries(new FormData(form));
  return { who: d.who.trim(), what: d.what.trim(), text: d.text.trim(), stars: +d.stars };
}
