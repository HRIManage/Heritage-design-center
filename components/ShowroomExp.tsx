"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SCHEDULE_URL = "https://10daykitchens.hbportal.co/public/69f4fca66910ddf27daf62b7";
const PHONE_URL = "tel:+13605573441";

const PHOTOS = [
  { src: "/showroom-showplace-kitchen.jpg", caption: "Showplace Kitchen", alt: "Showplace Cabinetry kitchen display in the Heritage Design Center showroom", pos: "center" },
  { src: "/showroom-lectus-kitchen.jpg", caption: "Lectus Kitchen", alt: "Lectus Cabinetry kitchen display with sage upper cabinets", pos: "28% center" },
  { src: "/showroom-walnut-bar.jpg", caption: "Walnut Bar", alt: "Walnut bar cabinetry display with wine storage", pos: "42% center" },
  { src: "/showroom-vanity.jpg", caption: "Bath Vanity", alt: "Double bath vanity with brass fixtures in the Heritage showroom", pos: "center" },
  { src: "/showroom-reception.jpg", caption: "Reception & Lounge", alt: "Heritage Design Center reception and lounge in Lacey, WA", pos: "18% center" },
  { src: "/showroom-quartz-samples.jpg", caption: "Quartz Library", alt: "Quartz countertop sample towers in the Heritage showroom", pos: "center" },
  { src: "/showroom-hardware-wall.jpg", caption: "Hardware Wall", alt: "Jeffrey Alexander cabinet hardware display wall", pos: "center" },
  { src: "/showroom-rustic-oak-tall.jpg", caption: "Rustic Oak Kitchen", alt: "Rustic oak cabinetry display with under-cabinet lighting", pos: "center" },
];
const SLIDE_MS = 5500;
const pad = (n: number) => String(n).padStart(2, "0");

export default function ShowroomExp() {
  const sectionRef = useRef<HTMLElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const touchStartX = useRef(0);

  const go = useCallback((n: number) => {
    setCurrent((n + PHOTOS.length) % PHOTOS.length);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Auto-advance; restarts whenever the photo changes, so a click gives a full interval.
  useEffect(() => {
    if (paused || reduceMotion) return;
    const t = setTimeout(() => setCurrent((c) => (c + 1) % PHOTOS.length), SLIDE_MS);
    return () => clearTimeout(t);
  }, [current, paused, reduceMotion]);

  // Keep the active thumbnail visible in the strip (phones scroll it sideways).
  useEffect(() => {
    const strip = thumbsRef.current;
    const thumb = strip?.children[current] as HTMLElement | undefined;
    if (!strip || !thumb) return;
    const left = thumb.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2;
    strip.scrollTo({ left, behavior: reduceMotion ? "auto" : "smooth" });
  }, [current, reduceMotion]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (ScrollTrigger.isTouch === 1) {
      gsap.set(el.querySelectorAll(".showroom-copy, .sg"), { opacity: 1, x: 0, clipPath: "none" });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelector(".showroom-copy"),
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 78%", once: true } }
      );
      gsap.fromTo(
        el.querySelector(".sg"),
        { clipPath: "inset(0 100% 0 0)", opacity: 0 },
        { clipPath: "inset(0 0% 0 0)", opacity: 1, duration: 1.2, ease: "power4.inOut",
          scrollTrigger: { trigger: el, start: "top 78%", once: true }, delay: 0.2 }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="showroom-exp" id="destination" ref={sectionRef}>
      <div className="showroom-inner">
        <div className="showroom-copy">
          <span className="eyebrow">A Destination, Not an Errand</span>
          <h2>Visit <span style={{ whiteSpace: "nowrap" }}>the <em>Design Center.</em></span></h2>
          <p>
            An afternoon at Heritage is less showroom, more studio. Designers at your pace, materials in your hands, and the quiet room to decide with intention.
          </p>
          <ul className="showroom-features">
            {[
              "Curated Vignettes & Full Room Builds",
              "Hands-On Material Library",
              "One-on-One Designer Appointments",
              "Coffee & Considered Conversation",
            ].map((feat) => (
              <li key={feat}>
                <span className="tick">✓</span>
                <span className="label">{feat}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-col sm:flex-row gap-4">
            <a className="btn btn-outline-gold w-full sm:w-auto justify-center" href={SCHEDULE_URL} target="_blank" rel="noopener noreferrer">
              Schedule a Design Appointment
            </a>
            <a className="btn btn-solid pulse-shimmer-btn w-full sm:w-auto justify-center" href={PHONE_URL}>
              Call Us (360) 557-3441
            </a>
          </div>
        </div>

        <div
          className="sg"
          role="region"
          aria-roledescription="carousel"
          aria-label="Showroom photos"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div
            className="sg-stage"
            onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              const diff = touchStartX.current - e.changedTouches[0].clientX;
              if (Math.abs(diff) > 40) go(current + (diff > 0 ? 1 : -1));
            }}
          >
            {PHOTOS.map(({ src, alt, pos }, i) => (
              <div key={src} className={`sg-slide${i === current ? " is-active" : ""}`} aria-hidden={i !== current}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={alt} loading={i === 0 ? "eager" : "lazy"} decoding="async" style={{ objectPosition: pos }} />
              </div>
            ))}

            <div className="sg-caption" aria-live="polite">
              <span className="sg-count">{pad(current + 1)} <span>/ {pad(PHOTOS.length)}</span></span>
              <span className="sg-title">{PHOTOS[current].caption}</span>
            </div>

            <div className="sg-arrows">
              <button className="sg-arrow" onClick={() => go(current - 1)} aria-label="Previous photo">&#8592;</button>
              <button className="sg-arrow" onClick={() => go(current + 1)} aria-label="Next photo">&#8594;</button>
            </div>

            {!reduceMotion && (
              <div className="sg-progress" aria-hidden="true">
                <span key={current} className={paused ? "is-paused" : ""} style={{ animationDuration: `${SLIDE_MS}ms` }} />
              </div>
            )}
          </div>

          <div className="sg-thumbs" ref={thumbsRef}>
            {PHOTOS.map(({ src, caption }, i) => (
              <button
                key={src}
                className={`sg-thumb${i === current ? " is-active" : ""}`}
                onClick={() => go(i)}
                aria-label={`Show photo ${i + 1}: ${caption}`}
                aria-current={i === current}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/thumbs${src}`} alt="" loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
