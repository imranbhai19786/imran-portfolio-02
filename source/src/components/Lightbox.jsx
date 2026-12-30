import { useEffect, useRef } from "react";
import { A } from "../data/data.js";
import { closeLightbox, openItem } from "../lib/lightbox.js";

const BLANK = { title: "", role: "", desc: "", tools: "" };

/** Popup with the full picture of a project. */
export default function Lightbox() {
  const open = openItem.use(), close = useRef(null), last = useRef(BLANK);
  if (open) last.current = open;
  const item = open || last.current;

  useEffect(() => {
    if (!open) return;
    close.current.focus();
    const onKey = (e) => { if (e.key === "Escape") { e.stopImmediatePropagation(); closeLightbox(); } };
    addEventListener("keydown", onKey, true);
    return () => removeEventListener("keydown", onKey, true);
  }, [open]);

  return (
    <div className="lightbox" id="lightbox" hidden={!open}>
      <div className="lightbox__bg" onClick={closeLightbox} />
      <div className="lightbox__dialog">
        <button className="lightbox__x" ref={close} onClick={closeLightbox} aria-label="Close">×</button>
        <div className="lightbox__media">
          {item.img ? <img key={item.img} src={/^https?:/.test(item.img) ? item.img : A + item.img} alt={item.title} /> : <img alt="" />}
        </div>
        <div className="lightbox__info">
          <p className="mono">{item.role}</p>
          <h3>{item.title}</h3>
          <p>{item.desc}</p>
          <p className="lightbox__tools"><span>Tools &amp; craft</span><strong>{item.tools}</strong></p>
          <a className="btn btn--solid btn--full" href={item.live} target="_blank" rel="noopener" hidden={!item.live}>View project ↗</a>
        </div>
      </div>
    </div>
  );
}
