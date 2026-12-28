import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Header, Reveal, useNycTime } from "./HomeEditorial";
import InstantCamera from "./InstantCamera";
import "./works-index.css";
import "./polaroid-case.css";

/*
  Polaroid case study, rebuilt in the site's editorial style from Alfie's
  earlier Polaroid page. The words are hers, unchanged.
*/

const P = "/images/polaroid/";
const YOUTUBE_ID = "JwJFN61YDaM";

const TAGS = ["brand identity", "growth strategy", "social campaign", "partnership design", "content strategy", "collaborations"];

const STATS = [
  { n: "2", label: "luxury collabs launched" },
  { n: "23", label: "instagram contests run" },
  { n: "01", label: "iconic brand rebuilt" },
  { n: "60+", label: "years of heritage leveraged" },
];

const CONTEXT = [
  { k: "role", v: "Brand & Growth Designer" },
  { k: "scope", v: "Identity · Campaign · Partnership" },
  { k: "channel", v: "Instagram · Retail · Collaborations" },
  { k: "era", v: "Post-Hiatus Return" },
];

const NARRATION = `"what does it take to capture a moment it takes light
to illuminate the moment?
what we see and what we feel it takes chemistry to turn that light into matter
and passion to continuously evolve our process a Polaroid photograph is a beautifully complex thing where each
light-sensitive negative is made up of 15 layers thinner than a hair and
designed to mimic the human eye the image comes to life as the dyes activate painting a photograph from
right before our eyes it is the magic that happens
at the intersection of art and science:"`;

const PRINCIPLES = [
  { label: "principle 01", title: "Tactile Over Digital", body: "I centered the identity on physicality the frame, the texture, the immediacy of a print in hand. Every design decision was anchored in what makes an instant photograph irreplaceable." },
  { label: "principle 02", title: "Innovators, Not Nostalgists", body: "I positioned the brand not as a relic but as a living creative tool. The identity spoke to makers and early adopters the community that built the brand's original cultural gravity." },
  { label: "principle 03", title: "Sentimental With Intent", body: "Sentimentality was a lever, not a crutch. I built it into the content design and strategy as a purposeful emotional mechanism not a default aesthetic.", dark: true },
];

const PHASES = [
  { label: "phase one", title: "Reestablish the Emotional Contract", body: "Content that reminded the audience what Polaroid had always been about not a camera, but a way of seeing. Archival imagery, artist voices, community memory." },
  { label: "phase two", title: "Connect Feeling to Product", body: "Introduced film and hardware through the lens of experience what it feels like, not what it does. Soft product integration through community-submitted content." },
  { label: "phase three", title: "Activate the Purchase Loop", body: "Instagram contests, limited edition collabs, and community challenges created urgency and desire with film purchase as the price of participation." },
];

const CONTEST = [
  { label: "contest design", title: "Film First, Caption Second", body: "Every contest I designed required participants to shoot on Polaroid film to enter. No filter aesthetics, no digital simulations entries had to be scans or photos of actual prints. Film purchase became the cost of participation." },
  { label: "community mechanic", title: "Themed, Not Seasonal", body: "Rather than tying campaigns to retail calendar moments, I developed thematic prompts memory, discovery, accident, light that activated the creative community and generated submissions that functioned as organic brand content." },
  { label: "follower loop", title: "From Passive Audience to Active Shooter", body: "Contest entries were featured and amplified by the brand, turning participants into ambassadors. The loop: follow → buy film → shoot → submit → get featured → encourage others to follow." },
];

const COLLAB_CARDS = [
  { label: "collaboration criteria", title: "Shared Heritage, Not Just Shared Audience", body: "Every partner I brought to the table had a genuine historical or philosophical relationship with what Polaroid represented. The partnerships were credible because they were earned." },
  { label: "strategic outcome", title: "Repositioned in the Cultural Conversation", body: "The collaborations moved Polaroid from the nostalgia shelf into the contemporary cultural marketplace where its strongest potential buyers already lived.", dark: true },
];

// The four research and results boards sit together, small and in one shape.
const BOARDS = [
  { src: "swot.jpg", alt: "Polaroid SWOT analysis" },
  { src: "engagement-metrics.jpg", alt: "Polaroid engagement metrics" },
  { src: "instagram-engagement.jpg", alt: "how we increased social media engagement on Instagram" },
  { src: "engagement-rates.jpg", alt: "Polaroid engagement rates and film guide" },
];

const DISCIPLINES = [
  "Brand Identity Design",
  "Growth Strategy & Campaign Architecture",
  "Content Strategy & Emotional Architecture",
  "Social Campaign Design (Instagram)",
  "Partnership Development & Collaboration Design",
  "Community Building & Ambassador Mechanics",
];

function Figure({ src, alt, className = "" }) {
  return (
    <Reveal as="figure" className={`pc-figure ${className}`}>
      <img src={P + src} alt={alt} loading="lazy" />
    </Reveal>
  );
}

function Cards({ items }) {
  return (
    <div className="pc-cards" style={{ "--n": items.length }}>
      {items.map((c) => (
        <div key={c.title} className={`pc-card ${c.dark ? "is-dark" : ""}`}>
          <span className="pc-label">{c.label}</span>
          <h4>{c.title}</h4>
          <p>{c.body}</p>
        </div>
      ))}
    </div>
  );
}

function Section({ label, title, children }) {
  return (
    <section className="pc-section">
      <Reveal className="pc-section__head">
        <span className="pc-label">{label}</span>
        {title && <h2 className="pc-h2">{title}</h2>}
      </Reveal>
      {children}
    </section>
  );
}

export default function PolaroidCase() {
  const time = useNycTime();

  useEffect(() => {
    const prev = document.title;
    document.title = "Polaroid | Alfie Martin";
    return () => { document.title = prev; };
  }, []);

  return (
    <div className="ae-home aw-page pc-page" id="top">
      <Header />
      {/* hero: the camera, large, on a full-width yellow band */}
      <div className="pc-camera-hero">
        <InstantCamera photo={P + "camera-print.jpg"} alt="an instant camera printing a photo" />
      </div>
      <main className="aw-main pc-main">
        <Link to={createPageUrl("CaseStudies")} className="pc-back">&larr; case studies</Link>

        {/* hero: words on the left, the camera on the right */}
        <div className="pc-hero">
        <div>
        <span className="pc-label">growth design · brand strategy · case study</span>
        <h1 className="aw-title pc-title">polaroid<br /><em>reimagined.</em></h1>
        <p className="pc-lede">
          Seth Godin once said "Marketing to everyone is marketing to no one". That was the overarching root cause of the
          problems Polaroid was having since they returned to the market:
        </p>
        <ul className="pc-tags">
          {TAGS.map((t) => <li key={t}>{t}</li>)}
        </ul>
        </div>
        </div>

        <Figure src="app-store-screens.jpg" alt="Polaroid app store screens" className="pc-figure--wide" />

        <div className="pc-narration">
          <span className="pc-label">video narration</span>
          <p>{NARRATION}</p>
        </div>

        <span className="pc-label">early storyboard concept drawing</span>
        <Figure src="storyboard.jpg" alt="early storyboard concept drawing, four panels" className="pc-figure--storyboard" />

        <span className="pc-label">watch with sound on</span>
        <Reveal className="pc-video">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}`}
            title="Polaroid film"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </Reveal>
      </main>

      {/* stats */}
      <div className="pc-stats">
        {STATS.map((s) => (
          <div key={s.label} className="pc-stat">
            <span className="pc-stat__n">{s.n}</span>
            <span className="pc-stat__label">{s.label}</span>
          </div>
        ))}
      </div>

      <div className="pc-body">
        <Section label="context">
          <dl className="pc-context">
            {CONTEXT.map((c) => (
              <div key={c.k}>
                <dt>{c.k}</dt>
                <dd>{c.v}</dd>
              </div>
            ))}
          </dl>

          <div className="pc-two">
            <div className="pc-copy">
              <h2 className="pc-h2">the challenge.</h2>
              <p>When Polaroid returned to actively selling products after its extended hiatus, the brand faced a paradox that most companies would envy and dread simultaneously: everyone knew the name, and almost no one knew what it stood for anymore.</p>
              <p>The challenge wasn't recognition it was relevance. Polaroid had become nostalgia without a body, a feeling without a product. My job was to give that feeling somewhere to live again, and to build a growth strategy that could convert sentiment into sales.</p>
              <p>I needed to identify the people who had made Polaroid iconic in the first place the early adopters, the artists, the experimenters and give them a reason to come back. Not as a retro curiosity. As something that still meant something.</p>
            </div>
            <div>
              <Figure src="polaroid-stack.jpg" alt="a stack of Polaroid prints on a blue patterned cloth" />
              <blockquote className="pc-quote">"The brand had become nostalgia without a body a feeling without a product."</blockquote>
            </div>
          </div>
        </Section>

        <Section label="01 brand identity" title={<>designing for the people<br /><em>who invented the culture.</em></>}>
          <div className="pc-copy pc-copy--wide">
            <p>I began by going back to the source. Polaroid's original audience wasn't nostalgic they were radical. They were artists who wanted immediacy, experimenters who liked happy accidents, and innovators who believed a photograph you could hold in your hand, still warm from the camera, was a different thing entirely than one you sent to a lab.</p>
            <p>I redesigned the brand identity to speak directly to that lineage. The visual language I developed honored the physical and tactile qualities that made Polaroid distinct the frame, the weight of the paper, the specific color quality of instant film while stripping away the layer of kitschy nostalgia that had accumulated over the hiatus years.</p>
          </div>
          <Cards items={PRINCIPLES} />
          <div className="pc-copy pc-copy--wide">
            <p>I infused the content design with a deliberate sentimentality not the soft-focus, sepia-toned kind, but something more honest. The kind of feeling you get when you find an old photograph in a drawer. The brand voice I developed was warm without being saccharine, and specific without being niche.</p>
          </div>
        </Section>

        <Section label="02 content strategy">
          <div className="pc-two">
            <div className="pc-copy">
              <h2 className="pc-h2">sentimentality as <em>strategy.</em></h2>
              <p>I approached content strategy as an emotional architecture problem. The question wasn't what to post it was what to make people feel, and in what sequence, so that purchasing film felt like a natural extension of that feeling.</p>
              <p>I built a content system anchored in specific emotional beats: the moment before a photo is taken, the wait while it develops, the ritual of sharing a physical print with someone. These beats became the rhythm of our content calendar and the framework for how we approached every touchpoint.</p>
              <p>By mapping content to emotional states rather than product features, I was able to connect the brand to something more durable than trend cycles the fundamental human desire to hold a moment still.</p>
            </div>
            <ol className="pc-phases">
              {PHASES.map((p) => (
                <li key={p.title}>
                  <span className="pc-label">{p.label}</span>
                  <h4>{p.title}</h4>
                  <p>{p.body}</p>
                </li>
              ))}
            </ol>
          </div>
          <Figure src="bw-polaroids.jpg" alt="black and white Polaroid prints over lace" className="pc-figure--narrow" />
        </Section>

        <Section label="03 social campaign" title={<>turning instagram into <em>a film counter.</em></>}>
          <div className="pc-copy pc-copy--wide">
            <p>The insight I was working from was simple: Instagram had become the place people went to see photographs, but Polaroid was about making them. The contest structure I designed was built to bridge that gap to make participating on Instagram inseparable from purchasing and using film.</p>
          </div>
          <Cards items={CONTEST} />
          <blockquote className="pc-quote pc-quote--wide">"I designed the contests so that using a Polaroid camera was the only way to have a voice in the community we were building."</blockquote>
          <div className="pc-copy pc-copy--wide">
            <p>The contests served a dual purpose: they drove film sales directly, and they generated an enormous volume of authentic, community-created brand content that populated our feed and kept the emotional register of the account exactly where I wanted it alive, specific, and physical.</p>
          </div>
          <span className="pc-label">research &amp; results</span>
          <Reveal className="pc-boards">
            {BOARDS.map((b) => (
              <figure key={b.src} className="pc-board">
                <img src={P + b.src} alt={b.alt} loading="lazy" />
              </figure>
            ))}
          </Reveal>
        </Section>

        <Section label="04 collaborations" title={<>partnerships that <em>meant something.</em></>}>
          <div className="pc-copy pc-copy--wide">
            <p>The collaborations I pursued weren't about borrowed heat they were about shared DNA. I looked for partners that had their own relationship to the ideas Polaroid stood for: immediacy, craft, cultural specificity, and the handmade. The two most significant partnerships I developed were with the Keith Haring estate and with Fendi.</p>
          </div>
          <div className="pc-collab">
            <Figure src="keith-haring-camera.jpg" alt="Polaroid camera in a Keith Haring pattern" />
            <div className="pc-copy">
              <h3 className="pc-h3">Keith Haring Estate</h3>
              <p>I partnered with the Keith Haring estate to develop a collaboration that reconnected Polaroid to the New York art world that had embraced instant photography as a medium in the 1980s. Haring had famously used Polaroids as a documentation and creation tool, and the collaboration was rooted in that authentic history. The resulting product and content series honored the estate's brand standards while giving Polaroid a direct line back into the fine art conversation. More than a licensed print run, this was a story about how two visual cultures had always been in dialogue.</p>
            </div>
          </div>
          <div className="pc-collab">
            <Figure src="fendi-collab.jpg" alt="Fendi and Polaroid OneStep Close-Up 600 camera" />
            <div className="pc-copy">
              <h3 className="pc-h3">Fendi</h3>
              <p>The Fendi collaboration was built around a different kind of logic: the luxury of the impermanent. I developed the partnership around the idea that Polaroid and Fendi shared a commitment to craft, to the physical object, and to the idea that what you make with your hands has a value that reproduction can't capture. The collaboration gave Polaroid entry into a luxury lifestyle conversation without compromising its roots and gave Fendi a way to articulate its own relationship to analog values in an increasingly digital world. The campaign visuals I designed for the partnership lived at the intersection of both brand worlds with deliberate precision.</p>
            </div>
          </div>
          <Cards items={COLLAB_CARDS} />
          <Figure src="pool-polaroid.jpg" alt="Polaroid print of a pool at night" className="pc-figure--narrow" />
        </Section>

        <Section label="reflection">
          <div className="pc-two">
            <div className="pc-copy">
              <h2 className="pc-h2">what i <em>learned.</em></h2>
              <p>The Polaroid project taught me that the most complex brand problems are rarely about awareness. People knew Polaroid. The work was about belief rebuilding the conviction that this thing was still worth caring about, still worth spending money on, still worth getting your hands on.</p>
              <p>Growth design, in that context, meant something specific: it meant understanding that the path to purchase ran through feeling, and that feeling had to be designed with the same precision you'd apply to a funnel or a conversion rate. The contests, the identity, the collaborations each one was a designed emotional argument.</p>
              <p>What I came away with was a sharper understanding of how legacy brands create permission. When you have a brand with real cultural history, you don't invent relevance you excavate it. You find what was always true about it, strip away what accumulated on top, and hand it back to the people who made it matter in the first place.</p>
            </div>
            <div>
              <span className="pc-label">key disciplines applied</span>
              <ul className="pc-disciplines">
                {DISCIPLINES.map((d) => <li key={d}>{d}</li>)}
              </ul>
            </div>
          </div>
        </Section>

        <p className="pc-footnote">
          Brand Identity · Growth Campaign · Instagram Strategy · Keith Haring Estate · Fendi Collaboration
        </p>
      </div>

      <footer className="aw-footer">
        <span>&copy; {new Date().getFullYear()} alfie martin</span>
        <span>new york {time}</span>
      </footer>
    </div>
  );
}
