import { useState } from "react";
import { STRENGTHS } from "../data/data.js";

function Switch({ name, text, start }) {
  const [on, setOn] = useState(start);
  return <button type="button" className="switch" aria-pressed={on} onClick={() => setOn(!on)}><span><strong>{name}</strong><span>{text}</span></span></button>;
}

export default function Switches() {
  return <div className="switches" id="switches">{STRENGTHS.map((s, i) => <Switch key={s.name} {...s} start={i % 2 === 0} />)}</div>;
}
