"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Floating photos around a centre photo; on scroll the side photos drift away
// and the centre photo grows to fill the screen.
const SIDES = [
  { src: "/showroom-hardware-wall.jpg", cls: "z-1", alt: "Cabinet hardware display" },
  { src: "/showroom-walnut-bar.jpg", cls: "z-2", alt: "Walnut bar display" },
  { src: "/showroom-quartz-samples.jpg", cls: "z-3", alt: "Quartz sample towers" },
  { src: "/showroom-vanity.jpg", cls: "z-4", alt: "Bath vanity display" },
];

export default function ShowroomZoom() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [isStatic, setIsStatic] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (ScrollTrigger.isTouch === 1 || reduce) {
      setIsStatic(true);
      return;
    }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: wrap, start: "top top", end: "bottom bottom", scrub: 0.6 },
      });
      tl.fromTo(".zg-center", { clipPath: "inset(24% 34% 18% 34% round 10px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power1.inOut", duration: 1 }, 0)
        .fromTo(".zg-center img", { scale: 1.18 }, { scale: 1, ease: "power1.inOut", duration: 1 }, 0)
        .to(".zg-side.z-1", { xPercent: -140, yPercent: -40, opacity: 0, duration: 0.8 }, 0)
        .to(".zg-side.z-2", { xPercent: -120, yPercent: 50, opacity: 0, duration: 0.8 }, 0)
        .to(".zg-side.z-3", { xPercent: 140, yPercent: -40, opacity: 0, duration: 0.8 }, 0)
        .to(".zg-side.z-4", { xPercent: 120, yPercent: 50, opacity: 0, duration: 0.8 }, 0)
        .fromTo(".zg-text", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.3 }, 0.75);
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <section className={`zg${isStatic ? " is-static" : ""}`} ref={wrapRef} aria-label="Inside the showroom">
      <div className="zg-sticky">
        {SIDES.map((s) => (
          <figure key={s.src} className={`zg-side ${s.cls}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.src} alt={s.alt} loading="lazy" decoding="async" />
          </figure>
        ))}
        <figure className="zg-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/showroom-showplace-kitchen.jpg" alt="Showplace Cabinetry kitchen display with a waterfall quartz island" loading="lazy" decoding="async" />
          <div className="zg-text">
            <span className="eyebrow">Inside the Showroom</span>
            <h2>A Space Built for <em>Discovery.</em></h2>
          </div>
        </figure>
      </div>
    </section>
  );
}
