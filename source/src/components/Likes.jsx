import { INTERESTS } from "../data/data.js";

export default function Likes() {
  return <ul className="likes" id="likes">{INTERESTS.map((k) => <li key={k.name}>{k.name}</li>)}</ul>;
}
