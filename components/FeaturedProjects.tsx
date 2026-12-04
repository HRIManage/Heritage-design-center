"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SCHEDULE_URL = "https://10daykitchens.hbportal.co/public/69f4fca66910ddf27daf62b7";

// Short lines under each title: please confirm.
const projects = [
  { src: "/project-navy-island-kitchen.jpg", title: "Navy & Quartz Island Kitchen", line: "Navy cabinets around a white quartz island", cat: "Kitchen" },
  { src: "/project-hex-tile-bath.jpg", title: "Hex Tile Bath", line: "Black-and-white mosaic floor with black fixtures", cat: "Bath" },
  { src: "/project-honey-oak-waterfall.jpg", title: "Honey Oak Kitchen", line: "Warm oak with a waterfall quartz island", cat: "Kitchen" },
  { src: "/project-cherry-slab-kitchen.jpg", title: "Cherry Shaker Kitchen", line: "Rich wood cabinets and a marble slab backsplash", cat: "Kitchen" },
  { src: "/project-greige-peninsula.jpg", title: "Skylight Kitchen", line: "Greige shaker cabinets and a waterfall peninsula", cat: "Kitchen" },
  { src: "/project-white-black-granite.jpg", title: "Classic White Kitchen", line: "Raised-panel cabinets with black granite", cat: "Kitchen" },
  { src: "/project-grey-shaker-island.jpg", title: "Soft Grey Kitchen", line: "A long white island under crystal pendants", cat: "Kitchen" },
  { src: "/project-white-dark-island.jpg", title: "White & Charcoal Kitchen", line: "White shaker cabinets around a dark quartz island", cat: "Kitchen" },
  // Displays we designed and built in our Lacey showroom.
  { src: "/showroom-showplace-full.jpg", title: "Showplace Kitchen", line: "Light oak shaker cabinets and a waterfall island", cat: "Showroom" },
  { src: "/showroom-lectus-kitchen.jpg", title: "Lectus Kitchen", line: "Sage slab doors over dark wood-grain bases", cat: "Showroom" },
  { src: "/showroom-walnut-bar.jpg", title: "KCD Walnut Bar", line: "Walnut cabinetry with wine storage and brass", cat: "Showroom" },
  { src: "/showroom-rustic-oak.jpg", title: "Rustic Oak Kitchen", line: "Character oak with warm under-cabinet lighting", cat: "Showroom" },
  { src: "/showroom-bath-vanity.jpg", title: "Double Vanity", line: "A tall center tower and brass faucets", cat: "Showroom" },
  { src: "/showroom-showers.jpg", title: "Shower Displays", line: "Brushed gold and matte black, side by side", cat: "Showroom" },
];

const FILTERS = ["All", "Kitchen", "Bath", "Showroom"] as const;
const FIRST = 6;
type Filter = (typeof FILTERS)[number];

// Wide and narrow cards in turn, on a three-column grid; the last card fills its row.
function spans(n: number) {
  const pattern = [2, 1, 1, 2];
  const out: number[] = [];
  let used = 0;
  for (let i = 0; i < n; i++) {
    let span = pattern[i % pattern.length];
    if (used + span > 3) span = 3 - used;
    if (i === n - 1) span = 3 - used;
    out.push(span);
    used = (used + span) % 3;
  }
  return out;
}

export default function FeaturedProjects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [filter, setFilter] = useState<Filter>("All");
  const [more, setMore] = useState(false);
  const matching = projects.filter((p) => filter === "All" || p.cat === filter);
  const shown = more ? matching : matching.slice(0, FIRST);
  const sizes = spans(shown.length);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reveals = el.querySelectorAll(".fpx-reveal");
    if (ScrollTrigger.isTouch === 1 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(reveals, { opacity: 1, y: 0 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(reveals, { y: 28, opacity: 0 }, {
        y: 0, opacity: 1, stagger: 0.12, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 78%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="fpx" aria-labelledby="fpx-heading">
      <style>{`
        .fpx {
          background: #0f0e0d;
          color: var(--white);
          border-top: 1px solid var(--gold-border);
          padding: clamp(52px, 5.6vw, 84px) var(--pad);
        }
        .fpx-inner { max-width: var(--max); margin: 0 auto; }
        .fpx-head {
          display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between;
          gap: 16px 40px; margin-bottom: clamp(22px, 2.6vw, 32px);
        }
        .fpx-head h2 {
          font-family: var(--font-display); font-size: clamp(32px, 3.5vw, 48px);
          font-weight: 400; line-height: 1.05; margin: 0; color: var(--white);
        }
        .fpx-head h2 em { font-style: italic; color: var(--gold); }
        .fpx .eyebrow { color: var(--gold); }
        .fpx-side { max-width: 40ch; }
        .fpx-side p { margin: 0 0 14px; color: var(--white-dim); font-size: 16px; line-height: 1.65; }
        .fpx .link-arrow { color: var(--white); }
        .fpx-filters { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; margin-bottom: clamp(20px, 2.4vw, 30px); }
        .fpx-chip {
          padding: 10px 22px; border-radius: 999px; cursor: pointer;
          background: rgba(250,250,248,0.06); border: 1px solid rgba(250,250,248,0.12);
          color: var(--white); font-family: var(--font-body); font-size: 14px; font-weight: 500; letter-spacing: 0.04em;
          transition: background 300ms var(--ease), border-color 300ms var(--ease), color 300ms var(--ease);
        }
        .fpx-chip:hover { border-color: rgba(184, 153, 106,0.6); }
        .fpx-chip.is-on { background: var(--gold); border-color: var(--gold); color: #0f0e0d; }
        .fpx-chip:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }
        .fpx-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          grid-auto-rows: clamp(200px, 17vw, 250px);
          gap: clamp(10px, 1.2vw, 16px);
        }
        .fpx-card {
          position: relative; display: block; overflow: hidden;
          border-radius: 14px; background: #1a1714;
          border: 1px solid rgba(250,250,248,0.08);
          animation: fpx-in 0.6s var(--ease) both;
        }
        @keyframes fpx-in { from { opacity: 0; transform: translateY(14px) scale(0.985); } to { opacity: 1; transform: none; } }
        .fpx-card.s2 { grid-column: span 2; }
        .fpx-card.s3 { grid-column: span 3; }
        .fpx-card img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          transition: transform 1.1s var(--ease), filter 0.6s ease;
        }
        .fpx-card img[src="/project-hex-tile-bath.jpg"] { object-position: 50% 70%; }
        .fpx-card:hover img { transform: scale(1.05); }
        .fpx-card::after {
          content: ""; position: absolute; inset: 0; pointer-events: none;
          background: linear-gradient(to top, rgba(10,9,8,0.85) 0%, rgba(10,9,8,0.35) 40%, rgba(10,9,8,0) 65%);
          transition: background 0.5s ease;
        }
        .fpx-card:hover::after { background: linear-gradient(to top, rgba(10,9,8,0.88) 0%, rgba(10,9,8,0.5) 55%, rgba(10,9,8,0.2) 100%); }
        .fpx-cap {
          position: absolute; left: clamp(16px, 1.8vw, 24px); right: clamp(16px, 1.8vw, 24px); bottom: clamp(16px, 1.8vw, 22px);
          z-index: 1; display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; color: var(--white);
        }
        .fpx-tag {
          display: inline-block; margin-bottom: 10px; padding: 4px 10px; border-radius: 6px;
          background: var(--gold); color: #0f0e0d;
          font-size: 12px; letter-spacing: 0.08em; font-weight: 600;
        }
        .fpx-title {
          display: block; font-family: var(--font-display); font-weight: 500;
          font-size: clamp(19px, 1.6vw, 24px); line-height: 1.15;
        }
        .s2 .fpx-title, .s3 .fpx-title { font-size: clamp(22px, 2vw, 30px); }
        .fpx-line { display: block; margin-top: 6px; font-size: 15px; color: rgba(250,250,248,0.82); }
        .fpx-arrow {
          flex: none; width: 40px; height: 40px; border-radius: 999px;
          border: 1px solid rgba(250,250,248,0.35);
          display: inline-flex; align-items: center; justify-content: center;
          transition: background 300ms var(--ease), border-color 300ms var(--ease), color 300ms var(--ease), transform 300ms var(--ease);
        }
        .fpx-card:hover .fpx-arrow { background: var(--gold); border-color: var(--gold); color: #0f0e0d; transform: translateX(2px); }
        .fpx-card:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }
        .fpx-more-row { display: flex; justify-content: center; margin-top: clamp(18px, 2vw, 26px); }
        .fpx-more {
          padding: 12px 26px; border-radius: 999px; cursor: pointer; background: transparent;
          border: 1px solid rgba(184, 153, 106,0.6); color: var(--gold);
          font-family: var(--font-body); font-size: 13px; font-weight: 500; letter-spacing: 0.16em; text-transform: uppercase;
          transition: background 300ms var(--ease), color 300ms var(--ease);
        }
        .fpx-more:hover { background: var(--gold); color: #0f0e0d; }
        .fpx-more:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }
        .fpx-cta {
          margin-top: clamp(20px, 2.4vw, 32px);
          padding-top: clamp(18px, 2.2vw, 28px);
          border-top: 1px solid rgba(184, 153, 106,0.3);
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 16px 32px;
        }
        .fpx-cta p {
          margin: 0;
          font-family: var(--font-display);
          font-size: clamp(24px, 2.4vw, 32px);
          color: var(--white);
        }
        .fpx-cta p em { font-style: italic; color: var(--gold); }
        @media (max-width: 860px) {
          .fpx-grid { grid-template-columns: 1fr 1fr; grid-auto-rows: clamp(190px, 44vw, 280px); }
          .fpx-card.s2, .fpx-card.s3 { grid-column: span 2; }
        }
        @media (max-width: 600px) {
          .fpx-grid { grid-template-columns: 1fr; grid-auto-rows: 240px; }
          .fpx-card.s2, .fpx-card.s3 { grid-column: auto; }
          .fpx-line { font-size: 14px; }
          .fpx-filters { gap: 6px; }
          .fpx-chip { padding: 9px 15px; font-size: 13px; }
        }
        @media (max-width: 600px) {
          .fpx { padding: 56px var(--pad); }
          .fpx-arrow { display: none; }
          .fpx-title { font-size: 18px; }
          .fpx-tag { font-size: 11px; padding: 5px 10px; margin-bottom: 8px; }
          .fpx-cta .btn { width: 100%; justify-content: center; }
        }
        @media (prefers-reduced-motion: reduce) {
          .fpx-card img, .fpx-arrow { transition: none; }
          .fpx-card { animation: none; }
          .fpx-card:hover img { transform: none; }
        }
      `}</style>

      <div className="fpx-inner">
        <div className="fpx-head">
          <div className="fpx-reveal">
            <div className="section-eyebrow-row">
              <div className="section-rule" />
              <span className="eyebrow">Our Work</span>
            </div>
            <h2 id="fpx-heading">Projects We&apos;re <em>Proud Of.</em></h2>
          </div>
          <div className="fpx-side fpx-reveal">
            <p>A visual collection of our most recent work, each piece crafted with intention, dedication, and timeless style.</p>
            <Link className="link-arrow" href="/gallery">
              <span>VIEW THE FULL GALLERY</span>
              <span className="arrow">→</span>
            </Link>
          </div>
        </div>

        <div className="fpx-filters fpx-reveal" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              className={`fpx-chip${filter === f ? " is-on" : ""}`}
              aria-pressed={filter === f}
              onClick={() => { setFilter(f); setMore(false); }}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="fpx-grid" key={filter + (more ? "+" : "")}>
          {shown.map((p, i) => (
            <Link
              key={p.src}
              href="/gallery"
              className={`fpx-card${sizes[i] > 1 ? ` s${sizes[i]}` : ""}`}
              style={{ animationDelay: `${i * 70}ms` }}
              aria-label={`${p.title}, view in the gallery`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={p.title} loading="lazy" decoding="async" draggable={false} />
              <span className="fpx-cap">
                <span>
                  <span className="fpx-tag">{p.cat}</span>
                  <span className="fpx-title">{p.title}</span>
                  <span className="fpx-line">{p.line}</span>
                </span>
                <span className="fpx-arrow" aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>

        {matching.length > FIRST && (
          <div className="fpx-more-row">
            <button type="button" className="fpx-more" onClick={() => setMore((m) => !m)} aria-expanded={more}>
              {more ? "Show fewer" : `Show ${matching.length - FIRST} more projects`}
            </button>
          </div>
        )}

        <div className="fpx-cta fpx-reveal">
          <p>Ready to start <em>your own project?</em></p>
          <a className="btn btn-solid pulse-shimmer-btn" href={SCHEDULE_URL} target="_blank" rel="noopener noreferrer">
            Book a Free Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
