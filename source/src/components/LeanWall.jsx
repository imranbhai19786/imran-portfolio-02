import { ALL_WORK, shapeOf } from "../lib/work.js";
import Pic from "./Pic.jsx";

const mixed = ALL_WORK.map((it, i) => [it, (i * 7) % ALL_WORK.length]).sort((a, b) => a[1] - b[1]).slice(0, 60);
const cols = Array.from({ length: 6 }, () => ({ tall: 0, set: [] })); // each picture goes to the shortest column
mixed.forEach(([it]) => { const c = cols.reduce((m, k) => (k.tall < m.tall ? k : m)); c.set.push(it); c.tall += 1 / shapeOf(it) + 0.07; });

/** The leaning wall of moving pictures behind the Work heading. */
export default function LeanWall() {
  return (
    <div className="lean__wall" id="lean" aria-hidden="true">
      {cols.map(({ set }, i) => <div className="lean__col" key={i}>{[...set, ...set].map((it, k) => <Pic key={k} item={it} />)}</div>)}
    </div>
  );
}
