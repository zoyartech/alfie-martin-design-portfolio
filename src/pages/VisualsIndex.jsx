import React, { useCallback, useEffect, useRef, useState } from "react";
import { Header, Media, Reveal, useNycTime } from "./HomeEditorial";
import "./works-index.css";
import "./visuals-index.css";

/*
  Visuals page for alfiealfie.com: the art direction work, rebuilt from the old
  Art Direction page. A grid of plates; clicking one opens it large, with
  arrows and keys to step through the set.

  src is empty until Alfie's images arrive: an empty src shows a placeholder.
*/

const VISUALS = [
  { src: "", ratio: 4 / 5, alt: "art direction 1" },
  { src: "", ratio: 3 / 2, alt: "art direction 2" },
  { src: "", ratio: 1, alt: "art direction 3" },
  { src: "", ratio: 4 / 5, alt: "art direction 4" },
  { src: "", ratio: 3 / 2, alt: "art direction 5" },
  { src: "", ratio: 4 / 5, alt: "art direction 6" },
];

function Plate({ item }) {
  if (!item.src) return <Media ratio={item.ratio} label={item.alt} />;
  return (
    <img
      className="av-img"
      src={item.src}
      alt={item.alt}
      loading="lazy"
      style={{ aspectRatio: String(item.ratio) }}
    />
  );
}

function Viewer({ index, onClose, onStep }) {
  const item = VISUALS[index];
  const closeRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onStep(1);
      else if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onStep]);

  return (
    <div className="av-viewer" role="dialog" aria-modal="true" aria-label={item.alt} onClick={onClose}>
      <div className="av-viewer__frame" onClick={(e) => e.stopPropagation()}>
        <div className="av-viewer__media" style={{ aspectRatio: String(item.ratio) }}>
          <Plate item={item} />
        </div>
        <div className="av-viewer__bar">
          <span className="av-viewer__count">
            {String(index + 1).padStart(2, "0")} / {String(VISUALS.length).padStart(2, "0")}
          </span>
          <span className="av-viewer__nav">
            <button type="button" onClick={() => onStep(-1)} aria-label="previous image">&larr;</button>
            <button type="button" onClick={() => onStep(1)} aria-label="next image">&rarr;</button>
            <button type="button" ref={closeRef} onClick={onClose} aria-label="close">close</button>
          </span>
        </div>
      </div>
    </div>
  );
}

export default function VisualsIndex() {
  const time = useNycTime();
  const [open, setOpen] = useState(null);

  useEffect(() => {
    const prev = document.title;
    document.title = "Visuals | Alfie Martin";
    return () => { document.title = prev; };
  }, []);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d) => setOpen((i) => (i === null ? i : (i + d + VISUALS.length) % VISUALS.length)),
    []
  );

  return (
    <div className="ae-home aw-page" id="top">
      <Header />
      <main className="aw-main">
        <h1 className="aw-title">visuals</h1>
        <ul className="av-grid">
          {VISUALS.map((item, i) => (
            <li key={i} className="av-entry">
              <Reveal delay={(i % 3) * 80}>
                <button type="button" className="av-plate" onClick={() => setOpen(i)} aria-label={`enlarge ${item.alt}`}>
                  <Plate item={item} />
                </button>
              </Reveal>
            </li>
          ))}
        </ul>
      </main>
      <footer className="aw-footer">
        <span>&copy; {new Date().getFullYear()} alfie martin</span>
        <span>new york {time}</span>
      </footer>
      {open !== null && <Viewer index={open} onClose={close} onStep={step} />}
    </div>
  );
}
