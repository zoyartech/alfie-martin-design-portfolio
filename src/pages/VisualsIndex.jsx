import React, { useCallback, useEffect, useRef, useState } from "react";
import { Header, Media, Reveal, useNycTime } from "./HomeEditorial";
import "./works-index.css";
import "./visuals-index.css";

/*
  Visuals page for alfiealfie.com: the art direction work, rebuilt from the old
  Art Direction page. A grid of plates; clicking one opens it large, with
  arrows and keys to step through the set.

  Images are in the order Alfie sent them. An empty src shows a placeholder.
*/

const V = "/images/visuals/";
const HERO_VIDEO = V + "strut-dance.mp4";
const HERO_POSTER = V + "strut-dance-poster.jpg";

const VISUALS = [
  { src: V + "wexley-relax-chaise.jpg", ratio: 768 / 1024, alt: 'Wexley House "relax" poster, woman on a chaise' },
  { src: V + "yellow-jacket-photo.jpg", ratio: 620 / 1024, alt: "yellow quilted jacket, product photo" },
  { src: V + "october-media-logo.jpg", ratio: 500 / 500, alt: "October Media logo" },
  { src: V + "bad-nymph-banner.jpg", ratio: 1024 / 576, alt: "Bad Nymph campaign banner" },
  { src: V + "mansplaining-comic.jpg", ratio: 823 / 1024, alt: "comic panel illustration" },
  { src: V + "october-media-stickers.jpg", ratio: 500 / 500, alt: "October Media sticker set" },
  { src: V + "after-hours-skincare.jpg", ratio: 1024 / 768, alt: "After Hours skincare flat lay" },
  { src: V + "wexley-call-wex.jpg", ratio: 1024 / 768, alt: 'Wexley House "call wex" campaign' },
  { src: V + "wexley-relax-lips.jpg", ratio: 768 / 1024, alt: 'Wexley House "relax, call Wexley" poster' },
  { src: V + "shoes-line-drawing.jpg", ratio: 1024 / 993, alt: "line drawing of bow loafers" },
  { src: V + "after-hours-bottles.jpg", ratio: 1024 / 768, alt: "After Hours bottles" },
  { src: V + "after-hours-anthurium.jpg", ratio: 1024 / 764, alt: "After Hours collage with anthurium" },
  { src: V + "yellow-jacket-sketch.jpg", ratio: 620 / 1024, alt: "yellow jacket design sketch" },
  { src: V + "mercedes-istanbul.jpg", ratio: 533 / 1024, alt: "Mercedes-Benz Istanbul illustrated campaign" },
  { src: V + "ego-mobile-ad.jpg", ratio: 576 / 1024, alt: "ego mobile ad" },
  { src: V + "wexley-scribble.jpg", ratio: 768 / 1024, alt: "Wexley House scribble poster" },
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
      <div className="av-hero">
        <video
          className="av-hero__video"
          src={HERO_VIDEO}
          poster={HERO_POSTER}
          autoPlay
          muted
          loop
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          controlsList="nofullscreen nodownload noplaybackrate noremoteplayback"
          preload="auto"
          tabIndex={-1}
          aria-hidden="true"
          onContextMenu={(e) => e.preventDefault()}
        />
      </div>
      <main className="aw-main av-main">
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
