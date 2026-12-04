"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SCHEDULE_URL = "https://10daykitchens.hbportal.co/public/69f4fca66910ddf27daf62b7";

const categories = [
  {
    id: "cabinetry",
    label: "Cabinetry",
    title: "Built to Last",
    titleItalic: "a Lifetime.",
    intro: "The cabinet is the backbone of any kitchen or bath design. We carry four trusted cabinet lines, each at a different price point and lead time, so every project has an option that fits without compromise.",
    body: "All of our cabinet lines ship with plywood box construction, soft-close hinges and slides, and dovetail drawer boxes as standard. Door styles range from classic five-piece shaker to flat-panel slab to raised panel traditional, in hundreds of painted and stained finishes.",
    image: "/showroom-door-samples.jpg",
    imageAlt: "Showplace Cabinetry door style and finish samples in the Heritage showroom",
    brands: [
      { label: "KCD Cabinetry", href: "https://www.kcdus.com/", note: "Stock to semi-custom" },
      { label: "Lectus Cabinetry", href: "https://www.lectuscabinets.com/", note: "Semi-custom, fast lead times" },
      { label: "Merit Cabinetry", href: "https://www.merit-kitchens.com/custom-kitchen-cabinetry/", note: "Custom & fully custom" },
      { label: "Showplace Cabinetry", href: "https://showplacecabinetry.com/", note: "Premium custom" },
    ],
    pills: ["Shaker", "Slab", "Raised Panel", "Inset", "Full Overlay", "Painted", "Stained", "Thermofoil"],
    specs: [
      { label: "Box Construction", val: "3/4″ plywood or MDF" },
      { label: "Hardware", val: "Soft-close standard on all lines" },
      { label: "Door Styles", val: "200+ across all four lines" },
      { label: "Finishes", val: "40+ painted & stained" },
      { label: "Lead Time", val: "3–6 weeks depending on line" },
      { label: "Modifications", val: "Custom sizing available" },
    ],
  },
  {
    id: "countertops",
    label: "Countertops",
    title: "Surfaces You Live On,",
    titleItalic: "Built for Every Day.",
    intro: "The countertop is the surface you touch every day. We carry the full range, from engineered quartz that performs without maintenance to natural stone with a character that only improves with time.",
    body: "We stock samples from five countertop brands in the showroom including quartz, marble, quartzite, granite, and butcher block. Every sample is available in person so you can see how the material looks in real light before committing. We also offer a measure-and-quote service for all slab materials.",
    image: "/showroom-waterfall-island.jpg",
    imageAlt: "Waterfall quartz island with oak cabinetry in the Heritage showroom",
    brands: [
      { label: "MSI Surfaces", href: "https://www.msisurfaces.com/", note: "Quartz, marble, quartzite, granite" },
      { label: "Cambria", href: "https://www.cambriausa.com/", note: "American-made quartz, lifetime warranty" },
      { label: "Caesarstone", href: "https://www.caesarstoneus.com", note: "Premium quartz, 40+ colors" },
      { label: "Vicostone", href: "https://us.vicostone.com/", note: "Engineered quartz, natural aesthetics" },
      { label: "Jaaron Wood Countertops", href: "https://www.jaaronwoodcountertops.com/", note: "Custom butcher block & hardwood" },
    ],
    pills: ["Quartz", "Marble", "Quartzite", "Granite", "Butcher Block", "Waterfall Edge", "Mitered Edge"],
    specs: [
      { label: "Materials", val: "Quartz, marble, quartzite, granite, butcher block" },
      { label: "Edges", val: "Eased, beveled, mitered, waterfall, ogee" },
      { label: "Samples", val: "In-showroom. View in real light." },
      { label: "Quartz Lead Time", val: "1–2 weeks in-stock slabs" },
      { label: "Natural Stone", val: "2–3 weeks, subject to slab availability" },
      { label: "Butcher Block", val: "Custom-cut, typically 1–3 weeks" },
    ],
  },
  {
    id: "tile",
    label: "Tile & Stone",
    title: "Texture, Pattern,",
    titleItalic: "Character.",
    intro: "Tile is the layer of your design that adds the most visual texture and personality. From handmade Zellige to large-format stone slab, our tile library covers every application: backsplash, floor, shower, and feature wall.",
    body: "We partner with MSI Surfaces, one of the most comprehensive tile and stone distributors in North America. Their catalog covers glazed ceramic, porcelain, natural stone, mosaic, and specialty formats. Samples of our most-specified collections are available to view in the showroom.",
    image: "/showroom-tile-flooring.jpg",
    imageAlt: "MSI tile collections and Everlife flooring displays in the Heritage showroom",
    brands: [
      { label: "MSI Surfaces", href: "https://www.msisurfaces.com/", note: "Ceramic, porcelain, natural stone, mosaic" },
    ],
    pills: ["Zellige", "Subway", "Large Format", "Mosaic", "Geometric", "Natural Stone", "Porcelain Slab", "Handmade"],
    specs: [
      { label: "Categories", val: "Backsplash, floor, wall, shower surround, mosaic" },
      { label: "Formats", val: "2×2\" up to 24×48\" and large slab" },
      { label: "Materials", val: "Ceramic, porcelain, natural stone, glass" },
      { label: "In-Showroom Samples", val: "Key collections on display" },
      { label: "In-Stock Lead Time", val: "Typically 1–2 weeks" },
      { label: "Special Order", val: "2–4 weeks; minimums may apply" },
    ],
  },
  {
    id: "hardware",
    label: "Fixtures & Hardware",
    title: "The Details That",
    titleItalic: "Define a Space.",
    intro: "Hardware is what the hand touches every time someone uses the space, and the easiest way to shift a design from good to exceptional. We carry the full Top Knobs catalog and Jeffrey Alexander's decorative hardware collection, giving you thousands of options across every finish and style.",
    body: "Our showroom has a dedicated hardware display wall showing pulls, knobs, and faucets across every available finish, side by side, so you can see exactly how each reads against your chosen cabinetry and stone. We do not upsell. We help you find the right piece for the right project.",
    image: "/showroom-hardware-wall.jpg",
    imageAlt: "Jeffrey Alexander cabinet hardware display wall in the Heritage showroom",
    brands: [
      { label: "Top Knobs", href: "https://www.topknobs.com/", note: "3,000+ SKUs, 15+ finishes" },
      { label: "Jeffrey Alexander", href: "https://jeffrey-alexander-hardware.com/", note: "Decorative hardware & bath accessories" },
    ],
    pills: ["Brushed Gold", "Matte Black", "Polished Chrome", "Satin Nickel", "Unlacquered Brass", "Oil-Rubbed Bronze", "Pewter"],
    specs: [
      { label: "Brands", val: "Top Knobs & Jeffrey Alexander" },
      { label: "SKUs Available", val: "3,000+" },
      { label: "Finishes", val: "15+ including specialty metals" },
      { label: "Categories", val: "Pulls, knobs, bar pulls, cup pulls, faucets" },
      { label: "Showroom Display", val: "Full finish wall, compare side by side" },
      { label: "Lead Time", val: "In-stock to 1–2 weeks" },
    ],
  },
  {
    id: "bath",
    label: "Shower & Bath",
    title: "Your Personal Retreat,",
    titleItalic: "Designed Right.",
    intro: "A well-designed bathroom functions as both a practical space and a private retreat. We design bath spaces from the ground up: shower layout, tile selection, vanity, plumbing fixtures, and every finish in between.",
    body: "Our bath design process follows the same four-step model as kitchens. We create the layout, specify every material, and supply the full package. Shower systems, soaking tubs, vanities, tile surrounds. All of it coordinated by our team so your contractor receives one complete, ready-to-install spec.",
    image: "/showroom-showers.jpg",
    imageAlt: "Walk-in shower displays with gold and matte black fixtures in the Heritage showroom",
    brands: [],
    pills: ["Shower Systems", "Freestanding Tubs", "Vanities", "Surround Tile", "Heated Floors", "Frameless Glass"],
    specs: [
      { label: "Design Included", val: "Layout, elevations, full spec" },
      { label: "Products", val: "Shower systems, tubs, vanities, fixtures" },
      { label: "Tile Surrounds", val: "Full MSI tile selection available" },
      { label: "Heated Floors", val: "Electric in-floor heating available" },
      { label: "Lead Time", val: "Varies by product; typically 2–6 weeks" },
      { label: "Coordination", val: "Delivery scheduled with your contractor" },
    ],
  },
];

// The material collections, shown on the Showroom page as one tabbed panel:
// pick a category to see its photo, details, specs and the partner brands we carry.
export default function CollectionsContent() {
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Links like /showroom#countertops open that tab and scroll to the section.
  useEffect(() => {
    const openFromHash = () => {
      const i = categories.findIndex((c) => `#${c.id}` === window.location.hash);
      if (i < 0) return;
      setActive(i);
      rootRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, []);

  // Soft reveal of the panel the first time it scrolls into view.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (ScrollTrigger.isTouch === 1 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(".cc-reveal", { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, stagger: 0.12, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: root, start: "top 80%", once: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const n = categories.length;
    let next = -1;
    if (e.key === "ArrowRight") next = (i + 1) % n;
    if (e.key === "ArrowLeft") next = (i - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <div id="collections" className="cc" ref={rootRef} style={{ scrollMarginTop: 80 }}>
      <style>{`
        .cc { background: var(--bg); border-bottom: 1px solid var(--gold-border); padding: clamp(56px, 6vw, 88px) var(--pad); }
        .cc-inner { max-width: var(--max); margin: 0 auto; }
        .cc-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px 48px; margin-bottom: clamp(24px, 3vw, 36px); }
        .cc-head .pg-lead { max-width: 46ch; margin: 0; }
        .cc-anchor { position: relative; top: -100px; display: block; height: 0; }

        .cc-tabs {
          display: flex; gap: 6px; padding: 6px; margin-bottom: clamp(24px, 3vw, 36px);
          border-radius: 999px; width: fit-content; max-width: 100%; overflow-x: auto; scrollbar-width: none;
          background: rgba(255,255,255,0.7);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.9), inset 0 0 0 1px rgba(15,14,13,0.06), 0 10px 30px -14px rgba(15,14,13,0.25);
        }
        .cc-tabs::-webkit-scrollbar { display: none; }
        .cc-tab {
          flex: none; padding: 11px 22px; border: 0; border-radius: 999px; cursor: pointer; background: transparent;
          font-family: var(--font-body); font-size: 13px; font-weight: 500; letter-spacing: 0.14em; text-transform: uppercase;
          color: var(--text-dim); transition: background 300ms var(--ease), color 300ms var(--ease), box-shadow 300ms var(--ease);
        }
        .cc-tab:hover { color: var(--text); }
        .cc-tab[aria-selected="true"] { background: #171411; color: var(--white); box-shadow: 0 6px 16px -6px rgba(15,14,13,0.45); }
        .cc-tab:focus-visible { outline: 2px solid var(--gold); outline-offset: 2px; }

        .cc-panel { display: grid; grid-template-columns: 1fr 1.05fr; gap: clamp(28px, 4vw, 64px); align-items: start; animation: cc-in 0.6s var(--ease) both; }
        .cc-panel[hidden] { display: none; }
        @keyframes cc-in { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
        .cc-photo {
          position: sticky; top: 110px; margin: 0; border-radius: 18px; overflow: hidden; aspect-ratio: 4 / 4.4; background: #1a1714;
          box-shadow: 0 2px 6px rgba(15,14,13,0.06), 0 26px 56px -20px rgba(15,14,13,0.35);
        }
        .cc-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .cc-photo::after {
          content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.45), inset 0 0 0 1px rgba(255,255,255,0.12);
          background: linear-gradient(155deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0) 35%);
        }

        .cc-body .eyebrow { display: block; margin-bottom: 12px; }
        .cc-title { font-family: var(--font-display); font-size: clamp(30px, 3.2vw, 44px); font-weight: 500; line-height: 1.08; margin: 0 0 18px; }
        .cc-title em { font-style: italic; color: var(--gold-deep); font-weight: 400; }
        .cc-intro { color: var(--text); font-size: 17px; line-height: 1.7; margin: 0 0 12px; }
        .cc-more { color: var(--text-dim); font-size: 15.5px; line-height: 1.75; margin: 0 0 20px; }
        .cc-body .pill-row { margin-bottom: 22px; }

        .cc-specs { display: grid; grid-template-columns: 1fr 1fr; gap: 0 28px; margin: 0 0 26px; padding: 0; }
        .cc-spec { padding: 12px 0; border-top: 1px solid var(--gold-border); }
        .cc-spec dt { font-size: 12px; letter-spacing: 0.18em; text-transform: uppercase; color: var(--gold-deep); font-weight: 600; margin-bottom: 4px; }
        .cc-spec dd { margin: 0; font-size: 15px; line-height: 1.5; color: var(--text); }

        .cc-brands-label { font-size: 12px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--text-dim); font-weight: 600; margin: 0 0 12px; }
        .cc-brands { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 10px; margin-bottom: 24px; }
        .cc-brand {
          display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 14px 16px; border-radius: 12px;
          background: rgba(255,255,255,0.75); text-decoration: none; color: var(--text);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.9), inset 0 0 0 1px rgba(15,14,13,0.07), 0 8px 20px -12px rgba(15,14,13,0.28);
          transition: transform 300ms var(--ease), box-shadow 300ms var(--ease);
        }
        .cc-brand:hover { transform: translateY(-2px); box-shadow: inset 0 1px 0 rgba(255,255,255,0.9), inset 0 0 0 1px rgba(184,153,106,0.5), 0 14px 28px -14px rgba(15,14,13,0.35); }
        .cc-brand:focus-visible { outline: 2px solid var(--gold); outline-offset: 2px; }
        .cc-brand-name { display: block; font-weight: 500; font-size: 15px; }
        .cc-brand-note { display: block; font-size: 13.5px; color: var(--text-dim); margin-top: 2px; }
        .cc-brand-arrow { flex: none; color: var(--gold-deep); font-size: 16px; }

        .cc-why { max-width: var(--max); margin: clamp(64px, 7vw, 104px) auto 0; padding-top: clamp(48px, 6vw, 80px); border-top: 1px solid var(--gold-border); }
        .cc-why .coll-why-grid > div:last-child {
          background: transparent !important; border: 0 !important; gap: 10px !important;
        }
        .cc-why .coll-why-grid > div:last-child > div {
          border-radius: 14px; background: rgba(255,255,255,0.75) !important;
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.9), inset 0 0 0 1px rgba(15,14,13,0.06), 0 12px 28px -16px rgba(15,14,13,0.3);
        }
        @media (max-width: 900px) {
          .cc-panel { grid-template-columns: 1fr; }
          .cc-photo { position: relative; top: 0; aspect-ratio: 16 / 10; }
        }
        @media (max-width: 560px) {
          .cc-specs { grid-template-columns: 1fr; }
          .cc-tab { padding: 10px 16px; font-size: 12px; letter-spacing: 0.1em; }
        }
        @media (prefers-reduced-motion: reduce) {
          .cc-panel { animation: none; }
          .cc-brand { transition: none; }
        }
      `}</style>

      <div className="cc-inner">
        <div className="cc-head cc-reveal">
          <div>
            <div className="section-eyebrow-row">
              <div className="section-rule" />
              <span className="eyebrow">Materials &amp; Brands</span>
            </div>
            <h2 className="pg-h2">Our <em>Collections.</em></h2>
          </div>
          <p className="pg-lead">
            Five material categories. Brands we believe in. Every sample available to touch in the showroom before you decide. This is what we carry and why we carry it.
          </p>
        </div>

        {categories.map((c) => <span key={c.id} id={c.id} className="cc-anchor" aria-hidden="true" />)}

        <div className="cc-tabs cc-reveal" role="tablist" aria-label="Material categories">
          {categories.map((c, i) => (
            <button
              key={c.id}
              ref={(el) => { tabRefs.current[i] = el; }}
              id={`cc-tab-${c.id}`}
              type="button"
              role="tab"
              className="cc-tab"
              aria-selected={active === i}
              aria-controls={`cc-panel-${c.id}`}
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onTabKey(e, i)}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="cc-reveal">
          {categories.map((c, i) => (
            <div
              key={c.id}
              id={`cc-panel-${c.id}`}
              role="tabpanel"
              aria-labelledby={`cc-tab-${c.id}`}
              className="cc-panel"
              hidden={active !== i}
            >
              <figure className="cc-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.image} alt={c.imageAlt} loading={i === 0 ? "eager" : "lazy"} decoding="async" />
              </figure>

              <div className="cc-body">
                <span className="eyebrow">{c.label}</span>
                <h3 className="cc-title">{c.title} <em>{c.titleItalic}</em></h3>
                <p className="cc-intro">{c.intro}</p>
                <p className="cc-more">{c.body}</p>

                <div className="pill-row">
                  {c.pills.map((p) => <span key={p} className="pill">{p}</span>)}
                </div>

                <dl className="cc-specs">
                  {c.specs.map(({ label, val }) => (
                    <div key={label} className="cc-spec">
                      <dt>{label}</dt>
                      <dd>{val}</dd>
                    </div>
                  ))}
                </dl>

                {c.brands.length > 0 && (
                  <>
                    <p className="cc-brands-label">Browse their websites</p>
                    <div className="cc-brands">
                      {c.brands.map(({ label, href, note }) => (
                        <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="cc-brand">
                          <span>
                            <span className="cc-brand-name">{label}</span>
                            <span className="cc-brand-note">{note}</span>
                          </span>
                          <span className="cc-brand-arrow" aria-hidden="true">↗</span>
                        </a>
                      ))}
                    </div>
                  </>
                )}

                <a className="link-arrow" href={SCHEDULE_URL} target="_blank" rel="noopener noreferrer">
                  Request Samples in Showroom <span className="arrow">→</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Why we carry what we carry ── */}
      <section className="cc-why">
        <div className="coll-why-grid" style={{ maxWidth: "var(--max)", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(48px, 8vw, 100px)", alignItems: "center" }}>
          <div>
            <div className="section-eyebrow-row">
              <div className="section-rule" />
              <span className="eyebrow">Our Standard</span>
            </div>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(36px, 4.5vw, 56px)", fontWeight: 500, marginBottom: "24px" }}>
              We Carry What<br />
              <em style={{ fontStyle: "italic", color: "var(--gold)", fontWeight: 400 }}>We Believe In.</em>
            </h2>
            <p style={{ color: "var(--text-dim)", fontSize: "17px", lineHeight: 1.8, fontWeight: 300, margin: "0 0 20px" }}>
              We do not carry every brand available. We carry the ones we would specify for our own homes: brands with consistent quality, reliable lead times, and product that holds up over years of daily use.
            </p>
            <p style={{ color: "var(--text-dim)", fontSize: "17px", lineHeight: 1.8, fontWeight: 300, margin: "0 0 36px" }}>
              Every brand in our showroom has been vetted for quality, support, and value. When we recommend something, it is because we have seen it perform. Not because of the margin.
            </p>
            <a className="btn btn-solid" href={SCHEDULE_URL} target="_blank" rel="noopener noreferrer">
              Book a Showroom Visit
            </a>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1px", background: "var(--gold-border)", border: "1px solid var(--gold-border)" }}>
            {[
              { title: "Quality verified", body: "Every product in our catalog has been tested or installed by our team before it earns a spot in the showroom." },
              { title: "Samples in person", body: "Nothing is sold sight-unseen. Every material category has physical samples available for you to see in real light." },
              { title: "Honest recommendations", body: "We match you to the right product for your project and budget. Not the highest-margin option." },
              { title: "Backed by lead-time data", body: "We track real delivery times so your project schedule is built on reliable information, not optimistic estimates." },
            ].map(({ title, body }) => (
              <div key={title} style={{ background: "var(--bg)", padding: "28px 32px" }}>
                <h4 style={{ fontFamily: "var(--font-display)", fontSize: "18px", fontWeight: 500, marginBottom: "8px" }}>{title}</h4>
                <p style={{ color: "var(--text-dim)", fontSize: "14px", lineHeight: 1.7, fontWeight: 300, margin: 0 }}>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
