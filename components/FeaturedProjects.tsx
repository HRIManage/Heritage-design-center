"use client";

import { useEffect, useRef } from "react";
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
  // Displays we designed and built in our Lacey showroom, between more project photos.
  { src: "/showroom-showplace-full.jpg", title: "Showplace Kitchen", line: "Light oak shaker cabinets and a waterfall island", cat: "Showroom" },
  { src: "/project-pullout-drawers.jpg", title: "Pull-Out Pot Drawers", line: "Roll-out storage built into oak base cabinets", cat: "Kitchen" },
  { src: "/showroom-lectus-kitchen.jpg", title: "Lectus Kitchen", line: "Sage slab doors over dark wood-grain bases", cat: "Showroom" },
  { src: "/project-skylight-kitchen-wide.jpg", title: "Skylight Peninsula", line: "A waterfall peninsula with seating for three", cat: "Kitchen" },
  { src: "/showroom-walnut-bar.jpg", title: "KCD Walnut Bar", line: "Walnut cabinetry with wine storage and brass", cat: "Showroom" },
  { src: "/project-white-granite-island.jpg", title: "White & Granite Island", line: "Bright white cabinets around a dark granite island", cat: "Kitchen" },
];

// Photo wall: two staggered rows, portrait and landscape mixed, like prints hung on a wall.
const SHAPE = ["p", "l", "l", "p", "l", "l", "p", "l", "l", "p", "l", "p", "l", "l"];

function pairs<T>(items: T[]) {
  const cols: { item: T; i: number }[][] = [];
  items.forEach((item, i) => {
    if (i % 2 === 0) cols.push([]);
    cols[cols.length - 1].push({ item, i });
  });
  return cols;
}

export default function FeaturedProjects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reveals = el.querySelectorAll(".fpx-reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(reveals, { opacity: 1, y: 0 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(reveals, { y: 28, opacity: 0 }, {
        y: 0, opacity: 1, stagger: 0.12, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 78%", once: true },
      });
      gsap.fromTo(el.querySelectorAll(".fpx-tile"), { opacity: 0, y: 36 }, {
        opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.06,
        scrollTrigger: { trigger: el.querySelector(".fpx-stage"), start: "top 85%", once: true },
        clearProps: "transform,opacity",
      });
      // On desktop the wall glides sideways as the page scrolls past it.
      const mm = gsap.matchMedia();
      mm.add("(hover: hover) and (min-width: 861px)", () => {
        const stage = el.querySelector<HTMLElement>(".fpx-stage")!;
        const track = el.querySelector<HTMLElement>(".fpx-track")!;
        gsap.fromTo(track, { x: 0 }, {
          x: () => -Math.max(0, track.scrollWidth - stage.clientWidth),
          ease: "none",
          scrollTrigger: { trigger: stage, start: "top 45%", end: "bottom top", scrub: 1, invalidateOnRefresh: true },
        });
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="fpx" aria-labelledby="fpx-heading">
      <style>{`
        .fpx {
          --edge: max(var(--pad), calc((100% - var(--max)) / 2));
          background: #0f0e0d;
          color: var(--white);
          border-top: 1px solid var(--gold-border);
          padding: clamp(52px, 5.6vw, 84px) 0;
          overflow: hidden;
        }
        .fpx-inner { padding: 0 var(--edge); }
        .fpx-head {
          display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between;
          gap: 16px 40px; margin-bottom: clamp(18px, 2vw, 28px);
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

        /* The wall bleeds off the right edge; it starts in line with the heading. */
        .fpx-stage {
          position: relative;
          padding: clamp(56px, 6vw, 90px) 0 clamp(40px, 4vw, 64px) var(--edge);
        }
        .fpx-track {
          display: flex; align-items: flex-start;
          gap: clamp(40px, 5.2vw, 96px);
          width: max-content;
          padding-right: var(--edge);
          will-change: transform;
        }
        .fpx-col { display: flex; flex-direction: column; gap: clamp(30px, 3.4vw, 56px); }
        .fpx-col:nth-child(even) { padding-top: clamp(24px, 2.6vw, 44px); }
        .fpx-col > :nth-child(2) { margin-left: clamp(12px, 1.4vw, 24px); }

        .fpx-tile { position: relative; display: block; color: inherit; text-decoration: none; }
        .fpx-frame {
          position: relative; display: block; overflow: hidden;
          background: #1a1714;
          box-shadow: 0 14px 34px rgba(0,0,0,0.4);
          transform-origin: center;
          transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.75s ease, opacity 0.5s ease, filter 0.5s ease;
        }
        .fpx-tile.p .fpx-frame { width: clamp(132px, 11.4vw, 210px); aspect-ratio: 5 / 7; }
        .fpx-tile.l .fpx-frame { width: clamp(176px, 15.2vw, 280px); aspect-ratio: 4 / 3; }
        .fpx-frame img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .fpx-frame img[src="/project-hex-tile-bath.jpg"] { object-position: 50% 70%; }
        .fpx-frame::after {
          content: ""; position: absolute; inset: 0; pointer-events: none;
          box-shadow: inset 0 0 0 1px rgba(184,153,106,0);
          transition: box-shadow 0.6s ease;
        }
        .fpx-meta {
          display: flex; align-items: baseline; gap: 10px; margin-top: 10px;
          font-family: var(--font-body); font-size: 12px; letter-spacing: 0.14em;
          color: rgba(250,250,248,0.5);
          transition: opacity 0.4s ease;
        }
        .fpx-num { color: var(--gold); font-weight: 500; }
        .fpx-name { text-transform: uppercase; white-space: nowrap; }
        .fpx-cap {
          position: absolute; left: 0; right: 0; bottom: 0; z-index: 1;
          padding: 34px 12px 10px;
          background: linear-gradient(to top, rgba(10,9,8,0.85), rgba(10,9,8,0));
          font-family: var(--font-display); font-size: 13px; line-height: 1.2; color: var(--white);
          opacity: 0; transform: translateY(8px);
          transition: opacity 0.4s ease, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .fpx-cap small { display: block; margin-top: 3px; font-family: var(--font-body); font-size: 9.5px; letter-spacing: 0.06em; color: rgba(250,250,248,0.8); }
        .fpx-tile:focus-visible { outline: none; }
        .fpx-tile:focus-visible .fpx-frame { outline: 2px solid var(--gold); outline-offset: 4px; }

        @media (hover: hover) {
          .fpx-track:hover .fpx-frame { opacity: 0.4; filter: saturate(0.6); }
          .fpx-track:hover .fpx-meta { opacity: 0.4; }
          .fpx-track .fpx-tile:hover { z-index: 3; }
          .fpx-track .fpx-tile:hover .fpx-frame {
            opacity: 1; filter: none;
            transform: scale(1.55);
            box-shadow: 0 40px 80px rgba(0,0,0,0.7);
          }
          .fpx-track .fpx-tile:hover .fpx-frame::after { box-shadow: inset 0 0 0 1px rgba(184,153,106,0.55); }
          .fpx-track .fpx-tile:hover .fpx-meta { opacity: 0; }
          .fpx-tile:hover .fpx-cap { opacity: 1; transform: none; transition-delay: 0.15s; }
        }

        .fpx-cta {
          margin-top: clamp(8px, 1vw, 16px);
          padding-top: clamp(18px, 2.2vw, 28px);
          border-top: 1px solid rgba(184, 153, 106,0.3);
          display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 32px;
        }
        .fpx-cta p { margin: 0; font-family: var(--font-display); font-size: clamp(24px, 2.4vw, 32px); color: var(--white); }
        .fpx-cta p em { font-style: italic; color: var(--gold); }

        /* Phones and tablets: swipe the wall sideways. */
        @media (max-width: 860px), (hover: none) {
          .fpx-stage {
            overflow-x: auto; overscroll-behavior-x: contain; scrollbar-width: none;
            padding-top: 28px; padding-bottom: 28px;
          }
          .fpx-stage::-webkit-scrollbar { display: none; }
        }
        .fpx-more-row { display: flex; justify-content: flex-end; margin-bottom: clamp(20px, 2.4vw, 32px); }
        @media (max-width: 600px) {
          .fpx { padding: 56px 0; }
          .fpx-tile.p .fpx-frame { width: 128px; }
          .fpx-tile.l .fpx-frame { width: 170px; }
          .fpx-name { display: none; }
          .fpx-cta .btn { width: 100%; justify-content: center; }
        }
        @media (prefers-reduced-motion: reduce) {
          .fpx-frame, .fpx-cap, .fpx-meta { transition: none; }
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
      </div>

      <div className="fpx-stage">
        <div className="fpx-track">
          {pairs(projects).map((col, c) => (
            <div className="fpx-col" key={c}>
              {col.map(({ item: p, i }) => (
                <Link
                  key={p.src}
                  href="/gallery"
                  className={`fpx-tile ${SHAPE[i % SHAPE.length]}`}
                  aria-label={`${p.title}, open the gallery`}
                >
                  <span className="fpx-frame">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.src} alt={p.title} loading="lazy" decoding="async" draggable={false} />
                    <span className="fpx-cap" aria-hidden="true">
                      {p.title}
                      <small>{p.line}</small>
                    </span>
                  </span>
                  <span className="fpx-meta" aria-hidden="true">
                    <span className="fpx-num">{String(i + 1).padStart(2, "0")}</span>
                    <span className="fpx-name">{p.cat}</span>
                  </span>
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="fpx-inner fpx-more-row">
        <Link className="link-arrow" href="/gallery">
          <span>VIEW FULL GALLERY</span>
          <span className="arrow">→</span>
        </Link>
      </div>

      <div className="fpx-inner">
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
