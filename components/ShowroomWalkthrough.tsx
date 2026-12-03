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
  { src: "/showroom-quartz-samples.jpg", name: "Countertop Library", note: "Quartz samples from Caesarstone, Daltile ONE Quartz, Infinity StoneWorks and Cambria.", pos: "center 35%" },
  { src: "/showroom-door-samples.jpg", name: "Cabinet Door Wall", note: "Showplace door styles and finishes to compare in your hand.", pos: "center" },
  { src: "/showroom-hardware-wall.jpg", name: "Hardware Wall", note: "Jeffrey Alexander pulls and knobs in every finish.", pos: "center 30%" },
  { src: "/showroom-flooring.jpg", name: "Flooring Samples", note: "Wayne Parc Reserve and Everlife flooring on display.", pos: "center" },
];

const pad = (n: number) => String(n).padStart(2, "0");

export default function ShowroomWalkthrough() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0, 1]));
  const railRef = useRef<HTMLOListElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const touchX = useRef(0);

  const go = useCallback((n: number) => {
    const next = (n + STOPS.length) % STOPS.length;
    setCurrent(next);
    // Preload the photo after the one being shown.
    setLoaded((prev) => new Set(prev).add(next).add((next + 1) % STOPS.length));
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

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(current + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(current - 1); }
  };

  const toggleFullscreen = () => {
    const el = stageRef.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen();
    else el.requestFullscreen?.();
  };

  const stop = STOPS[current];

  return (
    <div className="wt" role="region" aria-roledescription="carousel" aria-label="Showroom walkthrough" onKeyDown={onKey}>
      <div
        className="wt-stage"
        ref={stageRef}
        onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          const d = touchX.current - e.changedTouches[0].clientX;
          if (Math.abs(d) > 40) go(current + (d > 0 ? 1 : -1));
        }}
      >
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

        <div className="wt-controls">
          <button className="wt-btn" onClick={() => go(current - 1)} aria-label="Previous stop">&#8592;</button>
          <button className="wt-btn wt-next" onClick={() => go(current + 1)} aria-label="Next stop">
            <span className="wt-next-label">{current === STOPS.length - 1 ? "Start over" : "Next stop"}</span> &#8594;
          </button>
          <button className="wt-btn wt-fs" onClick={toggleFullscreen} aria-label="View full screen">&#x26F6;</button>
        </div>

        <div className="wt-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${(current + 1) / STOPS.length})` }} />
        </div>
      </div>

      <ol className="wt-rail" ref={railRef}>
        {STOPS.map((s, i) => (
          <li key={s.src}>
            <button
              className={`wt-stop${i === current ? " is-active" : ""}${i < current ? " is-done" : ""}`}
              onClick={() => go(i)}
              aria-current={i === current ? "step" : undefined}
            >
              <span className="wt-stop-num">{pad(i + 1)}</span>
              <span className="wt-stop-name">{s.name}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
