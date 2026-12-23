import React, { useEffect } from "react";
import { Header, Reveal, useNycTime } from "./HomeEditorial";
import "./works-index.css";
import "./press-index.css";

/*
  Press page for alfiealfie.com. Same gallery-white page as Works.
  Each entry is a thumbnail of the coverage and one line under it:
  outlet, headline, year. The whole card links to the article.
  To add coverage, add an object to PRESS (newest first).
*/

const PRESS = [
  {
    outlet: "vice",
    title: "Meet the DIY ravers giving free masks to every New Yorker",
    year: "2020",
    href: "https://www.vice.com/en/article/meet-the-diy-ravers-giving-free-masks-to-every-new-yorker/",
    image: "/images/press/vice-2020-diy-ravers-masks.jpg",
  },
];

export default function PressIndex() {
  const time = useNycTime();

  useEffect(() => {
    const prev = document.title;
    document.title = "Press | Alfie Martin";
    return () => { document.title = prev; };
  }, []);

  return (
    <div className="ae-home aw-page" id="top">
      <Header />
      <main className="aw-main">
        <h1 className="aw-title">press</h1>
        <ul className="ap-list">
          {PRESS.map((item, i) => (
            <li key={item.href} className="ap-entry">
              <Reveal delay={i * 80}>
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="ap-card">
                  <span className="ap-thumb">
                    <img src={item.image} alt={`${item.outlet} article: ${item.title}`} loading="lazy" />
                  </span>
                  <span className="ap-line">
                    <span className="ap-outlet">{item.outlet}</span>
                    <span className="ap-title">{item.title}</span>
                    <span className="ap-year">{item.year}</span>
                    <span className="ap-arrow" aria-hidden="true">&#8599;</span>
                  </span>
                </a>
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
