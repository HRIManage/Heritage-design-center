"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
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

const steps = [
  {
    num: "01",
    photo: { src: "/consultation-designer.jpg", alt: "A Heritage designer reviewing cabinet door and countertop samples with a couple" },
    title: "Book a Free Consultation",
    badge: "30–60 min · Free · No commitment",
    body: "Schedule your appointment online or give us a call. We block 30 to 60 minutes to hear about your project, your timeline, and what you want your space to feel like. Come with inspiration photos and rough dimensions, or come with nothing at all. We know how to get a project started.",
    tags: ["Online scheduling", "By phone", "In person at the showroom"],
  },
  {
    num: "02",
    photo: { src: "/hero-showroom.jpg", alt: "Full kitchen displays on the Heritage showroom floor" },
    title: "Visit Our Showroom",
    badge: "60–90 min · Lacey, WA",
    body: "Come in and experience materials in person: full-size cabinetry displays, stone slabs, tile walls, and hardware in every finish, all under one roof. Our designers walk you through every option so you can touch, compare, and decide with confidence. This is not a sales presentation. It is a focused discovery session built around your project.",
    tags: ["Full cabinetry displays", "Stone & tile samples", "Hardware finish wall", "Designer-guided walkthrough"],
  },
  {
    num: "03",
    photo: { src: "/design.jpg", alt: "Heritage designers reviewing a project" },
    title: "We Handle the Design",
    badge: "1–2 weeks · Builder-ready output",
    body: "Our team produces full floor plans, wall elevations, and a complete material specification for your project. Every dimension is measured, every material selected, and every detail resolved before anything is ordered. What you receive is a builder-ready document package your contractor can execute without a single question left unanswered.",
    tags: ["Floor plans & layouts", "Elevation drawings", "Full material spec", "3D visualization"],
  },
  {
    num: "04",
    photo: { src: "/showroom-walnut-detail.jpg", alt: "Walnut cabinetry with wine storage, quartz counters and a brushed gold faucet in the Heritage showroom" },
    title: "We Supply Everything",
    badge: "4–8 weeks · Coordinated delivery",
    body: "From cabinetry to countertops to the last piece of hardware, we source, coordinate, and deliver every specified material. One vendor. One contact. One delivery schedule coordinated directly with your contractor so the right materials arrive at the right time. Nothing falls through the cracks.",
    tags: ["Cabinetry & countertops", "Tile & stone", "Fixtures & hardware", "Job-site delivery"],
  },
];

const deliverables = [
  {
    num: "I",
    title: "Floor Plan & Layout",
    body: "A dimensioned overhead drawing showing cabinet placement, appliance locations, island sizing, and traffic flow for every room in scope.",
  },
  {
    num: "II",
    title: "Elevation Drawings",
    body: "Full wall elevations for every cabinet run, showing exact door heights, filler positions, and stacking configurations.",
  },
  {
    num: "III",
    title: "Material Specification Sheet",
    body: "A complete line-item list of every product by SKU, finish, dimensions, and quantity. Your contractor's complete reference document.",
  },
  {
    num: "IV",
    title: "3D Layout Visualization",
    body: "A rendered three-dimensional view of the finished space so you can see how everything fits and feels before a single item is ordered.",
  },
  {
    num: "V",
    title: "In-Showroom Sample Board",
    body: "A curated set of physical samples: stone, tile, and hardware finishes assembled to represent your approved material palette.",
  },
  {
    num: "VI",
    title: "Delivery Schedule",
    body: "A coordinated delivery timeline tied to your contractor's project schedule, so materials arrive in sequence and on time.",
  },
];

export default function ProcessPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [cmsLanding, setCmsLanding] = useState<ReturnType<typeof mapLandingPageToComponentProps> | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (ScrollTrigger.isTouch === 1 || reduce) {
      gsap.set(".h-item, .proc-stat-item, .pg-reveal", { opacity: 1, y: 0, x: 0 });
      return;
    }
    const ctx = gsap.context(() => {
      if (heroRef.current) {
        gsap.fromTo(heroRef.current.querySelectorAll(".h-item"),
          { y: 36, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.13, duration: 1, ease: "power3.out", delay: 0.3 });
      }
      gsap.fromTo(".proc-stat-item", { y: 20, opacity: 0 }, {
        y: 0, opacity: 1, stagger: 0.1, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: ".proc-stats", start: "top 88%" },
      });
      gsap.utils.toArray<HTMLElement>(".pg-reveal").forEach((el) => {
        gsap.fromTo(el, { y: 32, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.9, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });
      // Photos open up and drift slightly as you scroll.
      gsap.utils.toArray<HTMLElement>(".pg-step-photo").forEach((fig) => {
        gsap.fromTo(fig, { clipPath: "inset(12% 8% 12% 8% round 12px)" }, {
          clipPath: "inset(0% 0% 0% 0% round 12px)", ease: "none",
          scrollTrigger: { trigger: fig, start: "top 90%", end: "top 40%", scrub: 0.6 },
        });
        const img = fig.querySelector("img");
        if (img) gsap.fromTo(img, { yPercent: -8 }, {
          yPercent: 0, ease: "none",
          scrollTrigger: { trigger: fig, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    let isMounted = true;

    const loadCms = async () => {
      try {
        const landingData = await fetchSanity(landingPageBySlugQuery, getLandingPageParams("process"));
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
    ? portableTextToPlainText(cmsLanding.bodyText).slice(0, 240)
    : "";
  const heroBackground = cmsLanding?.hero?.image?.src || "/Design%20Review%20Meeting.jpg";

  return (
    <>
      <NavBar />
      <main id="main-content">

      {/* ── Hero ── */}
      <section className="page-hero">
        <div
          className="page-hero-bg"
          style={{ backgroundImage: `url('${heroBackground}')` }}
        />
        <div className="page-hero-overlay" aria-hidden="true" />
        <div className="page-hero-inner" ref={heroRef}>
          <span className="eyebrow h-item" style={{ opacity: 0 }}>How It Works</span>
          <h1 className="h-item" style={{ opacity: 0 }}>
            {heroTitle || (
              <>
                The Heritage<br />
                <em>Process</em>
              </>
            )}
          </h1>
          <p className="page-hero-sub h-item" style={{ opacity: 0 }}>
            {heroSubtitle || "Whether you're a homeowner with a vision or a builder who needs a trusted design and supply partner, we make the path from first idea to finished space as clear and smooth as possible."}
          </p>
        </div>
      </section>

      {cmsLanding ? (
        <SanityLandingContent bodyText={cmsLanding.bodyText} features={cmsLanding.features} />
      ) : null}

      {/* ── Stats bar ── */}
      <div className="proc-stats">
        <div className="proc-stats-inner">
          {[
            { val: "Free", label: "Initial Consultation" },
            { val: "4–8 wk", label: "Typical Delivery Window" },
            { val: "1", label: "Partner for Design & Supply" },
            { val: "100%", label: "Materials Coordinated by Us" },
          ].map(({ val, label }) => (
            <div key={label} className="proc-stat-item">
              <div className="proc-stat-val">{val}</div>
              <div className="proc-stat-label">{label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Four steps, with photos ── */}
      <section className="pg-sec">
        <div className="pg-inner">
          <div className="pg-head pg-reveal">
            <div>
              <div className="section-eyebrow-row">
                <div className="section-rule" />
                <span className="eyebrow">Four Steps</span>
              </div>
              <h2 className="pg-h2">From First Call to <em>Last Delivery.</em></h2>
            </div>
            <p className="pg-lead">One team takes you from the first conversation to the last delivery, so nothing gets lost between design and job site.</p>
          </div>

          <div className="pg-steps">
            {steps.map(({ num, photo, title, badge, body, tags }, i) => (
              <article key={num} className={`pg-step${i % 2 ? " is-flip" : ""}`}>
                <figure className="pg-step-photo">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
                  <span className="pg-step-num" aria-hidden="true">{num}</span>
                </figure>
                <div className="pg-reveal">
                  <span className="pg-step-kicker">Step {num}</span>
                  <h3>{title}</h3>
                  <span className="pg-badge">{badge}</span>
                  <p>{body}</p>
                  <div className="pg-tags">
                    {tags.map((t) => <span key={t} className="pg-tag">{t}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── What You'll Receive ── */}
      <section className="pg-sec is-dark">
        <div className="pg-inner pg-split">
          <div className="pg-split-aside pg-reveal">
            <div className="section-eyebrow-row">
              <div className="section-rule" />
              <span className="eyebrow">Design Deliverables</span>
            </div>
            <h2 className="pg-h2">What You&apos;ll <em>Receive.</em></h2>
            <p className="pg-lead" style={{ marginTop: 18 }}>
              Every project produces a complete, builder-ready documentation package. Here is exactly what that includes.
            </p>
            <figure className="pg-split-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/43.jpg" alt="Sample board of cabinet doors, brass hardware and fabric swatches for an approved material palette" loading="lazy" decoding="async" style={{ objectPosition: "center 40%" }} />
            </figure>
          </div>
          <div className="pg-items pg-reveal">
            {deliverables.map(({ num, title, body }) => (
              <div key={num} className="pg-item">
                <span className="pg-item-num">{num}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Homeowner vs Builder ── */}
      <section className="pg-sec">
        <div className="pg-inner">
          <div className="pg-head pg-reveal">
            <div>
              <div className="section-eyebrow-row">
                <div className="section-rule" />
                <span className="eyebrow">Who We Serve</span>
              </div>
              <h2 className="pg-h2">The Right Experience <em>for Everyone.</em></h2>
            </div>
          </div>
          <div className="pg-cards">
            <article className="pg-card pg-reveal">
              <div className="pg-card-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/showroom-showplace-full.jpg" alt="Showplace Cabinetry kitchen display with a waterfall island in the Heritage showroom" loading="lazy" decoding="async" style={{ objectPosition: "center 45%" }} />
                <span className="pg-card-tag">Homeowners</span>
              </div>
              <div className="pg-card-body">
                <h3>Your Dream Space, <em>Designed with You.</em></h3>
                <p>
                  You have a vision. We help you find the materials that bring it to life. Whether you&apos;re renovating a kitchen, remodeling a bath, or building from scratch, our designers sit with you at every step. No guesswork. No surprises.
                </p>
                <ul className="pg-list">
                  {[
                    "Free 30–60 min consultation",
                    "Full in-showroom material selection",
                    "Floor plans, elevations & 3D layouts",
                    "Complete material specification",
                    "Coordinated delivery to your contractor",
                  ].map((item) => <li key={item}>{item}</li>)}
                </ul>
                <a className="btn btn-solid" href={SCHEDULE_URL} target="_blank" rel="noopener noreferrer">
                  Schedule Your Consultation
                </a>
              </div>
            </article>
            <article className="pg-card is-dark pg-reveal">
              <div className="pg-card-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/showroom-cambria-island.jpg" alt="Waterfall island and wood cabinetry beside a Cambria sample display in the Heritage showroom" loading="lazy" decoding="async" style={{ objectPosition: "center 40%" }} />
                <span className="pg-card-tag">Builders &amp; Contractors</span>
              </div>
              <div className="pg-card-body">
                <h3>A Design Partner You <em>Can Count On.</em></h3>
                <p>
                  We work directly with builders and contractors to simplify the design and supply chain. Bring us your client early. We handle the selections, produce the spec sheet, and deliver everything on schedule so your job site never waits on materials.
                </p>
                <ul className="pg-list">
                  {[
                    "Trade partnership program",
                    "Full design & material specification",
                    "Single-vendor supply coordination",
                    "Builder-ready documentation package",
                    "Reliable job-site delivery scheduling",
                  ].map((item) => <li key={item}>{item}</li>)}
                </ul>
                <Link className="btn btn-outline-gold" href="/trade">
                  Become a Trade Partner
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ── Questions ── */}
      <section className="pg-sec" style={{ paddingTop: 0 }}>
        <div className="pg-inner">
          <div className="pg-note pg-reveal">
            <p>Still have questions? <em>We have answers.</em></p>
            <Link className="btn btn-outline-gold" href="/contact#faq">Read the FAQ</Link>
          </div>
        </div>
      </section>

      <section className="page-cta-section">
        <div className="page-cta-watermark" aria-hidden="true">Process</div>
        <div className="page-cta-content">
          <div>
            <span className="eyebrow" style={{ display: "block", marginBottom: 20 }}>Get Started Today</span>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(52px, 7vw, 96px)", fontWeight: 400, lineHeight: 1.02, letterSpacing: "-0.03em", color: "var(--white)", margin: "0 0 28px" }}>
              Let&apos;s Begin<br />
              <em style={{ fontStyle: "italic", color: "var(--gold)" }}>Your Project.</em>
            </h2>
            <p style={{ color: "var(--white-dim)", fontSize: 18, lineHeight: 1.75, fontWeight: 400, maxWidth: 460, margin: 0 }}>
              A free consultation is all it takes. No pressure, no commitment. Just a conversation about your project and how we can help.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, minWidth: 220 }}>
            <a className="btn btn-solid pulse-shimmer-btn" href={SCHEDULE_URL} target="_blank" rel="noopener noreferrer">
              Book a Free Consultation
            </a>
            <Link href="/showroom" className="btn btn-outline-gold" style={{ color: "var(--white-dim)", borderColor: "var(--gold-border-strong)" }}>
              Visit Our Showroom
            </Link>
          </div>
        </div>
      </section>

      </main>
      <SiteFooter />
    </>
  );
}
