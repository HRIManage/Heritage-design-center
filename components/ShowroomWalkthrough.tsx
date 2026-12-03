"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Stops in the order a visitor walks through the showroom.
const STOPS = [
  { src: "/showroom-reception.jpg", name: "Reception & Lounge", note: "Start here. Settle in and meet your designer before you explore.", pos: "center" },
  { src: "/hero-showroom.jpg", name: "Showroom Floor", note: "Full kitchen builds from Lectus and Showplace, side by side.", pos: "center" },
  { src: "/showroom-lectus-kitchen.jpg", name: "Lectus Kitchen", note: "Sage slab-door uppers over dark wood-grain base cabinets.", pos: "center 60%" },
  { src: "/showroom-showplace-kitchen.jpg", name: "Showplace Kitchen", note: "Light oak shaker cabinets, a black hood and a waterfall quartz island.", pos: "center 65%" },
  { src: "/showroom-walnut-bar.jpg", name: "Walnut Bar", note: "Walnut cabinetry with wine storage and brass fixtures.", pos: "center" },
  { src: "/showroom-rustic-oak.jpg", name: "Rustic Oak Kitchen", note: "Character oak with under-cabinet and toe-kick lighting.", pos: "center" },
  { src: "/showroom-vanity.jpg", name: "Bath Vanity", note: "A double vanity with a tall center tower and brass faucets.", pos: "center" },
  { src: "/showroom-showers.jpg", name: "Shower Displays", note: "Two walk-in showers side by side: brushed gold fixtures on stacked tile, and matte black on stone-look panels.", pos: "center 60%" },
  { src: "/showroom-shower-panels.jpg", name: "Shower Wall Panels", note: "Marble-look wall panels in Calacatta Golden Mist, Glacier Statuary, Quebec Onyx and more, shown around a tub and shower.", pos: "center 45%" },
  { src: "/showroom-quartz-samples.jpg", name: "Countertop Library", note: "Quartz samples from Caesarstone, Daltile ONE Quartz, Infinity StoneWorks and Cambria.", pos: "center 35%" },
  { src: "/showroom-door-samples.jpg", name: "Cabinet Door Wall", note: "Showplace door styles and finishes to compare in your hand.", pos: "center" },
  { src: "/showroom-hardware-wall.jpg", name: "Hardware Wall", note: "Jeffrey Alexander pulls and knobs in every finish.", pos: "center 30%" },
  { src: "/showroom-flooring.jpg", name: "Flooring Samples", note: "Wayne Parc Reserve and Everlife flooring on display.", pos: "center" },
];

// How much page scroll each stop gets, as a share of the screen height.
const STEP_VH = 0.6;

const pad = (n: number) => String(n).padStart(2, "0");

export default function ShowroomWalkthrough() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0, 1]));
  const scrollRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLOListElement>(null);

  // The photo changes as the page scrolls through the pinned section.
  useEffect(() => {
    const wrap = scrollRef.current;
    if (!wrap) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = wrap.getBoundingClientRect();
      const range = wrap.offsetHeight - window.innerHeight;
      const progress = range > 0 ? Math.min(1, Math.max(0, -rect.top / range)) : 0;
      const next = Math.min(STOPS.length - 1, Math.floor(progress * STOPS.length));
      setCurrent((prev) => (prev === next ? prev : next));
      // Start loading photos once the section is close.
      if (rect.top < window.innerHeight * 2) {
        setLoaded((prev) => {
          const want = [next - 1, next, next + 1, next + 2].filter((i) => i >= 0 && i < STOPS.length);
          if (want.every((i) => prev.has(i))) return prev;
          const out = new Set(prev);
          want.forEach((i) => out.add(i));
          return out;
        });
      }
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  // Keep the active stop visible in the rail.
  useEffect(() => {
    const rail = railRef.current;
    const item = rail?.children[current] as HTMLElement | undefined;
    if (!rail || !item) return;
    if (rail.scrollWidth > rail.clientWidth) {
      rail.scrollTo({ left: item.offsetLeft - (rail.clientWidth - item.clientWidth) / 2, behavior: "smooth" });
    } else if (rail.scrollHeight > rail.clientHeight) {
      rail.scrollTo({ top: item.offsetTop - (rail.clientHeight - item.clientHeight) / 2, behavior: "smooth" });
    }
  }, [current]);

  // Picking a stop scrolls the page to that stop.
  const goTo = useCallback((i: number) => {
    const wrap = scrollRef.current;
    if (!wrap) return;
    const n = Math.min(STOPS.length - 1, Math.max(0, i));
    const range = wrap.offsetHeight - window.innerHeight;
    const top = wrap.getBoundingClientRect().top + window.scrollY + ((n + 0.5) / STOPS.length) * range;
    setLoaded((prev) => new Set(prev).add(n));
    window.scrollTo({ top: Math.round(top) });
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); goTo(current + 1); }
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); goTo(current - 1); }
  };

  const stop = STOPS[current];

  return (
    <div
      className="wt-scroll"
      ref={scrollRef}
      style={{ height: `calc(100svh + ${Math.round((STOPS.length - 1) * STEP_VH * 100)}svh)` }}
    >
      <div className="wt-pin">
        <div className="wt" role="region" aria-roledescription="carousel" aria-label="Showroom walkthrough" onKeyDown={onKey}>
          <div className="wt-stage">
            {STOPS.map((s, i) => (
              <div key={s.src} className={`wt-slide${i === current ? " is-active" : ""}`} aria-hidden={i !== current}>
                {loaded.has(i) && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={s.src} alt={`${s.name} in the Heritage Design Center showroom`} decoding="async" style={{ objectPosition: s.pos }} />
                )}
              </div>
            ))}

            <div className="wt-caption" aria-live="polite">
              <span className="wt-count">Stop {pad(current + 1)} <span>/ {pad(STOPS.length)}</span></span>
              <span className="wt-name">{stop.name}</span>
              <span className="wt-note">{stop.note}</span>
            </div>

            <span className={`wt-hint${current === STOPS.length - 1 ? " is-hidden" : ""}`} aria-hidden="true">Scroll</span>

            <div className="wt-progress" aria-hidden="true">
              <span style={{ transform: `scaleX(${(current + 1) / STOPS.length})` }} />
            </div>
          </div>

          <ol className="wt-rail" ref={railRef}>
            {STOPS.map((s, i) => (
              <li key={s.src}>
                <button
                  className={`wt-stop${i === current ? " is-active" : ""}${i < current ? " is-done" : ""}`}
                  onClick={() => goTo(i)}
                  aria-current={i === current ? "step" : undefined}
                >
                  <span className="wt-stop-num">{pad(i + 1)}</span>
                  <span className="wt-stop-name">{s.name}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
