"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SCHEDULE_URL = "https://10daykitchens.hbportal.co/public/69f4fca66910ddf27daf62b7";
const PHONE_URL = "tel:+13605573441";

// Full-screen rooms that stack on top of each other as you scroll.
const ROOMS = [
  { src: "/hero-showroom.jpg", label: "Showroom Floor", alt: "Lectus and Showplace kitchen displays on the Heritage showroom floor", pos: "center" },
  { src: "/showroom-lectus-kitchen.jpg", label: "Lectus Kitchen", alt: "Lectus Cabinetry kitchen display with sage upper cabinets", pos: "center 60%" },
  { src: "/showroom-showplace-full.jpg", label: "Showplace Kitchen", alt: "Showplace Cabinetry kitchen display with a waterfall island and gold bar stools", pos: "center 50%" },
  { src: "/showroom-walnut-bar.jpg", label: "KCD Cabinetry", alt: "KCD walnut cabinetry display with wine storage", pos: "center 55%" },
  { src: "/showroom-rustic-oak.jpg", label: "Rustic Oak Kitchen", alt: "Rustic oak cabinetry display with under-cabinet lighting", pos: "center 55%" },
  { src: "/showroom-bath-vanity.jpg", label: "Bath Vanity", alt: "Light oak double vanity with a tall center tower, brass hardware and gold mirrors in the Heritage showroom", pos: "center 60%" },
  { src: "/showroom-showers.jpg", label: "Shower Displays", alt: "Two glass walk-in shower displays, one with gold fixtures and one with matte black", pos: "center 62%" },
];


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

      // First room grows from an inset card to full-bleed as it scrolls in.
      const first = el.querySelector(".ss-room[data-index='0'] .ss-room-frame");
      if (first) {
        gsap.fromTo(first,
          { clipPath: "inset(6% 7% 6% 7% round 14px)" },
          { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none",
            scrollTrigger: { trigger: first, start: "top 95%", end: "top 10%", scrub: true } });
      }

      // As each photo slides up over the one before, the one underneath eases back:
      // a slow zoom and a gentle fade to dark, so the hand-off feels seamless.
      const rooms = Array.from(el.querySelectorAll<HTMLElement>(".ss-room"));
      rooms.slice(0, -1).forEach((room, i) => {
        const img = room.querySelector("img");
        if (!img) return;
        gsap.fromTo(img,
          { scale: 1, filter: "brightness(1)" },
          { scale: 1.08, filter: "brightness(0.45)", ease: "none",
            scrollTrigger: { trigger: rooms[i + 1], start: "top bottom", end: "top top", scrub: 0.6 } });
      });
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

      {/* Stacking rooms */}
      <div className="ss-stack" ref={stackRef}>
        {ROOMS.map(({ src, label, alt, pos }, i) => (
          <div key={src} className="ss-room" data-index={i} style={{ zIndex: i + 1 }}>
            <div className="ss-room-frame">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={alt} loading="lazy" decoding="async" style={{ objectPosition: pos }} />
              <div className="ss-room-label">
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
