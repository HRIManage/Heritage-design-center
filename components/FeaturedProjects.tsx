"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SCHEDULE_URL = "https://10daykitchens.hbportal.co/public/69f4fca66910ddf27daf62b7";

const projects = [
  { src: "/project-university-place.jpg", title: "Transitional Kitchen", cat: "Kitchen", area: "p-a" },
  { src: "/gallery-luxury-bath.jpg", title: "Dark Marble Bath", cat: "Bath", area: "p-b" },
  { src: "/project-forest-kitchen.jpg", title: "Contemporary Island", cat: "Kitchen", area: "p-c" },
  { src: "/gallery-quartz-backsplash.jpg", title: "Slab Backsplash Kitchen", cat: "Kitchen", area: "p-d" },
  { src: "/gallery-essential-white-bath.jpg", title: "Spa Master Bath", cat: "Bath", area: "p-e" },
];

export default function FeaturedProjects() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reveals = el.querySelectorAll(".fpx-reveal");
    const cards = el.querySelectorAll<HTMLElement>(".fpx-card");
    if (ScrollTrigger.isTouch === 1 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(reveals, { opacity: 1, y: 0 });
      gsap.set(cards, { clipPath: "none" });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(reveals, { y: 28, opacity: 0 }, {
        y: 0, opacity: 1, stagger: 0.12, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 78%", once: true },
      });
      gsap.fromTo(cards, { clipPath: "inset(100% 0% 0% 0% round 12px)" }, {
        clipPath: "inset(0% 0% 0% 0% round 12px)", duration: 1.1, ease: "power4.inOut", stagger: 0.1,
        scrollTrigger: { trigger: el.querySelector(".fpx-grid"), start: "top 82%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="fpx" aria-labelledby="fpx-heading">
      <style>{`
        .fpx {
          background: var(--bg-surface);
          border-top: 1px solid var(--gold-border);
          padding: clamp(52px, 5.6vw, 84px) var(--pad);
        }
        .fpx-inner { max-width: var(--max); margin: 0 auto; }
        .fpx-head {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 16px 40px;
          margin-bottom: clamp(28px, 3.4vw, 44px);
        }
        .fpx-head h2 {
          font-family: var(--font-display);
          font-size: clamp(32px, 3.5vw, 48px);
          font-weight: 400;
          line-height: 1.05;
          margin: 0;
          color: var(--text);
        }
        .fpx-head h2 em { font-style: italic; color: var(--gold); }
        .fpx-side { max-width: 40ch; }
        .fpx-side p {
          margin: 0 0 14px;
          color: var(--text-dim);
          font-size: 16px;
          line-height: 1.65;
          font-weight: 300;
        }
        .fpx-grid {
          display: grid;
          grid-template-columns: 1.3fr 1fr 1fr;
          grid-template-rows: repeat(2, clamp(170px, 15.5vw, 230px));
          grid-template-areas: "a b c" "a d e";
          gap: clamp(10px, 1.2vw, 16px);
        }
        .fpx-card {
          position: relative;
          display: block;
          overflow: hidden;
          border-radius: 12px;
          background: #1a1714;
        }
        .fpx-card.p-a { grid-area: a; }
        .fpx-card.p-b { grid-area: b; }
        .fpx-card.p-c { grid-area: c; }
        .fpx-card.p-d { grid-area: d; }
        .fpx-card.p-e { grid-area: e; }
        .fpx-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 1.1s var(--ease);
        }
        .fpx-card:hover img { transform: scale(1.05); }
        .fpx-card::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(15, 14, 13, 0.82) 0%, rgba(15, 14, 13, 0.25) 38%, rgba(15, 14, 13, 0) 60%);
          pointer-events: none;
        }
        .fpx-cap {
          position: absolute;
          left: clamp(16px, 1.8vw, 24px);
          right: clamp(16px, 1.8vw, 24px);
          bottom: clamp(16px, 1.8vw, 22px);
          z-index: 1;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 12px;
          color: var(--white);
        }
        .fpx-tag {
          display: inline-block;
          margin-bottom: 10px;
          padding: 6px 12px;
          border-radius: 999px;
          background: rgba(15, 14, 13, 0.85);
          border: 1px solid rgba(201, 168, 76, 0.6);
          font-size: 10.5px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          font-weight: 500;
        }
        .fpx-title {
          display: block;
          font-family: var(--font-display);
          font-size: clamp(20px, 1.7vw, 26px);
          line-height: 1.1;
        }
        .p-a .fpx-title { font-size: clamp(26px, 2.4vw, 36px); }
        .fpx-arrow {
          flex: none;
          width: 40px;
          height: 40px;
          border-radius: 999px;
          border: 1px solid rgba(250, 250, 248, 0.35);
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: background 300ms var(--ease), border-color 300ms var(--ease), color 300ms var(--ease), transform 300ms var(--ease);
        }
        .fpx-card:hover .fpx-arrow { background: var(--gold); border-color: var(--gold); color: #0f0e0d; transform: translateX(2px); }
        .fpx-card:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }
        .fpx-cta {
          margin-top: clamp(20px, 2.4vw, 32px);
          padding-top: clamp(18px, 2.2vw, 28px);
          border-top: 1px solid var(--gold-border);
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
          color: var(--text);
        }
        .fpx-cta p em { font-style: italic; color: var(--gold); }
        @media (max-width: 860px) {
          .fpx-grid {
            grid-template-columns: 1fr 1fr;
            grid-template-rows: clamp(260px, 62vw, 380px) repeat(2, clamp(170px, 42vw, 240px));
            grid-template-areas: "a a" "b c" "d e";
          }
        }
        @media (max-width: 600px) {
          .fpx { padding: 56px var(--pad); }
          .fpx-arrow { display: none; }
          .fpx-title { font-size: 18px; }
          .fpx-tag { font-size: 9.5px; padding: 5px 10px; margin-bottom: 8px; }
          .fpx-cta .btn { width: 100%; justify-content: center; }
        }
        @media (prefers-reduced-motion: reduce) {
          .fpx-card img, .fpx-arrow { transition: none; }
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

        <div className="fpx-grid">
          {projects.map((p) => (
            <Link key={p.src} href="/gallery" className={`fpx-card ${p.area}`} aria-label={`${p.title}, view in the gallery`}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.src} alt={p.title} loading="lazy" decoding="async" draggable={false} />
              <span className="fpx-cap">
                <span>
                  <span className="fpx-tag">{p.cat}</span>
                  <span className="fpx-title">{p.title}</span>
                </span>
                <span className="fpx-arrow" aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>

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
