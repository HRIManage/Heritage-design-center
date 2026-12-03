"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SCHEDULE_URL = "https://10daykitchens.hbportal.co/public/69f4fca66910ddf27daf62b7";
const PHONE_URL = "tel:+13605573441";

// Tight mosaic of showroom details (layout set per item in CSS via the `area` class).
const MOSAIC = [
  { src: "/showroom-showplace-kitchen.jpg", alt: "Showplace Cabinetry kitchen display with a waterfall island", area: "m-a", pos: "center" },
  { src: "/showroom-door-samples.jpg", alt: "Showplace Cabinetry door style and finish samples", area: "m-b", pos: "center top" },
  { src: "/showroom-hardware-wall.jpg", alt: "Jeffrey Alexander cabinet hardware display wall", area: "m-c", pos: "center" },
  { src: "/showroom-quartz-samples.jpg", alt: "Quartz countertop sample towers", area: "m-d", pos: "center 30%" },
  { src: "/showroom-reception.jpg", alt: "Heritage Design Center reception and lounge", area: "m-e", pos: "30% center" },
];

// Full-screen rooms that stack on top of each other as you scroll.
const ROOMS = [
  { src: "/hero-showroom.jpg", label: "Showroom Floor", alt: "Lectus and Showplace kitchen displays on the Heritage showroom floor", pos: "center" },
  { src: "/showroom-lectus-kitchen.jpg", label: "Lectus Kitchen", alt: "Lectus Cabinetry kitchen display with sage upper cabinets", pos: "center 60%" },
  { src: "/showroom-walnut-bar.jpg", label: "Walnut Bar", alt: "Walnut bar cabinetry display with wine storage", pos: "center 55%" },
  { src: "/showroom-rustic-oak.jpg", label: "Rustic Oak Kitchen", alt: "Rustic oak cabinetry display with under-cabinet lighting", pos: "center 55%" },
  { src: "/showroom-vanity.jpg", label: "Bath Vanity", alt: "Double bath vanity with brass fixtures", pos: "center 60%" },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function ShowroomExp() {
  const sectionRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // Track which room is on screen for the progress pill.
  useEffect(() => {
    const stack = stackRef.current;
    if (!stack) return;
    const panels = Array.from(stack.querySelectorAll<HTMLElement>(".ss-room"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    panels.forEach((p) => io.observe(p));
    return () => io.disconnect();
  }, []);

  // Reveal + scroll effects (desktop pointer devices only; touch and reduced-motion see everything static).
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (ScrollTrigger.isTouch === 1 || reduce) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(el.querySelectorAll(".ss-reveal"),
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.12,
          scrollTrigger: { trigger: el, start: "top 75%", once: true } });

      el.querySelectorAll(".ss-tile").forEach((tile, i) => {
        gsap.fromTo(tile,
          { clipPath: "inset(12% 0 0 0)", opacity: 0 },
          { clipPath: "inset(0% 0 0 0)", opacity: 1, duration: 1.1, ease: "power3.out", delay: (i % 3) * 0.08,
            scrollTrigger: { trigger: tile, start: "top 88%", once: true } });
        const img = tile.querySelector("img");
        if (img) {
          gsap.fromTo(img, { yPercent: -4 }, { yPercent: 4, ease: "none",
            scrollTrigger: { trigger: tile, start: "top bottom", end: "bottom top", scrub: true } });
        }
      });

      // First room grows from an inset card to full-bleed as it scrolls in.
      const first = el.querySelector(".ss-room[data-index='0'] .ss-room-frame");
      if (first) {
        gsap.fromTo(first,
          { clipPath: "inset(6% 7% 6% 7% round 14px)" },
          { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none",
            scrollTrigger: { trigger: first, start: "top 95%", end: "top 10%", scrub: true } });
      }
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="ss" id="destination" ref={sectionRef} aria-labelledby="ss-heading">
      {/* Intro */}
      <div className="ss-intro">
        <div className="ss-reveal">
          <span className="eyebrow">A Destination, Not an Errand</span>
          <h2 id="ss-heading">Visit <span style={{ whiteSpace: "nowrap" }}>the <em>Design Center.</em></span></h2>
          <p>
            An afternoon at Heritage is less showroom, more studio. Designers at your pace, materials in your hands, and the quiet room to decide with intention.
          </p>
          <div className="ss-btns">
            <a className="btn btn-outline-gold" href={SCHEDULE_URL} target="_blank" rel="noopener noreferrer">
              Schedule a Design Appointment
            </a>
            <a className="btn btn-solid pulse-shimmer-btn" href={PHONE_URL}>
              Call Us (360) 557-3441
            </a>
          </div>
        </div>
        <ul className="ss-features ss-reveal">
          {[
            "Curated Vignettes & Full Room Builds",
            "Hands-On Material Library",
            "One-on-One Designer Appointments",
            "Coffee & Considered Conversation",
          ].map((feat) => (
            <li key={feat}>
              <span className="tick" aria-hidden="true">✓</span>
              <span className="label">{feat}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Mosaic */}
      <div className="ss-mosaic">
        {MOSAIC.map(({ src, alt, area, pos }) => (
          <figure key={src} className={`ss-tile ${area}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt={alt} loading="lazy" decoding="async" style={{ objectPosition: pos }} />
          </figure>
        ))}
      </div>

      {/* Stacking rooms */}
      <div className="ss-stack" ref={stackRef}>
        {ROOMS.map(({ src, label, alt, pos }, i) => (
          <div key={src} className="ss-room" data-index={i} style={{ zIndex: i + 1 }}>
            <div className="ss-room-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={alt} loading="lazy" decoding="async" style={{ objectPosition: pos }} />
              <div className="ss-room-label">
                <span className="ss-room-count">{pad(i + 1)} / {pad(ROOMS.length)}</span>
                <span className="ss-room-name">{label}</span>
              </div>
            </div>
          </div>
        ))}
        <div className="ss-pill" aria-hidden="true">
          {ROOMS.map((r, i) => (
            <span key={r.src} className={i === active ? "is-active" : ""} />
          ))}
        </div>
      </div>
    </section>
  );
}
