import React, { useEffect, useId, useRef, useState } from "react";
import { Header, Reveal, useNycTime, prefersReducedMotion } from "./HomeEditorial";
import "./works-index.css";

/*
  Works index for alfiealfie.com: plates on a gallery-white page, each in its
  own proportions, with a one-line colophon.

  An entry is a single piece or a project group. A group lays out its pieces
  in one of three ways:
    "lead"  the first piece runs full width, the rest sit in a row under it
    "row"   all pieces in one row at the same height
    "tiles" a grid of small squares, the first piece taking a 2 by 2 cell
  col and span place an entry on the 12-column grid; drop staggers it down.
  Titles and medium tags are working names until Alfie gives the real ones.
*/

const IMG = "/images/works/";
const ANIM = "/images/works/anim/";

const img = (file, w, h, alt) => ({ kind: "image", src: IMG + file, ratio: w / h, alt });
const vid = (base, w, h, alt, dir = IMG) => ({
  kind: "video",
  src: `${dir}${base}.mp4`,
  poster: `${dir}${base}${dir === ANIM ? "" : "-poster"}.jpg`,
  ratio: w / h,
  alt,
});
const anim = (base, title) => ({ ...vid(base, 128, 128, title, ANIM), title });

const WORKS = [
  {
    title: "ego",
    medium: "brand identity",
    layout: "lead",
    col: 1, span: 12,
    pieces: [
      img("ego-identity-board.jpg", 2400, 1346, "ego brand identity board"),
      img("ego-collage.jpg", 1024, 768, "ego campaign collage"),
      img("ego-vertical.jpg", 576, 1024, "ego vertical ad"),
    ],
    notes: [
      ["medium", "brand identity"],
      ["pieces", "identity board, campaign collage, vertical ad"],
    ],
  },
  {
    title: "yellow jacket",
    medium: "product",
    col: 1, span: 4,
    pieces: [img("yellow-jacket.jpg", 620, 1024, "yellow quilted jacket")],
  },
  {
    title: "saks holiday facade",
    medium: "commission",
    col: 6, span: 7, drop: "md",
    pieces: [img("saks-holiday-facade.jpg", 666, 444, "Saks Fifth Avenue holiday facade at night")],
  },
  {
    title: "after hours",
    medium: "brand identity",
    layout: "row",
    col: 1, span: 12,
    pieces: [
      img("afterhours-gown.jpg", 864, 1184, "after hours, corset gown"),
      img("afterhours-bag.jpg", 500, 500, "after hours, half-moon bag"),
      img("afterhours-bottle.jpg", 1080, 1350, "after hours bottle"),
      vid("afterhours-flowy", 720, 900, "after hours, film of a flowing white dress"),
    ],
  },
  {
    title: "illustrations",
    medium: "drawing",
    layout: "row",
    col: 1, span: 8,
    pieces: [
      img("valentino.jpg", 1024, 783, "Valentino illustration"),
      img("imposter.jpg", 999, 1024, "imposter illustration"),
    ],
  },
  {
    title: "no. 96",
    medium: "poster",
    col: 10, span: 3, drop: "lg",
    pieces: [img("no96-poster.jpg", 1024, 1022, "No. 96 Join The Club poster")],
  },
  {
    title: "still life with shapes",
    medium: "3d",
    col: 3, span: 6,
    pieces: [img("shapes.jpg", 736, 552, "still life of floating 3D shapes")],
  },
  {
    title: "animations",
    medium: "motion",
    layout: "tiles",
    col: 1, span: 12,
    pieces: [
      { ...vid("gradient-bars", 540, 676, "untitled, gradient bars", ANIM), title: "untitled" },
      anim("floating-prism", "floating prism"),
      anim("orbit", "orbit"),
      anim("soft-compression", "soft compression"),
      anim("counter-sway", "counter sway"),
      anim("triangle-echo", "triangle echo"),
      anim("counter-orbit", "counter orbit"),
      anim("layer-pulse", "layer pulse"),
      anim("fanned-squares", "fanned squares"),
    ],
  },
];

// Videos load nothing until they come near the screen, and play only while
// they are on it. With reduced motion they stay on their first frame.
function Video({ piece, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (el.preload !== "auto") el.preload = "auto";
          const p = el.play();
          if (p && p.catch) p.catch(() => {});
        } else {
          el.pause();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      className={`aw-media ${className}`}
      src={piece.src}
      poster={piece.poster}
      muted
      loop
      playsInline
      disablePictureInPicture
      disableRemotePlayback
      controlsList="nofullscreen nodownload noplaybackrate noremoteplayback"
      preload="none"
      tabIndex={-1}
      onContextMenu={(e) => e.preventDefault()}
      aria-label={piece.alt}
      style={{ aspectRatio: String(piece.ratio) }}
    />
  );
}

function Piece({ piece, eager, className = "" }) {
  if (piece.kind === "video") return <Video piece={piece} className={className} />;
  return (
    <img
      className={`aw-media ${className}`}
      src={piece.src}
      alt={piece.alt}
      style={{ aspectRatio: String(piece.ratio) }}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
    />
  );
}

// Pieces in one row at the same height: each grows by its width-to-height ratio.
function Row({ pieces, eager }) {
  return (
    <div className="aw-row">
      {pieces.map((p) => (
        <div key={p.src} className="aw-row__cell" style={{ flexGrow: p.ratio, flexBasis: 0 }}>
          <Piece piece={p} eager={eager} />
        </div>
      ))}
    </div>
  );
}

function Plates({ work, eager }) {
  const { pieces, layout } = work;
  if (pieces.length === 1) return <Piece piece={pieces[0]} eager={eager} />;
  if (layout === "lead") {
    return (
      <div className="aw-group aw-group--lead">
        <Piece piece={pieces[0]} eager={eager} />
        <Row pieces={pieces.slice(1)} />
      </div>
    );
  }
  if (layout === "tiles") {
    return (
      <div className="aw-group aw-group--tiles">
        {pieces.map((p, i) => (
          <figure key={p.src} className={`aw-tile ${i === 0 ? "aw-tile--lead" : ""}`}>
            <Video piece={p} />
            <figcaption className="aw-tile__name">{p.title}</figcaption>
          </figure>
        ))}
      </div>
    );
  }
  return <Row pieces={pieces} eager={eager} />;
}

function Colophon({ work }) {
  const [open, setOpen] = useState(false);
  const drawerId = useId();
  const hasNotes = Boolean(work.notes);
  const count = work.pieces.length > 1 ? `${work.pieces.length} pieces` : null;

  return (
    <div className="aw-colophon">
      <p className="aw-colophon__line">
        <span className="aw-colophon__title">{work.title}</span>
        {work.year && <span className="aw-colophon__year">{work.year}</span>}
        <span className="aw-colophon__medium">{work.medium}</span>
        {count && <span className="aw-colophon__medium">{count}</span>}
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
                <Plates work={work} eager={i < 1} />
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
