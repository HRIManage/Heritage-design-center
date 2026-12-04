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
          padding: clamp(40px, 4.4vw, 64px) var(--pad);
        }
        .aud-head {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 16px 40px;
          margin-bottom: clamp(24px, 2.6vw, 32px);
        }
        .aud-head .eyebrow { display: block; margin-bottom: 12px; }
        .aud-head h2 {
          font-family: var(--font-display);
          font-size: clamp(32px, 3.4vw, 46px);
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
          font-size: 16px;
          line-height: 1.6;
          font-weight: 300;
        }
        .aud-grid {
          position: relative;
          isolation: isolate;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: clamp(16px, 2vw, 24px);
        }
        /* Soft champagne glow behind the cards, so the glass has something to catch */
        .aud-grid::before {
          content: ""; position: absolute; inset: -40px -24px; z-index: -1; pointer-events: none;
          background:
            radial-gradient(40% 55% at 22% 40%, rgba(184, 153, 106, 0.22), transparent 70%),
            radial-gradient(38% 50% at 80% 65%, rgba(184, 153, 106, 0.16), transparent 70%);
          filter: blur(20px);
        }
        .aud-card {
          position: relative;
          display: flex;
          flex-direction: column;
          border-radius: 20px;
          overflow: hidden;
          border: 0;
          -webkit-backdrop-filter: blur(22px) saturate(1.4);
          backdrop-filter: blur(22px) saturate(1.4);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.7),
            inset 0 0 0 1px rgba(255, 255, 255, 0.35),
            0 2px 6px rgba(15, 14, 13, 0.06),
            0 22px 44px -14px rgba(15, 14, 13, 0.26),
            0 48px 90px -36px rgba(15, 14, 13, 0.30);
          transition: transform 420ms var(--ease), box-shadow 420ms var(--ease);
        }
        /* Glass sheen across the top of each card */
        .aud-card::after {
          content: ""; position: absolute; inset: 0; z-index: 2; pointer-events: none; border-radius: inherit;
          background: linear-gradient(160deg, rgba(255, 255, 255, 0.28) 0%, rgba(255, 255, 255, 0.06) 22%, rgba(255, 255, 255, 0) 40%);
          box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.5);
        }
        .aud-card:hover {
          transform: translateY(-6px);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.7),
            inset 0 0 0 1px rgba(255, 255, 255, 0.35),
            0 4px 10px rgba(15, 14, 13, 0.08),
            0 32px 60px -16px rgba(15, 14, 13, 0.32),
            0 60px 110px -40px rgba(15, 14, 13, 0.34);
        }
        .aud-card.is-home {
          background: linear-gradient(160deg, rgba(255, 255, 255, 0.78) 0%, rgba(246, 241, 232, 0.62) 100%);
          color: var(--text);
        }
        .aud-card.is-trade {
          background: linear-gradient(160deg, rgba(42, 37, 31, 0.94) 0%, rgba(20, 18, 15, 0.97) 100%);
          color: var(--white);
          box-shadow:
            inset 0 1px 0 rgba(255, 255, 255, 0.16),
            inset 0 0 0 1px rgba(255, 255, 255, 0.07),
            0 2px 6px rgba(15, 14, 13, 0.08),
            0 22px 44px -14px rgba(15, 14, 13, 0.34),
            0 48px 90px -36px rgba(15, 14, 13, 0.36);
        }
        .aud-card.is-trade::after { background: linear-gradient(160deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.03) 22%, rgba(255, 255, 255, 0) 40%); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.18); }
        .aud-card > * { position: relative; z-index: 1; }
        .aud-photo {
          position: relative;
          aspect-ratio: 2.1 / 1;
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
          padding: 9px 16px;
          border-radius: 999px;
          background: rgba(15, 14, 13, 0.88);
          border: 1px solid rgba(184, 153, 106, 0.7);
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.3);
          color: var(--white);
          font-size: 13px;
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
          font-size: clamp(48px, 4.4vw, 64px);
          line-height: 1;
          color: var(--gold);
          text-shadow: 0 4px 24px rgba(0, 0, 0, 0.35);
        }
        .aud-body {
          display: flex;
          flex-direction: column;
          flex: 1;
          padding: clamp(20px, 2.2vw, 28px) clamp(20px, 2.2vw, 32px) clamp(22px, 2.4vw, 30px);
        }
        .aud-body h3 {
          font-family: var(--font-display);
          font-size: clamp(26px, 2.2vw, 32px);
          font-weight: 400;
          line-height: 1.08;
          margin: 0 0 10px;
        }
        .aud-body p {
          font-size: 15px;
          line-height: 1.65;
          font-weight: 300;
          margin: 0 0 16px;
          max-width: 60ch;
        }
        .is-home .aud-body h3 { color: var(--text); }
        .is-trade .aud-body h3 { color: var(--white); }
        .is-home .aud-body p { color: var(--text-dim); }
        .is-trade .aud-body p { color: var(--white-dim); }
        .aud-list {
          list-style: none;
          padding: 0;
          margin: 0 0 20px;
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .aud-list li {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 6px 10px;
          border-radius: 999px;
          font-size: 11.5px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          font-weight: 500;
        }
        .is-home .aud-list li { border: 1px solid rgba(15, 14, 13, 0.14); }
        .is-trade .aud-list li { border: 1px solid rgba(250, 250, 248, 0.16); }
        .aud-list .tick {
          color: var(--gold);
          font-family: var(--font-display);
          font-style: italic;
          font-size: 15px;
          letter-spacing: 0;
        }
        .aud-btn {
          margin-top: auto;
          width: fit-content;
          min-height: 46px;
        }
        .is-trade .aud-btn.btn-outline-gold { color: var(--gold); }
        .is-trade .aud-btn.btn-outline-gold:hover { color: #0f0e0d; }
        @media (max-width: 860px) {
          .aud-grid { grid-template-columns: 1fr; }
        }
        @media (max-width: 600px) {
          .aud { padding: 56px var(--pad); }
          .aud-btn { width: 100%; justify-content: center; }
          .aud-photo { aspect-ratio: 16 / 9; }
          .aud-list li { font-size: 12.5px; letter-spacing: 0.1em; }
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
            <img src="/homeowner-consultation.jpg" alt="A Heritage designer showing cabinet door samples to a couple" loading="lazy" decoding="async" style={{ objectPosition: "center 40%" }} />
            <span className="aud-kicker">Residential</span>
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
            <img src="/trade-walkthrough.jpg" alt="A Heritage team member walking a contractor through the showroom" loading="lazy" decoding="async" style={{ objectPosition: "center 30%" }} />
            <span className="aud-kicker">Trade Partner</span>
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
