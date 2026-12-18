import React, { useEffect, useId, useState } from "react";
import { Header, Media, Reveal, useNycTime } from "./HomeEditorial";
import "./works-index.css";

/*
  Works index for alfiealfie.com: four plates on a gallery-white page.
  Titles and notes are placeholders. Swap a <Media /> for an <img> or
  <video> with the same aspect ratio once the real pieces arrive.
*/

const WORKS = [
  {
    title: "float study",
    year: "2026",
    medium: "study",
    ratio: 4 / 3,
    notes: [
      ["medium", "photograph, digital"],
      ["made with", "camera, light table"],
      ["provenance", "collection of the artist"],
      ["note", "placeholder text until the real notes are written"],
    ],
  },
  { title: "kiln", year: "2025", medium: "system", ratio: 4 / 5 },
  { title: "after hours", year: "2024", medium: "commission", ratio: 1 },
  { title: "still life no. 4", year: "2023", medium: "study", ratio: 16 / 10 },
];

function Colophon({ work }) {
  const [open, setOpen] = useState(false);
  const drawerId = useId();
  const hasNotes = Boolean(work.notes);

  return (
    <div className="aw-colophon">
      <p className="aw-colophon__line">
        <span className="aw-colophon__title">{work.title}</span>
        <span className="aw-colophon__year">{work.year}</span>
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
            <li key={work.title} className={`aw-entry aw-entry--${i + 1}`}>
              <Reveal>
                <Media ratio={work.ratio} label={`${work.title}, ${work.year}, placeholder`} className="aw-plate" />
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
