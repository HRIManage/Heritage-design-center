"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Floating photos around a centre photo; on scroll the side photos drift away
// and the centre photo grows to fill the screen.
const SIDES = [
  { src: "/showroom-lectus-kitchen.jpg", cls: "z-1", alt: "Lectus kitchen display with sage slab-door cabinets" },
  { src: "/showroom-walnut-detail.jpg", cls: "z-2", alt: "Walnut cabinetry with a brushed gold faucet and quartz counters" },
  { src: "/showroom-rustic-oak.jpg", cls: "z-3", alt: "Rustic oak kitchen display with warm under-cabinet lighting" },
  { src: "/showroom-showers.jpg", cls: "z-4", alt: "Two walk-in shower displays in brushed gold and matte black" },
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
      // Soft entrance: as the section rises out of the hero, the photos drift up
      // and fade in at slightly different speeds, so it slides in rather than pops.
      const enter = { trigger: wrap, start: "top bottom", end: "top top", scrub: 1 };
      gsap.fromTo(".zg-center", { y: 120, opacity: 0.35 }, { y: 0, opacity: 1, ease: "power2.out", scrollTrigger: enter });
      const rise: [string, number][] = [[".zg-side.z-1", 180], [".zg-side.z-2", 260], [".zg-side.z-3", 220], [".zg-side.z-4", 300]];
      rise.forEach(([sel, dist]) => {
        gsap.fromTo(sel, { y: dist, opacity: 0 }, { y: 0, opacity: 1, ease: "power2.out", scrollTrigger: enter });
      });

      const tl = gsap.timeline({
        scrollTrigger: { trigger: wrap, start: "top top", end: "bottom bottom", scrub: 1 },
      });
      tl.fromTo(".zg-center", { clipPath: "inset(24% 34% 18% 34% round 10px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power1.inOut", duration: 1 }, 0)
        .fromTo(".zg-center img", { scale: 1.1 }, { scale: 1, ease: "power1.inOut", duration: 1 }, 0)
        .fromTo(".zg-side.z-1", { xPercent: 0, yPercent: 0, opacity: 1 }, { xPercent: -140, yPercent: -40, opacity: 0, duration: 0.8, immediateRender: false }, 0)
        .fromTo(".zg-side.z-2", { xPercent: 0, yPercent: 0, opacity: 1 }, { xPercent: -120, yPercent: 50, opacity: 0, duration: 0.8, immediateRender: false }, 0)
        .fromTo(".zg-side.z-3", { xPercent: 0, yPercent: 0, opacity: 1 }, { xPercent: 140, yPercent: -40, opacity: 0, duration: 0.8, immediateRender: false }, 0)
        .fromTo(".zg-side.z-4", { xPercent: 0, yPercent: 0, opacity: 1 }, { xPercent: 120, yPercent: 50, opacity: 0, duration: 0.8, immediateRender: false }, 0)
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
            <img src={s.src} alt={s.alt} decoding="async" />
          </figure>
        ))}
        <figure className="zg-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/hero-showroom-floor.jpg" alt="Showplace and Lectus kitchen displays on the Heritage showroom floor, with a marble waterfall island and gold bar stools" loading="lazy" decoding="async" />
          <div className="zg-text">
            <span className="eyebrow">Inside the Showroom</span>
            <h2>A Space Built for <em>Discovery.</em></h2>
          </div>
        </figure>
      </div>
    </section>
  );
}
