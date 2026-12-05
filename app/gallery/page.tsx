"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import NavBar from "@/components/NavBar";
import SiteFooter from "@/components/SiteFooter";
import SanityLandingContent from "@/components/SanityLandingContent";
import { fetchSanity } from "@/src/sanity/client";
import { getLandingPageParams, landingPageBySlugQuery } from "@/src/sanity/queries";
import { mapLandingPageToComponentProps } from "@/src/sanity/contentMapper";
import { portableTextToPlainText } from "@/src/sanity/plainText";

gsap.registerPlugin(ScrollTrigger);

const SCHEDULE_URL = "https://10daykitchens.hbportal.co/public/69f4fca66910ddf27daf62b7";

type Filter = "all" | "kitchen" | "bath" | "showroom";
type Tag = Exclude<Filter, "all">;

// Finished projects plus the displays we designed and built in our Lacey showroom.
// Product, sample and people photos are left out on purpose.
const projects: { title: string; src: string; tags: Tag[]; place?: string }[] = [
  { title: "Transitional White Kitchen", src: "/project-university-place.jpg", tags: ["kitchen"] },
  { title: "White Shaker Galley", src: "/gallery-white-shaker-galley.jpg", tags: ["kitchen"] },
  { title: "Navy & Quartz Island Kitchen", src: "/project-navy-island-kitchen.jpg", tags: ["kitchen"] },
  { title: "Showroom Exterior", src: "/showroom-exterior.jpg", tags: ["showroom"], place: "8695 Martin Way E, Lacey" },
  { title: "Brass & Cream Primary Bath", src: "/gallery-brass-cream-bath.jpg", tags: ["bath"] },
  { title: "Dark Marble Retreat", src: "/gallery-luxury-bath.jpg", tags: ["bath"] },
  { title: "Soft Cream Kitchen", src: "/gallery-soft-cream-kitchen.jpg", tags: ["kitchen"] },
  { title: "Hex Tile Bath", src: "/project-hex-tile-bath.jpg", tags: ["bath"] },
  { title: "Showplace Kitchen", src: "/showroom-showplace-full.jpg", tags: ["kitchen", "showroom"] },
  { title: "Bright White Kitchen", src: "/gallery-bright-white-kitchen.jpg", tags: ["kitchen"] },
  { title: "Pull-Out Pot Drawers", src: "/project-pullout-drawers.jpg", tags: ["kitchen"] },
  { title: "Slab Backsplash Kitchen", src: "/gallery-quartz-backsplash.jpg", tags: ["kitchen"] },
  { title: "Graphite & Marble Kitchen", src: "/gallery-graphite-marble-kitchen.jpg", tags: ["kitchen"] },
  { title: "Honey Oak Kitchen", src: "/project-honey-oak-waterfall.jpg", tags: ["kitchen"] },
  { title: "Shower Displays", src: "/showroom-showers.jpg", tags: ["bath", "showroom"] },
  { title: "Natural Oak Island Kitchen", src: "/gallery-oak-island-kitchen.jpg", tags: ["kitchen"] },
  { title: "Contemporary Island", src: "/project-forest-kitchen.jpg", tags: ["kitchen"] },
  { title: "Navy Shaker Kitchen", src: "/gallery-navy-shaker-kitchen.jpg", tags: ["kitchen"] },
  { title: "Cherry Shaker Kitchen", src: "/project-cherry-slab-kitchen.jpg", tags: ["kitchen"] },
  { title: "Lectus Kitchen", src: "/showroom-lectus-kitchen.jpg", tags: ["kitchen", "showroom"] },
  { title: "Terrazzo & Subway Bath", src: "/gallery-terrazzo-bath.jpg", tags: ["bath"] },
  { title: "Spa Master Bath", src: "/gallery-essential-white-bath.jpg", tags: ["bath"] },
  { title: "Waterfall Quartz Island", src: "/gallery-waterfall-quartz-island.jpg", tags: ["kitchen"] },
  { title: "Skylight Kitchen", src: "/project-greige-peninsula.jpg", tags: ["kitchen"] },
  { title: "Reception & Lounge", src: "/showroom-reception.jpg", tags: ["showroom"] },
  { title: "Sage Tile Double Vanity", src: "/gallery-sage-tile-vanity.jpg", tags: ["bath"] },
  { title: "Modern Open Kitchen", src: "/gallery-whistler-frost.jpg", tags: ["kitchen"] },
  { title: "Warm Oak Primary Bath", src: "/gallery-warm-oak-bath.jpg", tags: ["bath"] },
  { title: "Rustic Oak Kitchen", src: "/showroom-rustic-oak-tall.jpg", tags: ["kitchen", "showroom"] },
  { title: "Blue Beadboard Kitchen", src: "/gallery-blue-beadboard-kitchen.jpg", tags: ["kitchen"] },
  { title: "Classic White Kitchen", src: "/project-white-black-granite.jpg", tags: ["kitchen"] },
  { title: "Waterfall Island", src: "/showroom-waterfall-island.jpg", tags: ["kitchen", "showroom"] },
  { title: "Loft Oak Kitchen", src: "/gallery-loft-oak-kitchen.jpg", tags: ["kitchen"] },
  { title: "Skylight Peninsula", src: "/project-skylight-kitchen-wide.jpg", tags: ["kitchen"] },
  { title: "Wet Room Suite", src: "/gallery-oslo-white-bath.jpg", tags: ["bath"] },
  { title: "White Oak Farmhouse Kitchen", src: "/gallery-white-oak-farmhouse.jpg", tags: ["kitchen"] },
  { title: "Soft Grey Kitchen", src: "/project-grey-shaker-island.jpg", tags: ["kitchen"] },
  { title: "KCD Walnut Bar", src: "/showroom-walnut-bar.jpg", tags: ["kitchen", "showroom"] },
  { title: "Marble Spa Bath", src: "/gallery-marble-spa-bath.jpg", tags: ["bath"] },
  { title: "Craftsman Transitional", src: "/project-midnight-blue.jpg", tags: ["kitchen"] },
  { title: "Butcher Block Kitchen", src: "/gallery-butcher-block-kitchen.jpg", tags: ["kitchen"] },
  { title: "White & Granite Island", src: "/project-white-granite-island.jpg", tags: ["kitchen"] },
  { title: "Double Vanity", src: "/showroom-bath-vanity.jpg", tags: ["bath", "showroom"] },
  { title: "Classic Subway Backsplash", src: "/gallery-classic-subway-kitchen.jpg", tags: ["kitchen"] },
  { title: "White & Charcoal Kitchen", src: "/project-white-dark-island.jpg", tags: ["kitchen"] },
  { title: "Showroom Floor", src: "/hero-showroom.jpg", tags: ["showroom"] },
  { title: "Walnut & Brass Detail", src: "/showroom-walnut-detail.jpg", tags: ["kitchen", "showroom"] },
  { title: "Transitional Chef Kitchen", src: "/project-coastal-calm.jpg", tags: ["kitchen"] },
  { title: "Shower Wall Panels", src: "/showroom-shower-panels.jpg", tags: ["bath", "showroom"] },
  { title: "Cambria Island Display", src: "/showroom-cambria-island.jpg", tags: ["kitchen", "showroom"] },
  { title: "Lectus Detail", src: "/showroom-lectus-detail.jpg", tags: ["kitchen", "showroom"] },
];

const TAG_LABEL: Record<Tag, string> = { kitchen: "Kitchen", bath: "Bath", showroom: "Showroom" };
const FILTER_LABEL: Record<Filter, string> = { all: "All", kitchen: "Kitchens", bath: "Baths", showroom: "Showroom" };
const FILTERS: Filter[] = ["all", "kitchen", "bath", "showroom"];

export default function GalleryPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<Filter>("all");
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const [cmsLanding, setCmsLanding] = useState<ReturnType<typeof mapLandingPageToComponentProps> | null>(null);

  const visible = filter === "all" ? projects : projects.filter((p) => p.tags.includes(filter));
  const countFor = (f: Filter) => (f === "all" ? projects.length : projects.filter((p) => p.tags.includes(f)).length);
  const primaryTag = (tags: Tag[]) => (filter !== "all" && tags.includes(filter as Tag) ? (filter as Tag) : tags[0]);

  const openAt = (i: number, el: HTMLElement) => { lastFocus.current = el; setOpen(i); };
  const close = () => { setOpen(null); lastFocus.current?.focus(); };
  const step = (d: number) => setOpen((i) => (i === null ? i : (i + d + visible.length) % visible.length));

  // Viewer: keyboard controls, focus on open, and no page scroll behind it.
  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => { root.style.overflow = prev; window.removeEventListener("keydown", onKey); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open === null]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        gsap.fromTo(
          heroRef.current.querySelectorAll(".h-item"),
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.13, duration: 1, ease: "power3.out", delay: 0.3 }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    let isMounted = true;

    const loadCms = async () => {
      try {
        const landingData = await fetchSanity(landingPageBySlugQuery, getLandingPageParams("gallery"));
        if (!isMounted) return;
        setCmsLanding(landingData ? mapLandingPageToComponentProps(landingData) : null);
      } catch {
        if (isMounted) {
          setCmsLanding(null);
        }
      }
    };

    loadCms();
    return () => {
      isMounted = false;
    };
  }, []);

  const heroTitle = cmsLanding?.hero?.title || "";
  const heroSubtitle = cmsLanding?.bodyText
    ? portableTextToPlainText(cmsLanding.bodyText).slice(0, 220)
    : "";
  const heroBackground = "/Gemini_Generated_Image_qci0g7qci0g7qci0.jpg";

  return (
    <>
      <NavBar />
      <main id="main-content">

      {/* Hero */}
      <section className="page-hero">
        <div
          className="page-hero-bg"
          style={{ backgroundImage: `url('${heroBackground}')` }}
        />
        <div className="page-hero-overlay gallery-hero-overlay" aria-hidden="true" />
        <div className="page-hero-inner" ref={heroRef}>
          <span className="eyebrow h-item" style={{ opacity: 0 }}>Past Projects</span>
          <h1 style={{ opacity: 0 }} className="h-item">
            {heroTitle || (
              <>
                Our<br />
                <em>Work</em>
              </>
            )}
          </h1>
          <p className="page-hero-sub h-item" style={{ opacity: 0 }}>
            {heroSubtitle || "Every project starts with a conversation and ends with a space the client loves. Browse a selection of kitchens and baths we've designed and supplied."}
          </p>
        </div>
      </section>

      {cmsLanding ? (
        <SanityLandingContent bodyText={cmsLanding.bodyText} features={cmsLanding.features} />
      ) : null}

      {/* Gallery */}
      <section className="gx" aria-labelledby="gx-heading">
        <style>{`
          .gx { background: var(--bg); padding: clamp(56px, 6vw, 88px) var(--pad) clamp(72px, 8vw, 112px); }
          .gx-inner { max-width: var(--max); margin: 0 auto; }
          .gx-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px 48px; margin-bottom: clamp(24px, 3vw, 36px); }
          .gx-head .pg-lead { max-width: 44ch; margin: 0; }
          .gx-filters {
            display: flex; gap: 6px; padding: 6px; margin: 0 auto clamp(28px, 3.4vw, 44px);
            border-radius: 999px; width: fit-content; max-width: 100%; overflow-x: auto; scrollbar-width: none;
            background: rgba(255,255,255,0.72);
            box-shadow: inset 0 1px 0 rgba(255,255,255,0.9), inset 0 0 0 1px rgba(15,14,13,0.06), 0 10px 30px -14px rgba(15,14,13,0.25);
          }
          .gx-filters::-webkit-scrollbar { display: none; }
          .gx-chip {
            flex: none; display: inline-flex; align-items: center; gap: 10px; padding: 11px 20px; border: 0; border-radius: 999px; cursor: pointer;
            background: transparent; color: var(--text-dim); font-family: var(--font-body); font-size: 13px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase;
            transition: background 300ms var(--ease), color 300ms var(--ease), box-shadow 300ms var(--ease);
          }
          .gx-chip:hover { color: var(--text); }
          .gx-chip .n { font-size: 12px; letter-spacing: 0.04em; padding: 2px 8px; border-radius: 999px; background: rgba(15,14,13,0.06); }
          .gx-chip[aria-pressed="true"] { background: #171411; color: var(--white); box-shadow: 0 6px 16px -6px rgba(15,14,13,0.45); }
          .gx-chip[aria-pressed="true"] .n { background: rgba(212,186,140,0.22); color: #e6d3ad; }
          .gx-chip:focus-visible { outline: 2px solid var(--gold); outline-offset: 2px; }

          .gx-grid { columns: 3; column-gap: clamp(12px, 1.4vw, 20px); }
          .gx-item {
            position: relative; display: block; width: 100%; margin: 0 0 clamp(12px, 1.4vw, 20px); padding: 0; border: 0; cursor: zoom-in;
            break-inside: avoid; border-radius: 16px; overflow: hidden; background: #1a1714; text-align: left;
            box-shadow: 0 2px 6px rgba(15,14,13,0.06), 0 22px 44px -22px rgba(15,14,13,0.4);
            animation: gx-in 0.7s cubic-bezier(0.16,1,0.3,1) both;
          }
          @keyframes gx-in { from { opacity: 0; transform: translateY(22px) scale(0.98); } to { opacity: 1; transform: none; } }
          .gx-item img { display: block; width: 100%; height: auto; transition: transform 1.1s cubic-bezier(0.16,1,0.3,1); }
          .gx-item::before {
            content: ""; position: absolute; inset: 0; z-index: 1; pointer-events: none;
            background: linear-gradient(to top, rgba(10,9,8,0.78) 0%, rgba(10,9,8,0.2) 42%, rgba(10,9,8,0) 70%);
            opacity: 0; transition: opacity 0.5s ease;
          }
          .gx-item::after {
            content: ""; position: absolute; inset: 0; z-index: 3; pointer-events: none; border-radius: inherit;
            box-shadow: inset 0 1px 0 rgba(255,255,255,0.45), inset 0 0 0 1px rgba(255,255,255,0.12);
            background: linear-gradient(155deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0) 32%);
          }
          .gx-cap {
            position: absolute; left: 18px; right: 18px; bottom: 16px; z-index: 2; color: #fff;
            opacity: 0; transform: translateY(10px); transition: opacity 0.45s ease, transform 0.55s cubic-bezier(0.16,1,0.3,1);
          }
          .gx-tag { display: inline-block; margin-bottom: 8px; padding: 4px 10px; border-radius: 6px; background: var(--gold); color: #0f0e0d; font-size: 12px; font-weight: 600; letter-spacing: 0.08em; }
          .gx-title { display: block; font-family: var(--font-display); font-size: clamp(18px, 1.5vw, 22px); font-weight: 500; line-height: 1.2; }
          .gx-place { display: block; margin-top: 4px; font-size: 14px; color: rgba(250,250,248,0.85); }
          .gx-item:hover img, .gx-item:focus-visible img { transform: scale(1.05); }
          .gx-item:hover::before, .gx-item:focus-visible::before { opacity: 1; }
          .gx-item:hover .gx-cap, .gx-item:focus-visible .gx-cap { opacity: 1; transform: none; }
          .gx-item:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }
          @media (hover: none) { .gx-item::before, .gx-cap { opacity: 1; transform: none; } }
          @media (max-width: 1000px) { .gx-grid { columns: 2; } }
          @media (max-width: 560px) { .gx-grid { columns: 1; } .gx-chip { padding: 10px 14px; font-size: 12px; letter-spacing: 0.08em; } }

          .gx-view {
            position: fixed; inset: 0; z-index: 1000; display: grid; place-items: center; padding: clamp(16px, 4vw, 56px);
            background: rgba(10,9,8,0.9); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px);
            animation: gx-fade 0.35s ease both;
          }
          @keyframes gx-fade { from { opacity: 0; } to { opacity: 1; } }
          .gx-view figure { margin: 0; max-width: min(1200px, 100%); display: flex; flex-direction: column; align-items: center; gap: 16px; }
          .gx-view img {
            display: block; max-width: 100%; max-height: 78vh; width: auto; height: auto; border-radius: 14px;
            box-shadow: 0 30px 80px -20px rgba(0,0,0,0.6); animation: gx-zoom 0.45s cubic-bezier(0.16,1,0.3,1) both;
          }
          @keyframes gx-zoom { from { opacity: 0; transform: scale(0.96); } to { opacity: 1; transform: none; } }
          .gx-view figcaption { color: var(--white); text-align: center; }
          .gx-view figcaption .gx-title { font-size: clamp(20px, 2vw, 26px); }
          .gx-btn {
            position: absolute; display: grid; place-items: center; width: 52px; height: 52px; border-radius: 999px; cursor: pointer;
            border: 1px solid rgba(250,250,248,0.25); background: rgba(250,250,248,0.08); color: #fff; font-size: 20px;
            transition: background 250ms ease, border-color 250ms ease, color 250ms ease;
          }
          .gx-btn:hover { background: var(--gold); border-color: var(--gold); color: #0f0e0d; }
          .gx-btn:focus-visible { outline: 2px solid var(--gold); outline-offset: 3px; }
          .gx-close { top: 20px; right: 20px; }
          .gx-prev { left: 20px; top: 50%; transform: translateY(-50%); }
          .gx-next { right: 20px; top: 50%; transform: translateY(-50%); }
          @media (max-width: 700px) { .gx-prev, .gx-next { top: auto; bottom: 20px; transform: none; } }
          @media (prefers-reduced-motion: reduce) {
            .gx-item, .gx-view, .gx-view img { animation: none; }
            .gx-item img, .gx-cap { transition: none; }
          }
        `}</style>

        <div className="gx-inner">
          <div className="gx-head">
            <div>
              <div className="section-eyebrow-row">
                <div className="section-rule" />
                <span className="eyebrow">Projects &amp; Showroom</span>
              </div>
              <h2 id="gx-heading" className="pg-h2">The <em>Gallery.</em></h2>
            </div>
            <p className="pg-lead">Kitchens and baths we&apos;ve designed and supplied, and the displays you can walk through in our Lacey showroom. Tap any photo to see it full size.</p>
          </div>

          <div className="gx-filters" role="group" aria-label="Filter photos">
            {FILTERS.map((f) => (
              <button key={f} type="button" className="gx-chip" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {FILTER_LABEL[f]} <span className="n">{countFor(f)}</span>
              </button>
            ))}
          </div>

          <div className="gx-grid" ref={gridRef} key={filter}>
            {visible.map(({ title, src, tags, place }, i) => (
              <button
                key={src}
                type="button"
                className="gx-item"
                style={{ animationDelay: `${Math.min(i, 12) * 55}ms` }}
                onClick={(e) => openAt(i, e.currentTarget)}
                aria-label={`View ${title} full size`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={tags.includes("showroom") ? `${title} at the Heritage Design Center showroom` : title} loading={i < 6 ? "eager" : "lazy"} decoding="async" />
                <span className="gx-cap">
                  <span className="gx-tag">{TAG_LABEL[primaryTag(tags)]}</span>
                  <span className="gx-title">{title}</span>
                  {place && <span className="gx-place">{place}</span>}
                </span>
              </button>
            ))}
          </div>
        </div>

        {open !== null && visible[open] && (
          <div
            className="gx-view"
            role="dialog"
            aria-modal="true"
            aria-label={visible[open].title}
            data-lenis-prevent
            onClick={(e) => { if (e.target === e.currentTarget) close(); }}
          >
            <button ref={closeRef} type="button" className="gx-btn gx-close" onClick={close} aria-label="Close">✕</button>
            <button type="button" className="gx-btn gx-prev" onClick={() => step(-1)} aria-label="Previous photo">←</button>
            <figure key={visible[open].src}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={visible[open].src} alt={visible[open].title} />
              <figcaption>
                <span className="gx-tag">{TAG_LABEL[primaryTag(visible[open].tags)]}</span>
                <span className="gx-title">{visible[open].title}</span>
                {visible[open].place && <span className="gx-place">{visible[open].place}</span>}
              </figcaption>
            </figure>
            <button type="button" className="gx-btn gx-next" onClick={() => step(1)} aria-label="Next photo">→</button>
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="page-cta-section">
        <div className="page-cta-watermark" aria-hidden="true">Gallery</div>
        <div className="page-cta-content">
          <div>
            <span className="eyebrow" style={{ display: "block", marginBottom: 20 }}>Start Your Project</span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(52px, 7vw, 96px)", fontWeight: 400, lineHeight: 1.02, letterSpacing: "-0.03em", color: "var(--white)", margin: "0 0 28px" }}>
              Love What You See?<br />
              <em style={{ fontStyle: "italic", color: "var(--gold)" }}>Let&apos;s Build Yours.</em>
            </h2>
            <p style={{ color: "var(--white-dim)", fontSize: 18, lineHeight: 1.75, fontWeight: 400, maxWidth: 460, margin: 0 }}>
              Book a free consultation and bring your project to the showroom. We&apos;ll handle the design and supply every material.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, minWidth: 220 }}>
            <a className="btn btn-solid pulse-shimmer-btn" href={SCHEDULE_URL} target="_blank" rel="noopener noreferrer">
              Book a Free Consultation
            </a>
          </div>
        </div>
      </section>

      </main>
      <SiteFooter />
    </>
  );
}
