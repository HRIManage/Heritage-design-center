import Link from "next/link";
import NavBar from "@/components/NavBar";
import SiteFooter from "@/components/SiteFooter";

// Existing HoneyBook trade partner application form.
const TRADE_APPLY_URL = "https://10daykitchens.hbportal.co/public/69f50cd056cf56fd0dd4c172/1-form";
const PHONE_URL = "tel:+13605573441";

const roles = [
  {
    who: "You",
    title: "Bring the Client",
    body: "Send your client to our showroom, or come in together. You keep the project, the contract, and the relationship.",
  },
  {
    who: "Heritage",
    title: "Design & Supply",
    body: "Our designers help your client choose cabinetry, countertops, tile, fixtures, and hardware, then we supply every material.",
  },
  {
    who: "You",
    title: "Handle the Billing",
    body: "You present the pricing and bill your client as part of your contract, so the client stays yours from start to finish.",
  },
];

const steps = [
  {
    title: "Apply as a Trade Partner",
    body: "Fill out the short trade partner application. Our team reviews it and follows up within 24 hours to set up your account.",
  },
  {
    title: "Bring Your Client In",
    body: "Book a showroom appointment for your client. Join them or send them on their own. Either way, we keep you in the loop.",
  },
  {
    title: "We Design & Select",
    body: "Your client works one-on-one with a Heritage designer to choose every material and lock in the layout, with full-size displays to see and touch.",
  },
  {
    title: "You Review & Bill",
    body: "We send you the final selections and material quote. You present it to your client and handle their billing on your terms.",
  },
  {
    title: "We Order & Deliver",
    body: "Once you give the go-ahead, we order everything and coordinate delivery straight to your job site, on your schedule.",
  },
  {
    title: "You Build",
    body: "Your crew installs with a complete, builder-ready spec package in hand. We stay available for questions and changes along the way.",
  },
];

const benefits = [
  {
    title: "A Showroom to Sell From",
    body: "Give your clients the full showroom experience without the cost of building or staffing one yourself.",
  },
  {
    title: "Designers on Your Side",
    body: "We do the time-consuming selection meetings so you can stay on the job site.",
  },
  {
    title: "Trade Pricing",
    body: "Partner pricing on the materials we supply, so your projects stay competitive.",
  },
  {
    title: "One Source for Every Material",
    body: "Cabinetry, countertops, tile, fixtures, and hardware from trusted brands, all through one partner.",
  },
  {
    title: "Builder-Ready Specs",
    body: "Clear selections and specifications your crew can build from, with fewer surprises and fewer change orders.",
  },
  {
    title: "Job-Site Delivery",
    body: "Coordinated deliveries timed to your build schedule, so your crew never waits on materials.",
  },
];

const whoFor = [
  "General contractors",
  "Remodeling contractors",
  "Custom home builders",
  "Kitchen & bath installers",
];

export default function TradePage() {
  return (
    <>
      <NavBar />
      <main id="main-content">

        {/* Hero */}
        <section className="page-hero trade-hero">
          <div className="page-hero-bg" style={{ backgroundImage: "url('/showroom-rustic-oak.jpg')" }} />
          <div className="page-hero-overlay" aria-hidden="true" />
          <div className="page-hero-inner">
            <span className="eyebrow">For Builders &amp; Contractors</span>
            <h1>
              Your Showroom,<br />
              <em>Without the Overhead.</em>
            </h1>
            <p className="page-hero-sub">
              No showroom of your own? Use ours. Bring your clients to Heritage. We guide the design, help them choose every material, and supply it all. You keep the client and handle the billing.
            </p>
            <div className="trade-hero-btns">
              <a className="btn btn-solid pulse-shimmer-btn" href={TRADE_APPLY_URL} target="_blank" rel="noopener noreferrer">
                Become a Trade Partner
              </a>
              <a className="btn btn-ghost" href="#how-it-works">
                See How It Works
              </a>
            </div>
          </div>
        </section>

        {/* The partnership */}
        <section className="trade-section">
          <div className="trade-inner">
            <div className="section-eyebrow-row">
              <div className="section-rule" />
              <span className="eyebrow">The Partnership</span>
            </div>
            <h2 className="trade-h2">
              You Own the Project.<br />
              <em>We Make the Selections Easy.</em>
            </h2>
            <p className="trade-lead">
              Clients want to see and touch their materials before they commit, but building and staffing a showroom is a big investment. Our trade partner program gives you a full kitchen and bath showroom and a design team, without the overhead.
            </p>
            <div className="trade-roles">
              {roles.map(({ who, title, body }) => (
                <div key={title} className="trade-role">
                  <span className="trade-role-who">{who}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="trade-section trade-section-alt">
          <div className="trade-inner">
            <div className="section-eyebrow-row">
              <div className="section-rule" />
              <span className="eyebrow">How It Works</span>
            </div>
            <h2 className="trade-h2">
              Six Simple Steps,<br />
              <em>Start to Finish.</em>
            </h2>
            <div className="process-page-steps trade-steps">
              {steps.map(({ title, body }, i) => (
                <div key={title} className="process-page-step">
                  <div className="step-num">{String(i + 1).padStart(2, "0")}</div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="trade-section">
          <div className="trade-inner">
            <div className="section-eyebrow-row">
              <div className="section-rule" />
              <span className="eyebrow">Why Partner With Heritage</span>
            </div>
            <h2 className="trade-h2">
              Built for Builders<br />
              <em>Who Don&apos;t Have a Showroom.</em>
            </h2>
            <div className="trade-benefits">
              {benefits.map(({ title, body }) => (
                <div key={title} className="trade-benefit">
                  <span className="trade-check" aria-hidden="true">✓</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="trade-who">
              <span className="eyebrow">Who It&apos;s For</span>
              <ul>
                {whoFor.map((w) => <li key={w}>{w}</li>)}
              </ul>
              <p>
                Serving trade partners across Western Washington, from Olympia and Lacey to Tacoma, Seattle, and beyond.{" "}
                <Link href="/showroom">Visit the showroom</Link> any time to see what your clients will experience.
              </p>
            </div>
          </div>
        </section>

        {/* Sign-up */}
        <section id="apply" className="page-cta-section">
          <div className="page-cta-watermark" aria-hidden="true">Trade</div>
          <div className="page-cta-content">
            <div>
              <span className="eyebrow" style={{ display: "block", marginBottom: 20 }}>Trade Partner Sign-Up</span>
              <h2 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(48px, 6.5vw, 88px)", fontWeight: 400, lineHeight: 1.02, letterSpacing: "-0.03em", color: "var(--white)", margin: "0 0 28px" }}>
                Become a<br />
                <em style={{ fontStyle: "italic", color: "var(--gold)" }}>Trade Partner.</em>
              </h2>
              <p style={{ color: "var(--white-dim)", fontSize: 18, lineHeight: 1.75, fontWeight: 400, maxWidth: 480, margin: 0 }}>
                Fill out the short application and our team will follow up within 24 hours to set up your trade account. Questions first? Call us or stop by the showroom.
              </p>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 16, minWidth: 240 }}>
              <a className="btn btn-solid pulse-shimmer-btn" href={TRADE_APPLY_URL} target="_blank" rel="noopener noreferrer">
                Apply Now
              </a>
              <a className="btn btn-outline-gold" href={PHONE_URL} style={{ color: "var(--white-dim)", borderColor: "var(--gold-border-strong)" }}>
                Call (360) 557-3441
              </a>
            </div>
          </div>
        </section>

      </main>
      <SiteFooter />
    </>
  );
}
