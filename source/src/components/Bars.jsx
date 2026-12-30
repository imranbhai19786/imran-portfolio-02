import { useEffect, useRef, useState } from "react";
import { SKILLS } from "../data/data.js";
import { tone } from "../lib/work.js";

/** Skill bars that grow when they come into view. */
export default function Bars() {
  const box = useRef(null), [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(box.current);
    return () => io.disconnect();
  }, []);
  return (
    <div className={seen ? "bars is-in" : "bars"} id="bars" ref={box}>
      {SKILLS.map((k, i) => (
        <div className="bar" key={k.name} style={{ ...tone(i), "--p": k.pct }}>
          <strong>{k.pct}%</strong><h3>{k.name}</h3><p>{k.tools.join(", ")}</p>
        </div>
      ))}
    </div>
  );
}
