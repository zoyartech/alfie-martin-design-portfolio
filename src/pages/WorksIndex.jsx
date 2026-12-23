import React, { useEffect, useId, useState } from "react";
import { Header, Reveal, useNycTime } from "./HomeEditorial";
import "./works-index.css";

/*
  Works index for alfiealfie.com: plates on a gallery-white page, each in its
  own proportions, with a one-line colophon. Add a piece by adding an object
  to WORKS with its image, ratio and grid place.
*/

// Each plate keeps its image's own proportions (ratio = width / height).
// col and span place it on the 12-column grid; drop pushes it down to stagger.
// Titles and medium tags are working names until Alfie gives the real ones.
const WORKS = [
  {
    title: "yellow jacket",
    medium: "product",
    image: "/images/works/yellow-jacket.jpg",
    ratio: 620 / 1024,
    col: 1, span: 4,
    notes: [
      ["medium", "product image"],
      ["note", "placeholder text until the real notes are written"],
    ],
  },
  { title: "valentino", medium: "illustration", image: "/images/works/valentino.jpg", ratio: 1024 / 783, col: 6, span: 7, drop: "md" },
  { title: "ego", medium: "brand", image: "/images/works/ego-collage.jpg", ratio: 1024 / 768, col: 1, span: 7 },
  { title: "no. 96", medium: "poster", image: "/images/works/no96-poster.jpg", ratio: 1024 / 1022, col: 9, span: 4, drop: "lg" },
  { title: "imposter", medium: "illustration", image: "/images/works/imposter.jpg", ratio: 999 / 1024, col: 2, span: 5 },
  { title: "still life with shapes", medium: "3d", image: "/images/works/shapes.jpg", ratio: 736 / 552, col: 8, span: 5, drop: "md" },
  { title: "ego, campaign", medium: "brand", image: "/images/works/ego-vertical.jpg", ratio: 576 / 1024, col: 4, span: 4 },
];

function Colophon({ work }) {
  const [open, setOpen] = useState(false);
  const drawerId = useId();
  const hasNotes = Boolean(work.notes);

  return (
    <div className="aw-colophon">
      <p className="aw-colophon__line">
        <span className="aw-colophon__title">{work.title}</span>
        {work.year && <span className="aw-colophon__year">{work.year}</span>}
        <span className="aw-colophon__medium">{work.medium}</span>
        {hasNotes && (
          <button
            type="button"
            className="aw-inspect"
            aria-expanded={open}
            aria-controls={drawerId}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? "close" : "inspect"}
            <span className="aw-inspect__mark" aria-hidden="true">{open ? "\u2212" : "+"}</span>
          </button>
        )}
      </p>
      {hasNotes && (
        <div id={drawerId} className={`aw-drawer ${open ? "is-open" : ""}`} aria-hidden={!open}>
          <div className="aw-drawer__inner">
            <dl className="aw-notes">
              {work.notes.map(([k, v]) => (
                <div key={k} className="aw-notes__row">
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      )}
    </div>
  );
}

export default function WorksIndex() {
  const time = useNycTime();

  useEffect(() => {
    const prev = document.title;
    document.title = "Works | Alfie Martin";
    return () => { document.title = prev; };
  }, []);

  return (
    <div className="ae-home aw-page" id="top">
      <Header />
      <main className="aw-main">
        <h1 className="aw-title">works</h1>
        <ol className="aw-list">
          {WORKS.map((work, i) => (
            <li
              key={work.title}
              className={`aw-entry ${work.drop ? `aw-entry--drop-${work.drop}` : ""}`}
              style={{ "--col": work.col, "--span": work.span }}
            >
              <Reveal>
                <img
                  className="aw-plate"
                  src={work.image}
                  alt={`${work.title}, ${work.medium}`}
                  style={{ aspectRatio: String(work.ratio) }}
                  loading={i < 2 ? "eager" : "lazy"}
                  decoding="async"
                />
              </Reveal>
              <Colophon work={work} />
            </li>
          ))}
        </ol>
      </main>
      <footer className="aw-footer">
        <span>&copy; {new Date().getFullYear()} alfie martin</span>
        <span>new york {time}</span>
      </footer>
    </div>
  );
}
