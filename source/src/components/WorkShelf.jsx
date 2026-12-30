import { useRef, useState } from "react";
import { openLightbox } from "../lib/lightbox.js";
import { ALL_WORK } from "../lib/work.js";
import Pic from "./Pic.jsx";

const CATS = ["All", "UI Design", "Web Design", "Branding", "Development", "Graphic Projects"];
const inCat = (cat) => ALL_WORK.filter((it) => cat === "All" || it.cat === cat);

/** Every project, with a category filter. */
export default function WorkShelf() {
  const [cat, setCat] = useState("All"), bar = useRef(null);
  const pick = (name) => {
    setCat(name);
    const y = bar.current.parentElement.getBoundingClientRect().top + scrollY - 20;
    if (scrollY > y) dispatchEvent(new CustomEvent("page:scroll", { detail: { y, now: true } }));
  };
  return (
    <>
      <div className="sift" id="sift" role="group" aria-label="Filter projects" ref={bar}>
        {CATS.map((name) => (
          <button type="button" key={name} aria-pressed={cat === name} onClick={() => pick(name)}>{name === "All" ? "All projects" : name}<sup>{inCat(name).length}</sup></button>
        ))}
      </div>
      <div className="shelf" id="shelf">
        {ALL_WORK.map((it) => (
          <button type="button" key={it.thumb} hidden={cat !== "All" && it.cat !== cat} onClick={() => openLightbox(it)}>
            <Pic item={it} loading="lazy" /><strong>{it.title}</strong><span>{it.cat}</span>
          </button>
        ))}
      </div>
    </>
  );
}
