"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: "Heritage walked us through every material decision for our kitchen remodel. From cabinetry selection to the final countertop slab, every choice felt deliberate. The result is exactly what we envisioned.",
    author: "Sarah & Mark T.",
    project: "Kitchen Remodel · Lacey, WA",
  },
  {
    quote: "We were completely overwhelmed before we visited the showroom. Within a single appointment our designer had a complete layout and material plan ready. The whole process was surprisingly smooth.",
    author: "Jennifer R.",
    project: "Master Bath Renovation · Olympia, WA",
  },
  {
    quote: "As a contractor I bring all my clients to Heritage. The team knows their product lines inside and out, turnaround is fast, and the quality never disappoints. My go-to supplier for every project.",
    author: "David P.",
    project: "General Contractor · Thurston County",
  },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const items = section.querySelectorAll(".tx-reveal");
    if (ScrollTrigger.isTouch === 1 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(items, { opacity: 1, y: 0 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(items, { y: 28, opacity: 0 }, {
        y: 0, opacity: 1, stagger: 0.12, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 75%", once: true },
      });
    }, section);
    return () => ctx.revert();
  }, []);

  const switchTo = (index: number) => {
    const next = (index + testimonials.length) % testimonials.length;
    if (next === active) return;
    const body = bodyRef.current;
    if (!body || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setActive(next);
      return;
    }
    const parts = body.querySelectorAll(".tx-quote, .tx-who");
    gsap.to(parts, {
      y: -12, opacity: 0, duration: 0.26, ease: "power2.in",
      onComplete: () => {
        setActive(next);
        gsap.fromTo(parts, { y: 16, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.5, ease: "power3.out" });
      },
    });
  };

  const t = testimonials[active];

  return (
    <section ref={sectionRef} className="tx" aria-labelledby="tx-heading">
      <style>{`
        .tx {
          position: relative;
          overflow: hidden;
          background:
            radial-gradient(ellipse 55% 60% at 85% 10%, rgba(184, 153, 106, 0.12), rgba(184, 153, 106, 0) 70%),
            linear-gradient(180deg, #14110e 0%, #0f0d0b 100%);
          color: var(--white);
          padding: clamp(72px, 8vw, 112px) var(--pad);
        }
        .tx-inner {
          position: relative;
          max-width: var(--max);
          margin: 0 auto;
          display: grid;
          grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.6fr);
          gap: clamp(32px, 6vw, 96px);
          align-items: start;
        }
        .tx-head h2 {
          font-family: var(--font-display);
          font-size: clamp(34px, 4vw, 52px);
          font-weight: 400;
          line-height: 1.05;
          margin: 0 0 18px;
          color: var(--white);
        }
        .tx-head h2 em { font-style: italic; color: var(--gold); }
        .tx-head p {
          margin: 0;
          max-width: 32ch;
          color: var(--white-dim);
          font-size: 16px;
          line-height: 1.65;
          font-weight: 300;
        }
        .tx-quote-wrap { position: relative; }
        .tx-mark {
          position: absolute;
          top: -0.32em;
          left: -0.08em;
          font-family: var(--font-display);
          font-size: clamp(120px, 14vw, 200px);
          line-height: 1;
          color: var(--gold);
          opacity: 0.22;
          pointer-events: none;
        }
        .tx-quote {
          position: relative;
          margin: 0 0 32px;
          font-family: var(--font-display);
          font-size: clamp(24px, 2.5vw, 36px);
          line-height: 1.35;
          font-weight: 400;
          color: var(--white);
          min-height: 5.4em;
        }
        .tx-foot {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 20px 32px;
          padding-top: 24px;
          border-top: 1px solid rgba(250, 250, 248, 0.14);
        }
        .tx-author { margin: 0 0 4px; font-size: 15px; font-weight: 500; letter-spacing: 0.04em; color: var(--white); }
        .tx-project { margin: 0; font-size: 12.5px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--gold); }
        .tx-nav { display: flex; align-items: center; gap: 14px; }
        .tx-count { font-size: 13px; letter-spacing: 0.2em; color: var(--white-dim); min-width: 64px; text-align: center; }
        .tx-count b { color: var(--white); font-weight: 500; }
        .tx-btn {
          width: 48px;
          height: 48px;
          border-radius: 999px;
          border: 1px solid rgba(184, 153, 106, 0.55);
          background: transparent;
          color: var(--white);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 260ms var(--ease), border-color 260ms var(--ease), color 260ms var(--ease);
        }
        .tx-btn:hover, .tx-btn:focus-visible { background: var(--gold); border-color: var(--gold); color: #0f0e0d; }
        .tx-btn:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }
        .tx-bars { display: flex; gap: 6px; margin-top: 28px; }
        .tx-bar {
          width: 36px;
          height: 3px;
          border: 0;
          padding: 0;
          border-radius: 2px;
          background: rgba(250, 250, 248, 0.2);
          cursor: pointer;
          transition: background 300ms var(--ease), width 300ms var(--ease);
        }
        .tx-bar.is-active { background: var(--gold); width: 56px; }
        @media (max-width: 860px) {
          .tx-inner { grid-template-columns: 1fr; }
          .tx-quote { min-height: 0; }
        }
        @media (max-width: 600px) {
          .tx { padding: 56px var(--pad); }
          .tx-quote { font-size: 22px; }
          .tx-foot { flex-direction: column; align-items: flex-start; }
        }
      `}</style>

      <div className="tx-inner">
        <div className="tx-head">
          <div className="section-eyebrow-row tx-reveal">
            <div className="section-rule" />
            <span className="eyebrow">Client Stories</span>
          </div>
          <h2 id="tx-heading" className="tx-reveal">Trusted by <em>Our Clients.</em></h2>
          <p className="tx-reveal">Homeowners and builders across Western Washington on working with our team.</p>
          <div className="tx-bars tx-reveal" role="group" aria-label="Choose a review">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`tx-bar${i === active ? " is-active" : ""}`}
                onClick={() => switchTo(i)}
                aria-label={`Review ${i + 1}`}
                aria-current={i === active ? "true" : undefined}
              />
            ))}
          </div>
        </div>

        <div className="tx-quote-wrap tx-reveal">
          <span className="tx-mark" aria-hidden="true">&ldquo;</span>
          <div ref={bodyRef} aria-live="polite">
            <blockquote className="tx-quote">{t.quote}</blockquote>
            <div className="tx-foot">
              <div className="tx-who">
                <p className="tx-author">{t.author}</p>
                <p className="tx-project">{t.project}</p>
              </div>
              <div className="tx-nav">
                <button className="tx-btn" onClick={() => switchTo(active - 1)} aria-label="Previous review">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5" /><path d="m11 6-6 6 6 6" /></svg>
                </button>
                <span className="tx-count"><b>{pad(active + 1)}</b> / {pad(testimonials.length)}</span>
                <button className="tx-btn" onClick={() => switchTo(active + 1)} aria-label="Next review">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
