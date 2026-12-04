"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SCHEDULE = "https://10daykitchens.hbportal.co/public/69f4fca66910ddf27daf62b7";

const cards = [
  {
    category: "Cabinetry",
    description: "From stock to fully custom: plywood construction, soft-close hardware, and hundreds of door styles.",
    image: "/showroom-oak-cabinetry.jpg",
    pos: "66% 40%",
    bg: "#1c1812",
    light: true,
    href: "/showroom#cabinetry",
  },
  {
    category: "Countertops",
    description: "Quartz, marble, quartzite, granite, and butcher block from the industry's most trusted names.",
    image: "/showroom-cambria-island.jpg",
    pos: "38% 70%",
    bg: "#211d19",
    light: true,
    href: "/showroom#countertops",
  },
  {
    category: "Tile & Stone",
    description: "Floor, wall, backsplash, and shower tile in every style from classic subway to bold statement.",
    image: "/tile-blue-hd.jpg",
    pos: "62% 45%",
    bg: "#0d1a2e",
    light: true,
    href: "/showroom#tile",
  },
  {
    category: "Bath Collection",
    description: "Vanities, tubs, showers, and fixtures for a complete bathroom renovation.",
    image: "/showroom-bath-vanity.jpg",
    pos: "40% 55%",
    bg: "#2c1f16",
    light: true,
    href: "/showroom#bath",
  },
  {
    category: "Hardware & Fixtures",
    description: "Pulls, knobs, faucets, and lighting. The finishing details that define the design.",
    image: "/showroom-walnut-detail.jpg",
    pos: "62% 60%",
    bg: "#2a1f14",
    light: true,
    href: "/showroom#hardware",
  },
  {
    category: "Design Services",
    description: "Expert guidance from concept to installation. Our designers handle every detail.",
    image: "/design-consultation-render.jpg",
    pos: "58% 45%",
    bg: "#1a1f18",
    light: true,
    href: "/showroom",
  },
];

// To use real brand logos:
// 1. Save each brand's logo image to /public/assets/brands/ (e.g. msi.png, cambria.png)
// 2. Set the logo path below (e.g. "/assets/brands/msi.png")
// 3. Leave logo as null for brands where you don't have a file — they'll show as text
const brands: { label: string; logo: string | null }[] = [
  { label: "KCD Kitchen Cabinet Distributors", logo: "/kcd.png" },
  { label: "Lectus Cabinetry",                  logo: "/luctus.png" },
  { label: "Merit Cabinetry",                   logo: "/Merit logo.png" },
  { label: "Showplace Cabinetry",               logo: "/showplce logo.jpg" },
  { label: "MSI Surfaces",                      logo: "/MSI logo.png" },
  { label: "Cambria",                           logo: "/CAMBRIA logo.png" },
  { label: "Vicostone",                         logo: "/VICOSTONE logo.png" },
  { label: "Jaaron Wood Countertops",           logo: "/J-Aaron-Logo1.png" },
  { label: "Top Knobs",                         logo: null },
  { label: "Jeffrey Alexander Hardware",        logo: "/JEFFREY ALEXANDER logo.png" },
];

export default function CollectionsScroll() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const didDrag = useRef(false);

  // Mouse drag-to-scroll
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let startX = 0;
    let scrollLeft = 0;

    const onMouseDown = (e: MouseEvent) => {
      isDragging.current = true;
      didDrag.current = false;
      el.style.cursor = "grabbing";
      startX = e.pageX - el.offsetLeft;
      scrollLeft = el.scrollLeft;
    };
    const onMouseLeave = () => { isDragging.current = false; el.style.cursor = "grab"; };
    const onMouseUp = () => { isDragging.current = false; el.style.cursor = "grab"; };
    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      e.preventDefault();
      const x = e.pageX - el.offsetLeft;
      const walk = (x - startX) * 1.4;
      if (Math.abs(walk) > 5) didDrag.current = true;
      el.scrollLeft = scrollLeft - walk;
    };

    el.addEventListener("mousedown", onMouseDown);
    el.addEventListener("mouseleave", onMouseLeave);
    el.addEventListener("mouseup", onMouseUp);
    el.addEventListener("mousemove", onMouseMove);
    return () => {
      el.removeEventListener("mousedown", onMouseDown);
      el.removeEventListener("mouseleave", onMouseLeave);
      el.removeEventListener("mouseup", onMouseUp);
      el.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  // GSAP scroll entrance
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cscroll-head",
        { y: 28, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 80%", once: true },
        }
      );
      gsap.fromTo(
        ".cscroll-card",
        { y: 48, opacity: 0 },
        {
          y: 0, opacity: 1, stagger: 0.09, duration: 0.85, ease: "power3.out", delay: 0.18,
          scrollTrigger: { trigger: el, start: "top 78%", once: true },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[var(--bg)] border-b border-[var(--gold-border)] overflow-hidden">

      {/* Heading row */}
      <div className="cscroll-head max-w-[var(--max)] mx-auto px-[var(--pad)] pt-12 md:pt-14 pb-6 md:pb-8 flex items-end justify-between gap-6 flex-wrap">
        <div>
          <span className="eyebrow block mb-4">What We Offer</span>
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px, 3.6vw, 48px)",
              fontWeight: 500,
              lineHeight: 1.12,
              color: "var(--text)",
              margin: 0,
              maxWidth: "22ch",
            }}
          >
            Every material, every detail —{" "}
            <em style={{ fontStyle: "italic", color: "var(--gold-deep)", fontWeight: 400 }}>
              all under one roof.
            </em>
          </h2>
        </div>
        <a href="/showroom#collections" className="link-arrow shrink-0 hidden md:flex items-center gap-3">
          Explore All Collections <span className="arrow">→</span>
        </a>
      </div>

      <style>{`
        .cscroll-track .cscroll-card {
          width: 100% !important;
          max-width: none !important;
          aspect-ratio: auto !important;
          flex: 1 1 0% !important;
          transition: flex-grow 750ms cubic-bezier(0.16, 1, 0.3, 1) !important;
        }
        .cscroll-glass {
          background: linear-gradient(135deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.08) 100%);
          -webkit-backdrop-filter: blur(14px) saturate(160%);
          backdrop-filter: blur(14px) saturate(160%);
          border: 1px solid rgba(255,255,255,0.38);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.45), inset 0 -1px 0 rgba(255,255,255,0.08), 0 8px 28px rgba(0,0,0,0.22);
          border-radius: 14px;
          color: #fff;
          text-shadow: 0 1px 8px rgba(0,0,0,0.35);
        }
        .cscroll-desc { background: linear-gradient(135deg, rgba(20,18,15,0.42) 0%, rgba(20,18,15,0.22) 100%), linear-gradient(135deg, rgba(255,255,255,0.18), rgba(255,255,255,0.04)); }
        .cscroll-label { border-radius: 999px; }
        .cscroll-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--gold); box-shadow: 0 0 10px rgba(184, 153, 106,0.9); }
        .cscroll-card:hover .cscroll-label { border-color: rgba(212, 186, 140,0.75); }
        .cscroll-sheen {
          background:
            linear-gradient(125deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.04) 28%, rgba(255,255,255,0) 45%),
            linear-gradient(to top, rgba(10,9,8,0.28) 0%, rgba(10,9,8,0) 35%);
          transition: opacity 0.5s ease;
        }
        .cscroll-card:hover .cscroll-sheen { opacity: 0.6; }
        @supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
          .cscroll-glass { background: rgba(20,18,15,0.62); }
        }
        .cx-card {
          border-radius: 16px; isolation: isolate;
          box-shadow: 0 2px 4px rgba(15,14,13,0.06), 0 16px 32px -10px rgba(15,14,13,0.30), 0 34px 60px -24px rgba(15,14,13,0.28);
          transition: box-shadow 0.6s ease, flex-grow 0.7s cubic-bezier(0.16,1,0.3,1);
        }
        /* Liquid-glass rim and sheen over the photo */
        .cx-card::after {
          content: ""; position: absolute; inset: 0; z-index: 3; pointer-events: none; border-radius: inherit;
          background: linear-gradient(155deg, rgba(255,255,255,0.24) 0%, rgba(255,255,255,0.07) 26%, rgba(255,255,255,0) 46%);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.55), inset 0 0 0 1px rgba(255,255,255,0.16), inset 0 -24px 40px -24px rgba(0,0,0,0.35);
        }
        .cx-card:hover { box-shadow: 0 4px 8px rgba(15,14,13,0.08), 0 24px 44px -12px rgba(15,14,13,0.38), 0 44px 80px -28px rgba(15,14,13,0.32); }
        .cx-img {
          position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 0;
          transform: scale(1.02);
          transition: filter 0.9s cubic-bezier(0.16,1,0.3,1), transform 1.2s cubic-bezier(0.16,1,0.3,1);
        }
        .cx-shade {
          position: absolute; inset: 0; z-index: 1; pointer-events: none;
          background: linear-gradient(to top, rgba(10,9,8,0.72) 0%, rgba(10,9,8,0.26) 44%, rgba(10,9,8,0.12) 100%);
          transition: background 0.7s ease;
        }
        .cx-body {
          position: absolute; left: 0; right: 0; bottom: 0; z-index: 2;
          padding: clamp(18px, 1.8vw, 26px); color: #fff;
          display: flex; flex-direction: column; align-items: flex-start;
          transition: opacity 0.35s ease, transform 0.5s cubic-bezier(0.16,1,0.3,1);
        }
        .cx-title {
          font-family: var(--font-display); font-weight: 500; font-size: clamp(17px, 1.35vw, 21px);
          letter-spacing: 0.06em; line-height: 1.2; margin: 0; color: #fff; text-shadow: 0 2px 14px rgba(0,0,0,0.4);
        }
        .cx-rule { display: block; width: 28px; height: 1px; background: var(--gold); margin: 12px 0 0; }

        /* Solid panel: hidden below the card, slides up on hover */
        .cx-panel {
          position: absolute; left: 12px; right: 12px; bottom: 12px; z-index: 4;
          background: #f7f3ec; color: var(--text); border-radius: 12px; overflow: hidden;
          box-shadow: 0 -1px 0 rgba(255,255,255,0.6) inset, 0 18px 40px -16px rgba(0,0,0,0.55);
          transform: translateY(calc(100% + 16px));
          transition: transform 0.75s cubic-bezier(0.16,1,0.3,1);
        }
        .cx-panel::before {
          content: ""; position: absolute; left: 0; right: 0; top: 0; height: 2px;
          background: linear-gradient(90deg, var(--gold-deep), var(--gold), #d4ba8c);
        }
        .cx-panel-inner { padding: clamp(20px, 1.9vw, 28px); }
        /* Text keeps its width while the card widens, so it never reflows mid-slide */
        @media (min-width: 1200px) { .cx-panel-inner { width: 380px; max-width: none; } }
        .cx-ptitle {
          font-family: var(--font-display); font-weight: 500; font-size: clamp(19px, 1.5vw, 24px);
          letter-spacing: 0.04em; line-height: 1.2; margin: 0; color: var(--text);
        }
        .cx-prule { display: block; width: 0; height: 1px; background: var(--gold); margin: 14px 0 0; transition: width 0.8s 0.25s cubic-bezier(0.16,1,0.3,1); }
        .cx-desc, .cx-more {
          opacity: 0; transform: translateY(14px);
          transition: opacity 0.5s ease, transform 0.7s cubic-bezier(0.16,1,0.3,1);
        }
        .cx-desc { font-size: 15.5px; line-height: 1.65; color: var(--text-mid); max-width: 36ch; margin: 14px 0 0; }
        .cx-more { display: inline-flex; gap: 8px; margin-top: 16px; font-size: 12.5px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--gold-deep); font-weight: 600; }
        .cx-more span { transition: transform 0.4s ease; }

        .cx-card:hover .cx-img, .cx-card:focus-visible .cx-img { transform: scale(1.06); }
        .cx-card:hover .cx-shade, .cx-card:focus-visible .cx-shade {
          background: linear-gradient(to top, rgba(10,9,8,0.35) 0%, rgba(10,9,8,0.08) 55%, rgba(10,9,8,0) 100%);
        }
        .cx-card:hover .cx-body, .cx-card:focus-visible .cx-body { opacity: 0; transform: translateY(-10px); }
        .cx-card:hover .cx-panel, .cx-card:focus-visible .cx-panel { transform: none; transition-delay: 0.08s; }
        .cx-card:hover .cx-prule, .cx-card:focus-visible .cx-prule { width: 56px; }
        .cx-card:hover .cx-desc, .cx-card:focus-visible .cx-desc { opacity: 1; transform: none; transition-delay: 0.28s; }
        .cx-card:hover .cx-more, .cx-card:focus-visible .cx-more { opacity: 1; transform: none; transition-delay: 0.36s; }
        .cx-card:hover .cx-more span { transform: translateX(4px); }
        @media (hover: hover) {
          .cscroll-track:hover .cx-card:not(:hover) .cx-body { padding: 16px; }
          .cscroll-track:hover .cx-card:not(:hover) .cx-title { font-size: 14px; letter-spacing: 0.02em; }
        }
        .cx-card:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }
        /* Phones and tablets: no hover, so the panel simply sits at the bottom */
        @media (hover: none) {
          .cx-img { transform: none; }
          .cx-body { display: none; }
          .cx-shade { background: linear-gradient(to top, rgba(10,9,8,0.3) 0%, rgba(10,9,8,0) 60%); }
          .cx-panel { transform: none; }
          .cx-prule { width: 40px; }
          .cx-desc { opacity: 1; transform: none; font-size: 14.5px; margin-top: 10px; }
          .cx-more { display: none; }
          .cx-panel-inner { padding: 16px 18px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .cx-img, .cx-desc, .cx-more, .cx-prule, .cx-panel, .cx-body { transition: none; }
        }
        @media (max-width: 767px) {
          .cscroll-track .cscroll-card { flex: none !important; height: 320px !important; }
        }
        @media (min-width: 768px) {
          .cscroll-track .cscroll-card {
            height: 440px !important;
          }
          .cscroll-track .cscroll-card:hover {
            flex-grow: 3.5 !important;
          }
        }
      `}</style>

      {/* Scrollable cards transformed to accordion */}
      <div
        ref={trackRef}
        className="cscroll-track flex flex-col md:flex-row gap-3 w-full max-w-[var(--max)] mx-auto px-[var(--pad)] pb-16 pt-2 select-none"
        style={{ cursor: "default" }}
      >
        {cards.map((card, i) => (
          <div
            key={card.category}
            className="cscroll-card cx-card relative overflow-hidden group h-[260px] md:h-[440px]"
            style={{ background: card.bg, cursor: "pointer" }}
            onClick={() => { window.location.href = card.href; }}
            role="link"
            tabIndex={0}
            aria-label={`${card.category}: ${card.description}`}
            onKeyDown={(e) => { if (e.key === "Enter") window.location.href = card.href; }}
          >
            {/* Photo: soft and muted at rest, crisp on hover */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={card.image} alt="" draggable={false} loading="lazy" decoding="async" className="cx-img" style={{ objectPosition: card.pos }} />
            <div className="cx-shade" aria-hidden="true" />

            {/* At rest: the name over the photo */}
            <div className="cx-body" aria-hidden="true">
              <span className="cx-title">{card.category}</span>
              <span className="cx-rule" />
            </div>

            {/* On hover: a solid panel slides up from the bottom */}
            <div className="cx-panel">
              <div className="cx-panel-inner">
                <h3 className="cx-ptitle">{card.category}</h3>
                <span className="cx-prule" aria-hidden="true" />
                <p className="cx-desc">{card.description}</p>
                <span className="cx-more">Explore <span aria-hidden="true">→</span></span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Brand marquee */}
      <div className="border-t border-[var(--gold-border)] overflow-hidden">
        <div className="marquee-section" style={{ padding: "64px 0 72px" }}>

          {/* Decorated heading */}
          <div className="flex items-center justify-center gap-5 mb-3 px-[var(--pad)]">
            <div className="h-px flex-1 max-w-[100px] bg-[var(--gold-border)]" />
            <div className="h-[5px] w-[5px] rounded-full bg-[var(--gold)] opacity-80" />
            <span style={{ fontFamily: "var(--font-body)", fontSize: "13px", letterSpacing: "0.26em", textTransform: "uppercase", color: "var(--gold)", fontWeight: 600 }}>Our Trusted Partners</span>
            <div className="h-[5px] w-[5px] rounded-full bg-[var(--gold)] opacity-80" />
            <div className="h-px flex-1 max-w-[100px] bg-[var(--gold-border)]" />
          </div>
          <p className="text-center font-body text-[15px] text-[var(--text-dim)] tracking-[0.06em] mb-12">
            Curated brands we stand behind, on display in our showroom.
          </p>

          <div className="marquee-row" style={{ marginBottom: 0 }}>
            <div className="marquee-track">
              {(() => {
                const logoBrands = brands.filter((b) => b.logo !== null);
                return [...logoBrands, ...logoBrands, ...logoBrands].map((b, i) => (
                  <div key={i} className="brand-logo-wrap">
                    <img src={b.logo!} alt={b.label} className="brand-logo-img" draggable={false} loading="lazy" decoding="async" />
                  </div>
                ));
              })()}
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}
