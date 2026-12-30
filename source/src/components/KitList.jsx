import { SKILL_GROUPS } from "../data/data.js";

export default function KitList() {
  return (
    <dl className="kitlist" id="kit">
      {SKILL_GROUPS.map((g) => <div key={g.name}><dt>{g.name}</dt><dd>{g.items.join(", ")}</dd></div>)}
    </dl>
  );
}
