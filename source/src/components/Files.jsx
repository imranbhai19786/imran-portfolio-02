import { EDUCATION, EXPERIENCE } from "../data/data.js";
import { tone } from "../lib/work.js";

const FILES = [
  ...EXPERIENCE.map((e) => ({ tab: e.when, title: e.role, where: e.org, points: e.points })),
  ...EDUCATION.map((e) => ({ tab: e.when, title: e.title, where: e.where, text: e.text })),
];

/** One paper file per job or course. */
export default function Files() {
  return (
    <div className="files" id="files">
      {FILES.map((f, i) => (
        <article className="file" key={f.title + f.tab} data-tab={f.tab} style={tone(i)}>
          <div className="file__in">
            <div><h3>{f.title}</h3><p>{f.where}</p></div>
            {f.points ? <ul>{f.points.map((p) => <li key={p}>{p}</li>)}</ul> : <p>{f.text}</p>}
          </div>
        </article>
      ))}
    </div>
  );
}
