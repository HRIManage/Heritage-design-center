"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SCHEDULE_URL = "https://10daykitchens.hbportal.co/public/69f4fca66910ddf27daf62b7";

export default function AudienceSplit() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const items = el.querySelectorAll(".aud-reveal");
    if (ScrollTrigger.isTouch === 1 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(items, { opacity: 1, y: 0 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(items,
        { opacity: 0, y: 28 },
        {
          opacity: 1, y: 0, duration: 1, ease: "power3.out", stagger: 0.15,
          scrollTrigger: { trigger: el, start: "top 78%", once: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="aud" id="who-we-serve" ref={sectionRef} aria-labelledby="aud-heading">
      <style>{`
        .aud {
          max-width: var(--max);
          margin: 0 auto;
          padding: clamp(72px, 9vw, 112px) var(--pad);
        }
        .aud-head {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 16px 40px;
          margin-bottom: clamp(32px, 4vw, 48px);
        }
        .aud-head .eyebrow { display: block; margin-bottom: 16px; }
        .aud-head h2 {
          font-family: var(--font-display);
          font-size: clamp(34px, 4vw, 52px);
          font-weight: 400;
          line-height: 1.05;
          margin: 0;
          color: var(--text);
        }
        .aud-head h2 em { font-style: italic; color: var(--gold); }
        .aud-head p {
          margin: 0;
          max-width: 40ch;
          color: var(--text-dim);
          font-size: 17px;
          line-height: 1.7;
          font-weight: 300;
        }
        .aud-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(20px, 2.4vw, 32px);
        }
        .aud-card {
          display: flex;
          flex-direction: column;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid var(--gold-border);
          box-shadow: 0 18px 50px rgba(15, 14, 13, 0.10);
          transition: transform 420ms var(--ease), box-shadow 420ms var(--ease), border-color 420ms var(--ease);
        }
        .aud-card:hover {
          transform: translateY(-6px);
          border-color: var(--gold-border-strong);
          box-shadow: 0 28px 70px rgba(15, 14, 13, 0.18);
        }
        .aud-card.is-home { background: #f3eee5; color: var(--text); }
        .aud-card.is-trade { background: #171411; color: var(--white); }
        .aud-photo {
          position: relative;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background: #2a2520;
        }
        .aud-photo img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 1.1s var(--ease);
        }
        .aud-card:hover .aud-photo img { transform: scale(1.05); }
        .aud-photo::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(15, 14, 13, 0.72) 0%, rgba(15, 14, 13, 0) 55%);
          pointer-events: none;
        }
        .aud-kicker {
          position: absolute;
          top: 18px;
          left: 18px;
          z-index: 1;
          padding: 8px 14px;
          border-radius: 999px;
          background: rgba(15, 14, 13, 0.55);
          border: 1px solid rgba(250, 250, 248, 0.25);
          color: var(--white);
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          font-weight: 500;
          backdrop-filter: blur(6px);
        }
        .aud-num {
          position: absolute;
          left: clamp(24px, 3vw, 40px);
          bottom: 6px;
          z-index: 1;
          font-family: var(--font-display);
          font-style: italic;
          font-size: clamp(64px, 6vw, 88px);
          line-height: 1;
          color: var(--gold);
          text-shadow: 0 4px 24px rgba(0, 0, 0, 0.35);
        }
        .aud-body {
          display: flex;
          flex-direction: column;
          flex: 1;
          padding: clamp(28px, 3vw, 40px) clamp(24px, 3vw, 40px) clamp(32px, 3.4vw, 44px);
        }
        .aud-body h3 {
          font-family: var(--font-display);
          font-size: clamp(30px, 2.8vw, 40px);
          font-weight: 400;
          line-height: 1.08;
          margin: 0 0 14px;
        }
        .aud-body p {
          font-size: 17px;
          line-height: 1.75;
          font-weight: 300;
          margin: 0 0 24px;
          max-width: 48ch;
        }
        .is-home .aud-body h3 { color: var(--text); }
        .is-trade .aud-body h3 { color: var(--white); }
        .is-home .aud-body p { color: var(--text-dim); }
        .is-trade .aud-body p { color: var(--white-dim); }
        .aud-list {
          list-style: none;
          padding: 0;
          margin: 0 0 32px;
          display: grid;
          gap: 0;
        }
        .aud-list li {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 12px 0;
          font-size: 12px;
          letter-spacing: 0.16em;
          text-transform: uppercase;
          font-weight: 500;
        }
        .is-home .aud-list li { border-bottom: 1px solid rgba(15, 14, 13, 0.1); }
        .is-trade .aud-list li { border-bottom: 1px solid rgba(250, 250, 248, 0.12); }
        .aud-list li:first-child { border-top: 1px solid currentColor; border-top-color: inherit; }
        .is-home .aud-list li:first-child { border-top-color: rgba(15, 14, 13, 0.1); }
        .is-trade .aud-list li:first-child { border-top-color: rgba(250, 250, 248, 0.12); }
        .aud-list .tick {
          color: var(--gold);
          font-family: var(--font-display);
          font-style: italic;
          font-size: 18px;
          letter-spacing: 0;
        }
        .aud-btn {
          margin-top: auto;
          width: fit-content;
          min-height: 48px;
        }
        .is-trade .aud-btn.btn-outline-gold { color: var(--gold); }
        .is-trade .aud-btn.btn-outline-gold:hover { color: #0f0e0d; }
        @media (max-width: 860px) {
          .aud-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 600px) {
          .aud { padding: 56px var(--pad); }
          .aud-btn { width: 100%; justify-content: center; }
          .aud-list li { font-size: 13px; letter-spacing: 0.12em; }
        }
        @media (prefers-reduced-motion: reduce) {
          .aud-card, .aud-photo img { transition: none; }
          .aud-card:hover { transform: none; }
          .aud-card:hover .aud-photo img { transform: none; }
        }
      `}</style>

      <div className="aud-head aud-reveal">
        <div>
          <span className="eyebrow">Who We Serve</span>
          <h2 id="aud-heading">Homeowners <em>&amp; the Trade.</em></h2>
        </div>
        <p>One showroom, two ways to work with us. Start your own project, or bring your clients in.</p>
      </div>

      <div className="aud-grid">
        {/* Homeowners */}
        <article className="aud-card is-home aud-reveal">
          <div className="aud-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/showroom-lectus-kitchen.jpg" alt="Lectus Cabinetry kitchen display in the Heritage showroom" loading="lazy" decoding="async" style={{ objectPosition: "35% center" }} />
            <span className="aud-kicker">Residential</span>
            <span className="aud-num" aria-hidden="true">01</span>
          </div>
          <div className="aud-body">
            <h3>Homeowners &amp; Renovators</h3>
            <p>
              Whether you&apos;re tackling it yourself or working with a contractor, we handle every design decision and source every material so your project starts with a clear plan and the right products in hand.
            </p>
            <ul className="aud-list">
              {["Free Consultation", "Design Included", "All Materials Sourced"].map((item) => (
                <li key={item}><span className="tick" aria-hidden="true">✓</span>{item}</li>
              ))}
            </ul>
            <a className="btn btn-solid aud-btn pulse-shimmer-btn" href={SCHEDULE_URL} target="_blank" rel="noopener noreferrer">
              Book a Free Consultation
            </a>
          </div>
        </article>

        {/* Builders */}
        <article className="aud-card is-trade aud-reveal">
          <div className="aud-photo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/showroom-door-samples.jpg" alt="Showplace Cabinetry door style and finish samples in the Heritage showroom" loading="lazy" decoding="async" style={{ objectPosition: "center top" }} />
            <span className="aud-kicker">Trade Partner</span>
            <span className="aud-num" aria-hidden="true">02</span>
          </div>
          <div className="aud-body">
            <h3>Builders &amp; Contractors</h3>
            <p>
              Bring your clients to our showroom. We handle the design, specification, and material supply. You stay focused on the build. Trade pricing, reliable lead times, and a team that speaks your language.
            </p>
            <ul className="aud-list">
              {["Trade Pricing", "Fast Lead Times", "Dedicated Rep"].map((item) => (
                <li key={item}><span className="tick" aria-hidden="true">✓</span>{item}</li>
              ))}
            </ul>
            <Link className="btn btn-outline-gold aud-btn" href="/trade">
              Partner with Us
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
