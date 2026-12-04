"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Stops in the order a visitor walks through the showroom.
const STOPS = [
  { src: "/showroom-reception.jpg", name: "Reception & Lounge", note: "Start here. Settle in and meet your designer before you explore.", pos: "center" },
  { src: "/hero-showroom.jpg", name: "Showroom Floor", note: "Full kitchen builds from Lectus and Showplace, side by side.", pos: "center" },
  { src: "/showroom-lectus-kitchen.jpg", name: "Lectus Kitchen", note: "Sage slab-door uppers over dark wood-grain base cabinets.", pos: "center 60%" },
  { src: "/showroom-showplace-full.jpg", name: "Showplace Kitchen", note: "Light oak shaker cabinets, a black hood and a waterfall quartz island.", pos: "center 55%" },
  { src: "/showroom-walnut-bar.jpg", name: "KCD Cabinetry", note: "KCD walnut cabinetry with wine storage and brass fixtures.", pos: "center" },
  { src: "/showroom-rustic-oak.jpg", name: "Rustic Oak Kitchen", note: "Character oak with under-cabinet and toe-kick lighting.", pos: "center" },
  { src: "/showroom-vanity.jpg", name: "Bath Vanity", note: "A double vanity with a tall center tower and brass faucets.", pos: "center" },
  { src: "/showroom-showers.jpg", name: "Shower Displays", note: "Two walk-in showers side by side: brushed gold fixtures on stacked tile, and matte black on stone-look panels.", pos: "center 60%" },
  { src: "/showroom-shower-panels.jpg", name: "Shower Wall Panels", note: "Marble-look wall panels in Calacatta Golden Mist, Glacier Statuary, Quebec Onyx and more, shown around a tub and shower.", pos: "center 45%" },
  { src: "/showroom-quartz-samples.jpg", name: "Countertop Library", note: "Quartz samples from Caesarstone, Daltile ONE Quartz, Infinity StoneWorks and Cambria.", pos: "center 35%" },
  { src: "/showroom-door-samples.jpg", name: "Cabinet Door Wall", note: "Showplace door styles and finishes to compare in your hand.", pos: "center" },
  { src: "/showroom-hardware-wall.jpg", name: "Hardware Wall", note: "Jeffrey Alexander pulls and knobs in every finish.", pos: "center 30%" },
  { src: "/showroom-tile-flooring.jpg", name: "Tile & Flooring Wall", note: "MSI tile collections and Everlife luxury vinyl tile, displayed by the front windows.", pos: "center" },
  { src: "/showroom-flooring.jpg", name: "Flooring Samples", note: "Wayne Parc Reserve and Everlife flooring on display.", pos: "center" },
];

// How much page scroll each photo gets, as a share of the screen height.
const STEP_VH = 0.55;
// Share of each step the photo rests in the centre before the strip moves on.
const HOLD = 0.22;
// How quickly the strip catches up with the scroll position (lower = silkier).
const GLIDE = 0.045;

const pad = (n: number) => String(n).padStart(2, "0");
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export default function ShowroomWalkthrough() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0, 1, 2]));
  const scrollRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLOListElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const shadeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const barRef = useRef<HTMLSpanElement>(null);

  // Scrolling slides the photo strip sideways: the next photo glides in from the right
  // while the current one moves off to the left, like a gallery you drag, but on scroll.
  useEffect(() => {
    const wrap = scrollRef.current;
    const stage = stageRef.current;
    if (!wrap || !stage) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const last = STOPS.length - 1;
    let frame = 0;
    let shown = -1; // position currently drawn (in stops)
    let target = 0; // position the scroll asks for

    const readTarget = () => {
      const rect = wrap.getBoundingClientRect();
      const range = wrap.offsetHeight - window.innerHeight;
      const progress = range > 0 ? Math.min(1, Math.max(0, -rect.top / range)) : 0;
      const pos = progress * last;
      const i = Math.min(last, Math.floor(pos));
      const raw = i === last ? 0 : Math.min(1, Math.max(0, (pos - i - HOLD) / (1 - HOLD)));
      target = i + (reduce ? (raw > 0.5 ? 1 : 0) : ease(raw));

      // Start loading photos once the section is close.
      if (rect.top < window.innerHeight * 2) {
        setLoaded((prev) => {
          const want = [i - 1, i, i + 1, i + 2].filter((k) => k >= 0 && k <= last);
          if (want.every((k) => prev.has(k))) return prev;
          const out = new Set(prev);
          want.forEach((k) => out.add(k));
          return out;
        });
      }
    };

    const draw = (pos: number) => {
      const w = stage.clientWidth;
      const slideW = w * (w < 600 ? 0.84 : 0.76);
      const gap = Math.max(10, w * 0.018);
      const left = (w - slideW) / 2;
      slideRefs.current.forEach((el, k) => {
        if (!el) return;
        const d = k - pos;
        const far = Math.abs(d) > 1.6;
        el.style.visibility = far ? "hidden" : "visible";
        if (far) return;
        const near = Math.min(1, Math.abs(d));
        el.style.width = `${slideW}px`;
        el.style.transform = `translate3d(${left + d * (slideW + gap)}px,0,0)`;
        // Photos off to the side sit a little shorter, then open to full height in the centre.
        el.style.clipPath = `inset(${near * 7}% 0 ${near * 7}% 0 round 6px)`;
        const img = imgRefs.current[k];
        if (img) img.style.transform = `translate3d(${-d * slideW * 0.14}px,0,0)`;
        const shade = shadeRefs.current[k];
        if (shade) shade.style.opacity = String(near * 0.55);
      });
      const showing = Math.min(last, Math.max(0, Math.round(pos)));
      setCurrent((prev) => (prev === showing ? prev : showing));
      if (barRef.current) barRef.current.style.transform = `scaleX(${(pos + 1) / STOPS.length})`;
    };

    let lastTime = 0;
    const tick = (now?: number) => {
      frame = 0;
      // Same glide speed on 60Hz and 120Hz screens.
      const t = now ?? performance.now();
      const dt = lastTime ? Math.min(64, t - lastTime) : 16.7;
      lastTime = t;
      const k = 1 - Math.pow(1 - GLIDE, dt / 16.7);
      const next = shown < 0 || reduce ? target : shown + (target - shown) * k;
      shown = Math.abs(target - next) < 0.0005 ? target : next;
      draw(shown);
      if (shown !== target) frame = requestAnimationFrame(tick);
      else lastTime = 0;
    };

    const onScroll = () => {
      readTarget();
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onResize = () => { draw(shown < 0 ? target : shown); };

    readTarget();
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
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

  // Picking a stop scrolls the page to where that photo lies open.
  const goTo = useCallback((i: number) => {
    const wrap = scrollRef.current;
    if (!wrap) return;
    const n = Math.min(STOPS.length - 1, Math.max(0, i));
    const range = wrap.offsetHeight - window.innerHeight;
    const top = wrap.getBoundingClientRect().top + window.scrollY + (n / (STOPS.length - 1)) * range;
    setLoaded((prev) => new Set(prev).add(n).add(Math.min(STOPS.length - 1, n + 1)));
    window.scrollTo({ top: Math.round(top) + 1 });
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
          <div className="wt-stage is-slider" ref={stageRef}>
            {STOPS.map((s, i) => (
              <div
                key={s.src}
                ref={(el) => { slideRefs.current[i] = el; }}
                className="wt-slide"
                aria-hidden={i !== current}
                style={{ visibility: i <= 1 ? "visible" : "hidden" }}
              >
                {loaded.has(i) && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    ref={(el) => { imgRefs.current[i] = el; }}
                    src={s.src}
                    alt={`${s.name} in the Heritage Design Center showroom`}
                    decoding="async"
                    style={{ objectPosition: s.pos }}
                  />
                )}
                <div className="wt-shade" ref={(el) => { shadeRefs.current[i] = el; }} aria-hidden="true" />
              </div>
            ))}

            <div className="wt-caption" aria-live="polite">
              <span className="wt-count">Stop {pad(current + 1)} <span>/ {pad(STOPS.length)}</span></span>
              <span className="wt-name" key={`n${current}`}>{stop.name}</span>
              <span className="wt-note" key={`t${current}`}>{stop.note}</span>
            </div>

            <span className={`wt-hint${current === STOPS.length - 1 ? " is-hidden" : ""}`} aria-hidden="true">Scroll</span>

            <div className="wt-progress" aria-hidden="true">
              <span ref={barRef} style={{ transform: `scaleX(${1 / STOPS.length})` }} />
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
