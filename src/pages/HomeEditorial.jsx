import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import "./home-editorial.css";

/*
  Editorial homepage for alfiealfie.com.
  All copy is placeholder in Alfie's voice. Every image and video slot is a
  skeleton block until her own media arrives: swap a <Media /> for an <img>
  or <video> with the same aspect ratio and nothing else needs to change.
*/

const BLOG_URL = "https://medium.com/@alfieaiproductdesign";
const EMAIL = "alfie@imalfie.com";
// Same photo the live homepage hero uses.
const HERO_IMAGE = "/images/hero-float.jpg";

const NAV = [
  { label: "work", to: createPageUrl("CaseStudies") },
  { label: "works", to: createPageUrl("Works") },
  { label: "about", to: createPageUrl("About") },
  { label: "writing", href: BLOG_URL },
  { label: "press", to: createPageUrl("Press") },
  { label: "contact", to: createPageUrl("Contact") },
];

// Hero image wall: two drifting rows. ratio = width / height.
const WALL_TOP = [
  { ratio: 4 / 5, kind: "image" },
  { ratio: 3 / 2, kind: "video" },
  { ratio: 1, kind: "image" },
  { ratio: 2 / 3, kind: "image" },
  { ratio: 16 / 9, kind: "video" },
  { ratio: 4 / 5, kind: "image" },
  { ratio: 1, kind: "image" },
];
const WALL_BOTTOM = [
  { ratio: 1, kind: "image" },
  { ratio: 16 / 9, kind: "video" },
  { ratio: 3 / 4, kind: "image" },
  { ratio: 3 / 2, kind: "image" },
  { ratio: 4 / 5, kind: "image" },
  { ratio: 1, kind: "video" },
  { ratio: 2 / 3, kind: "image" },
];

const WORK = [
  { title: "arbol", note: "ai parametric insurance", field: "product, ai", to: createPageUrl("ArbolCaseStudy"), tone: "#d9d2c3" },
  { title: "the deal desk assistant", note: "enterprise crm chatbot", field: "ai ux lead", to: createPageUrl("AIDrivenEnterpriseCRM"), tone: "#cfd2c8" },
  { title: "grammarly for ios", note: "native app", field: "product design", to: createPageUrl("GrammarlyProject"), tone: "#d6cfd1" },
  { title: "campaign work", note: "fashion and editorial", field: "art direction", to: createPageUrl("ArtDirection"), tone: "#dcd6c9" },
  { title: "brand concepts", note: "identities from scratch", field: "brand identity", to: createPageUrl("BrandConcepts"), tone: "#d2d0c8" },
];

const DISCIPLINES = [
  { n: "01", title: "product & ai", body: "Interfaces for tools people rely on, designed for the failure path first.", list: ["ai products", "enterprise tools", "native apps"] },
  { n: "02", title: "brand identity", body: "Names, marks and systems built from nothing and made to hold up.", list: ["identity", "type & color", "guidelines"] },
  { n: "03", title: "art direction", body: "Campaign and editorial images, from the idea to the last retouch.", list: ["campaigns", "editorial", "casting & set"] },
  { n: "04", title: "image making", body: "Illustration and drawing, the part of the practice that is only mine.", list: ["illustration", "painting", "print"] },
];

const VISUALS = [
  { ratio: 4 / 5 }, { ratio: 1 }, { ratio: 2 / 3 },
  { ratio: 3 / 2 }, { ratio: 4 / 5 }, { ratio: 1 },
];

const NOTES = [
  { year: "2026", title: "designers keep getting data visualization wrong", tag: "essay" },
  { year: "2026", title: "a designer's guide to wealth management", tag: "guide" },
  { year: "2026", title: "a designer's guide to venture capital", tag: "guide" },
];

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- small hooks ---------- */

// Adds .is-in once the element scrolls into view.
function useReveal(options = { threshold: 0.2 }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, options);
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, inView];
}

export function useNycTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/New_York",
      hour: "numeric",
      minute: "2-digit",
    });
    const tick = () => setTime(fmt.format(new Date()).toLowerCase());
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);
  return time;
}

/* ---------- pieces ---------- */

export function Media({ ratio = 1, kind = "image", label, tone, className = "" }) {
  return (
    <div
      className={`ae-media ${className}`}
      style={{ aspectRatio: String(ratio), background: tone }}
      role="img"
      aria-label={label || `${kind} placeholder`}
    >
      <span className="ae-media__tag">{kind === "video" ? "video" : "image"}</span>
    </div>
  );
}

export function Reveal({ as: Tag = "div", className = "", delay = 0, children, ...rest }) {
  const [ref, inView] = useReveal();
  return (
    <Tag
      ref={ref}
      className={`ae-reveal ${inView ? "is-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function Header() {
  const time = useNycTime();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(true);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const heroH = document.querySelector(".ae-hero")?.offsetHeight || 0;
      setOverHero(y < heroH - 64);
      setHidden(y > 160 && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const navItem = (item, cls) =>
    item.href ? (
      <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className={cls} onClick={() => setOpen(false)}>
        {item.label}
      </a>
    ) : (
      <Link key={item.label} to={item.to} className={cls} onClick={() => setOpen(false)}>
        {item.label}
      </Link>
    );

  return (
    <>
      <header className={`ae-header ${overHero && !open ? "is-over-hero" : scrolled ? "is-scrolled" : ""} ${hidden && !open ? "is-hidden" : ""}`}>
        <Link to={createPageUrl("Home")} className="ae-wordmark">alfie martin</Link>
        <span className="ae-clock" aria-label="Local time in New York">new york {time}</span>
        <nav className="ae-nav" aria-label="Main">
          {NAV.map((item) => navItem(item, "ae-nav__link"))}
        </nav>
        <button
          type="button"
          className="ae-menu-btn"
          aria-expanded={open}
          aria-controls="ae-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "close" : "menu"}
        </button>
      </header>
      <div id="ae-menu" className={`ae-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          {NAV.map((item, i) => (
            <div key={item.label} className="ae-menu__row" style={{ transitionDelay: open ? `${80 + i * 50}ms` : "0ms" }}>
              {navItem(item, "ae-menu__link")}
            </div>
          ))}
        </nav>
        <span className="ae-menu__foot">new york {time}</span>
      </div>
    </>
  );
}

// Hero carried over from the current alfiealfie.com homepage: a blurred photo,
// a square lens that follows the cursor and shows it sharp, and the name set
// large at the bottom. Hovering the name turns the lens into a smaller circle.
// Half the lens width in px: the square inside the hero, the circle over the name.
const LENS_SQUARE = 117;
const LENS_ROUND = 65;

function Hero() {
  const heroRef = useRef(null);
  const sharpRef = useRef(null);
  const ringRef = useRef(null);
  const target = useRef({ x: -1000, y: -1000, inside: false, onName: false });
  const kickRef = useRef(() => {});
  const [inside, setInside] = useState(false);
  const [onName, setOnName] = useState(false);

  useEffect(() => {
    const hero = heroRef.current;
    const sharp = sharpRef.current;
    const ring = ringRef.current;
    if (!hero || !sharp || !ring) return;
    const reduce = prefersReducedMotion();
    // The lens and its outline ease separately, so the outline trails a touch.
    let x = -1000, y = -1000, rx = -1000, ry = -1000, size = 0, rsize = 0, raf = 0;

    const draw = () => {
      sharp.style.clipPath = `polygon(${x - size}px ${y - size}px, ${x + size}px ${y - size}px, ${x + size}px ${y + size}px, ${x - size}px ${y + size}px)`;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      ring.style.width = ring.style.height = `${rsize * 2}px`;
    };
    const loop = () => {
      const t = target.current;
      const goal = t.inside ? (t.onName ? LENS_ROUND : LENS_SQUARE) : 0;
      const k = reduce ? 1 : 0.22;
      const kr = reduce ? 1 : 0.15;
      x += (t.x - x) * k;
      y += (t.y - y) * k;
      rx += (t.x - rx) * kr;
      ry += (t.y - ry) * kr;
      size += (goal - size) * (reduce ? 1 : 0.16);
      rsize += (goal - rsize) * (reduce ? 1 : 0.13);
      draw();
      const near = (a, b) => Math.abs(a - b) < 0.3;
      const settled = near(t.x, x) && near(t.y, y) && near(t.x, rx) && near(t.y, ry) && near(goal, size) && near(goal, rsize);
      raf = settled ? 0 : requestAnimationFrame(loop);
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
    kickRef.current = kick;
    // The lens lives only in the hero. The pointer is tracked on the window and
    // checked against the hero on every move and scroll, so the lens hides the
    // moment the pointer is over the header, past the hero, or off the page,
    // even when the page scrolls under a still mouse.
    let cx = -1, cy = -1, hasPointer = false;
    const update = () => {
      const r = hero.getBoundingClientRect();
      const t = target.current;
      t.x = cx - r.left;
      t.y = cy - r.top;
      let now = hasPointer && cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom;
      if (now) {
        const el = document.elementFromPoint(cx, cy);
        now = Boolean(el && hero.contains(el));
      }
      if (now && !t.inside && size < 1) { x = rx = t.x; y = ry = t.y; }
      if (now !== t.inside) {
        t.inside = now;
        setInside(now);
        if (!now && t.onName) { t.onName = false; setOnName(false); }
      }
      kick();
    };
    const onMove = (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      cx = e.clientX;
      cy = e.clientY;
      hasPointer = true;
      update();
    };
    const onScroll = () => { if (hasPointer) update(); };
    const onOut = (e) => { if (!e.relatedTarget) { hasPointer = false; update(); } };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("mouseout", onOut);
    draw();
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("mouseout", onOut);
      cancelAnimationFrame(raf);
    };
  }, []);

  const nameHover = (v) => () => {
    target.current.onName = v;
    setOnName(v);
    kickRef.current();
  };

  const photo = HERO_IMAGE ? { backgroundImage: `url("${HERO_IMAGE}")` } : undefined;
  const photoClass = `ae-hero__photo ${HERO_IMAGE ? "" : "is-placeholder"}`;

  return (
    <section
      className="ae-hero"
      ref={heroRef}
      aria-labelledby="ae-hero-title"
    >
      <div className={`${photoClass} ae-hero__photo--blur`} style={photo} aria-hidden="true" />
      {/* The clip sits on a wrapper with no transform, so the sharp square
          lines up exactly with the outline wherever the cursor is. */}
      <div className="ae-hero__lens" ref={sharpRef} aria-hidden="true">
        <div className={photoClass} style={photo} />
      </div>
      <div
        ref={ringRef}
        className={`ae-hero__ring ${inside ? "is-on" : ""} ${onName ? "is-round" : ""}`}
        aria-hidden="true"
      >
        <span className="ae-hero__cross" />
      </div>
      <div className="ae-hero__name-wrap">
        <h1
          id="ae-hero-title"
          className="ae-hero__name"
          onMouseEnter={nameHover(true)}
          onMouseLeave={nameHover(false)}
        >
          Alfie Martin
        </h1>
      </div>
    </section>
  );
}

// The drifting wall now sits just under the hero as its own band.
function Wall() {
  const wallRef = useRef(null);

  // Rows drift on their own (CSS) and also slide a little with scroll.
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const rows = wallRef.current?.querySelectorAll("[data-drift]");
    if (!rows?.length) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      rows.forEach((row) => {
        const dir = Number(row.dataset.drift);
        row.style.transform = `translate3d(${dir * y * 0.18}px,0,0)`;
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  const row = (items, dir, speed) => (
    <div className="ae-wall__row" data-drift={dir}>
      <div className={`ae-wall__track ${dir < 0 ? "is-reverse" : ""}`} style={{ animationDuration: `${speed}s` }}>
        {[...items, ...items].map((m, i) => (
          <Media key={i} ratio={m.ratio} kind={m.kind} className="ae-wall__tile" label={`${m.kind} ${(i % items.length) + 1} placeholder`} />
        ))}
      </div>
    </div>
  );

  return (
    <div className="ae-wall" ref={wallRef} aria-hidden="true">
      {row(WALL_TOP, -1, 70)}
      {row(WALL_BOTTOM, 1, 85)}
    </div>
  );
}

// Words go from faint to full ink as the paragraph moves through the viewport.
function ScrollText({ text }) {
  const ref = useRef(null);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll("span"));
    if (prefersReducedMotion()) {
      spans.forEach((s) => (s.style.opacity = 1));
      return;
    }
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the top reaches 85% of the viewport, 1 when the bottom reaches 45%.
      const start = vh * 0.85;
      const end = vh * 0.45;
      const total = start - end + r.height;
      const p = Math.min(1, Math.max(0, (start - r.top) / total));
      const lit = p * spans.length;
      spans.forEach((s, i) => {
        const t = Math.min(1, Math.max(0, lit - i));
        s.style.opacity = String(0.16 + 0.84 * t);
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [text]);

  return (
    <p ref={ref} className="ae-about__text">
      {words.map((w, i) => (
        <span key={i}>{w}{i < words.length - 1 ? " " : ""}</span>
      ))}
    </p>
  );
}

function SectionHead({ index, label, link }) {
  return (
    <Reveal className="ae-section-head">
      <span className="ae-mono">{index} / {label}</span>
      {link}
    </Reveal>
  );
}

function About() {
  return (
    <section id="ae-about" className="ae-section ae-about">
      <SectionHead index="01" label="about" />
      <div className="ae-about__grid">
        <div className="ae-about__portrait">
          <Media ratio={4 / 5} label="Portrait placeholder" />
        </div>
        <div>
          <ScrollText text="i came up through campaign art direction, then moved into product, brand and ai. i design for the failure path first, then make it beautiful. most of my work lives where the image and the system meet." />
          <Reveal className="ae-fields" delay={100}>
            {["product design", "ai", "brand identity", "art direction", "illustration"].map((f, i) => (
              <span key={f}>{f}{i < 4 ? <i aria-hidden="true">/</i> : null}</span>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Work() {
  const listRef = useRef(null);
  const previewRef = useRef(null);
  const [active, setActive] = useState(-1);

  // Floating preview that follows the cursor with a little lag and tilt.
  useEffect(() => {
    const list = listRef.current;
    const preview = previewRef.current;
    if (!list || !preview) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const reduce = prefersReducedMotion();
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const loop = () => {
      const k = reduce ? 1 : 0.14;
      const dx = tx - x;
      x += dx * k;
      y += (ty - y) * k;
      const tilt = reduce ? 0 : Math.max(-8, Math.min(8, dx * 0.04));
      preview.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%) rotate(${tilt}deg)`;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e) => { tx = e.clientX; ty = e.clientY; };
    const onEnter = (e) => { tx = x = e.clientX; ty = y = e.clientY; if (!raf) raf = requestAnimationFrame(loop); };
    const onLeave = () => { cancelAnimationFrame(raf); raf = 0; setActive(-1); };
    list.addEventListener("mousemove", onMove);
    list.addEventListener("mouseenter", onEnter);
    list.addEventListener("mouseleave", onLeave);
    return () => {
      list.removeEventListener("mousemove", onMove);
      list.removeEventListener("mouseenter", onEnter);
      list.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="ae-section ae-work">
      <SectionHead
        index="02"
        label="selected work"
        link={<Link to={createPageUrl("CaseStudies")} className="ae-textlink">all case studies &rarr;</Link>}
      />
      <ol className="ae-work__list" ref={listRef}>
        {WORK.map((w, i) => (
          <Reveal as="li" key={w.title} delay={i * 60} className="ae-work__item">
            <Link
              to={w.to}
              className="ae-work__row"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(-1)}
            >
              <span className="ae-mono ae-work__n">{String(i + 1).padStart(2, "0")}</span>
              <span className="ae-work__title">{w.title}</span>
              <span className="ae-work__note">{w.note}</span>
              <span className="ae-mono ae-work__field">{w.field}</span>
              <span className="ae-work__arrow" aria-hidden="true">&rarr;</span>
            </Link>
            <Media ratio={3 / 2} tone={w.tone} className="ae-work__inline" label={`${w.title} cover placeholder`} />
          </Reveal>
        ))}
      </ol>
      <div className={`ae-work__preview ${active >= 0 ? "is-on" : ""}`} ref={previewRef} aria-hidden="true">
        {WORK.map((w, i) => (
          <div key={w.title} className={`ae-work__frame ${i === active ? "is-active" : ""}`}>
            <Media ratio={4 / 5} tone={w.tone} label={`${w.title} preview placeholder`} />
          </div>
        ))}
      </div>
    </section>
  );
}

function Disciplines() {
  return (
    <section className="ae-section ae-disc">
      <SectionHead index="03" label="what i do" />
      <Reveal as="h2" className="ae-disc__lead">
        four practices, <em>one eye.</em>
      </Reveal>
      <div className="ae-disc__grid">
        {DISCIPLINES.map((d, i) => (
          <Reveal key={d.n} className="ae-disc__col" delay={i * 90}>
            <span className="ae-disc__rule" aria-hidden="true" />
            <span className="ae-mono">{d.n}</span>
            <h3 className="ae-disc__title">{d.title}</h3>
            <p className="ae-disc__body">{d.body}</p>
            <ul className="ae-disc__list">
              {d.list.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Visuals() {
  return (
    <section className="ae-section ae-visuals">
      <SectionHead
        index="04"
        label="visuals"
        link={<Link to={createPageUrl("MultiMedia")} className="ae-textlink">see all visuals &rarr;</Link>}
      />
      <div className="ae-visuals__grid">
        {VISUALS.map((v, i) => (
          <Reveal key={i} className="ae-visuals__item ae-wipe" delay={(i % 3) * 90}>
            <Media ratio={v.ratio} label={`Visual ${i + 1} placeholder`} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Notes() {
  return (
    <section className="ae-section ae-notes">
      <SectionHead
        index="05"
        label="writing"
        link={<a href={BLOG_URL} target="_blank" rel="noopener noreferrer" className="ae-textlink">all writing &#8599;</a>}
      />
      <ul className="ae-notes__list">
        {NOTES.map((n, i) => (
          <Reveal as="li" key={n.title} delay={i * 70}>
            <a href={BLOG_URL} target="_blank" rel="noopener noreferrer" className="ae-notes__row">
              <span className="ae-mono">{n.year}</span>
              <span className="ae-notes__title">{n.title}</span>
              <span className="ae-mono ae-notes__tag">{n.tag}</span>
              <span className="ae-notes__arrow" aria-hidden="true">&#8599;</span>
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  const time = useNycTime();
  return (
    <section className="ae-contact" aria-labelledby="ae-contact-title">
      <SectionHead index="06" label="contact" />
      <Reveal as="h2" id="ae-contact-title" className="ae-contact__title">
        got something <em>worth making?</em>
      </Reveal>
      <Reveal delay={120}>
        <a href={`mailto:${EMAIL}`} className="ae-contact__email">
          <span className="ae-marker ae-marker--hover">{EMAIL}</span>
        </a>
      </Reveal>
      <footer className="ae-footer">
        <span className="ae-mono">&copy; {new Date().getFullYear()} alfie martin</span>
        <span className="ae-mono ae-hide-sm">new york {time}</span>
        <div className="ae-footer__links">
          <a href="https://www.linkedin.com/in/alfieisbored/" target="_blank" rel="noopener noreferrer" className="ae-textlink">linkedin</a>
          <a href="https://www.instagram.com/wexleyhouse" target="_blank" rel="noopener noreferrer" className="ae-textlink">instagram</a>
          <a
            href="#top"
            className="ae-textlink"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" }); }}
          >
            back to top &uarr;
          </a>
        </div>
      </footer>
    </section>
  );
}

export default function HomeEditorial() {
  useEffect(() => {
    const prev = document.title;
    document.title = "Alfie Martin | Designer, artist, art director";
    return () => { document.title = prev; };
  }, []);

  return (
    <div className="ae-home" id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Alfie Martin",
            jobTitle: "Designer, artist and art director",
            url: "https://alfiealfie.com",
          }),
        }}
      />
      <Header />
      <main>
        <Hero />
        <Wall />
        <About />
        <Work />
        <Disciplines />
        <Visuals />
        <Notes />
        <Contact />
      </main>
    </div>
  );
}
