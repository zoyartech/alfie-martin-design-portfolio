import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Header, Reveal, useNycTime } from "./HomeEditorial";
import "./works-index.css";
import "./press-index.css";

/* Case studies index: one thumbnail per study, each linking to its own page. */

const STUDIES = [
  {
    to: createPageUrl("Polaroid"),
    image: "/images/polaroid/keith-haring-camera.jpg",
    client: "polaroid",
    title: "polaroid reimagined",
    tag: "brand & growth",
  },
];

export default function CaseStudiesIndex() {
  const time = useNycTime();

  useEffect(() => {
    const prev = document.title;
    document.title = "Case Studies | Alfie Martin";
    return () => { document.title = prev; };
  }, []);

  return (
    <div className="ae-home aw-page" id="top">
      <Header />
      <main className="aw-main">
        <h1 className="aw-title">case studies</h1>
        <ul className="ap-list">
          {STUDIES.map((s, i) => (
            <li key={s.to} className="ap-entry">
              <Reveal delay={i * 80}>
                <Link to={s.to} className="ap-card">
                  <span className="ap-thumb ac-thumb">
                    <img src={s.image} alt={`${s.client} case study`} loading="lazy" />
                  </span>
                  <span className="ap-line">
                    <span className="ap-outlet">{s.client}</span>
                    <span className="ap-title">{s.title}</span>
                    <span className="ap-year">{s.tag}</span>
                    <span className="ap-arrow" aria-hidden="true">&rarr;</span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </main>
      <footer className="aw-footer">
        <span>&copy; {new Date().getFullYear()} alfie martin</span>
        <span>new york {time}</span>
      </footer>
    </div>
  );
}
