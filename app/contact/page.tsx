import Link from "next/link";
import NavBar from "@/components/NavBar";
import SiteFooter from "@/components/SiteFooter";
import FaqList from "@/components/FaqList";
import HoneyBookMessage from "@/components/HoneyBookMessage";

const SCHEDULE_URL = "https://10daykitchens.hbportal.co/public/69f4fca66910ddf27daf62b7";
const DIRECTIONS_URL = "https://maps.google.com/?q=8695+Martin+Way+E+Lacey+WA";

export default function ContactPage() {
  return (
    <>
      <NavBar />
      <main id="main-content">

        {/* Hero */}
        <section className="ph2">
          <div className="ph2-inner">
          <div className="ph2-text">
            <span className="eyebrow">Contact &amp; FAQ</span>
            <h1>
              Let&apos;s Talk About<br />
              <em>Your Project.</em>
            </h1>
            <p className="page-hero-sub">
              Call, email, or stop by the showroom in Lacey. Have a quick question first? The answers to the ones we hear most are below.
            </p>
            <div className="trade-hero-btns">
              <a className="btn btn-solid pulse-shimmer-btn" href={SCHEDULE_URL} target="_blank" rel="noopener noreferrer">
                Book a Free Consultation
              </a>
              <a className="btn btn-ghost" href="#faq">Read the FAQ</a>
            </div>
          </div>
          <figure className="ph2-media">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/showroom-exterior.jpg" alt="The front of the Heritage Design Center showroom at 8695 Martin Way E, Suite 101, in Lacey" fetchPriority="high" style={{ objectPosition: "68% center" }} />
            <figcaption className="ph2-card">
              <span className="ph2-card-kicker">Visit the showroom</span>
              <p>8695 Martin Way E #101<br />Lacey, WA 98516</p>
              <p className="ph2-card-dim">Mon–Fri 9am–5:30pm · Sat by appointment</p>
              <a href="tel:+13605573441">(360) 557-3441</a>
            </figcaption>
          </figure>
          </div>
        </section>

        {/* Ways to reach us */}
        <section className="pg-sec">
          <div className="pg-inner">
            <div className="pg-head">
              <div>
                <div className="section-eyebrow-row">
                  <div className="section-rule" />
                  <span className="eyebrow">Get in Touch</span>
                </div>
                <h2 className="pg-h2">We&apos;re Here <em>to Help.</em></h2>
              </div>
              <p className="pg-lead">Reach the showroom team whichever way suits you. Visits are easiest by appointment so a designer is ready for you.</p>
            </div>

            <div className="ct-ways">
              <a className="ct-way" href="tel:+13605573441">
                <span className="ct-way-top">
                  <span className="ct-way-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg></span>
                  <span className="ct-way-label">Call</span>
                  <span className="ct-way-arrow" aria-hidden="true">→</span>
                </span>
                <span className="ct-way-val">(360) 557-3441</span>
                <span className="ct-way-note">Mon – Fri, 9:00am – 5:30pm</span>
              </a>
              <a className="ct-way" href="mailto:showroom@heritagedesignctr.com">
                <span className="ct-way-top">
                  <span className="ct-way-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg></span>
                  <span className="ct-way-label">Email</span>
                  <span className="ct-way-arrow" aria-hidden="true">→</span>
                </span>
                <span className="ct-way-val">showroom@<wbr />heritagedesignctr.com</span>
                <span className="ct-way-note">Send photos, plans, or project specs</span>
              </a>
              <a className="ct-way" href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">
                <span className="ct-way-top">
                  <span className="ct-way-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" /><circle cx="12" cy="10" r="2.5" /></svg></span>
                  <span className="ct-way-label">Visit</span>
                  <span className="ct-way-arrow" aria-hidden="true">→</span>
                </span>
                <span className="ct-way-val">8695 Martin Way E #101<br />Lacey, WA 98516</span>
                <span className="ct-way-note">Get directions ↗</span>
              </a>
              <a className="ct-way is-gold" href={SCHEDULE_URL} target="_blank" rel="noopener noreferrer">
                <span className="ct-way-top">
                  <span className="ct-way-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></svg></span>
                  <span className="ct-way-label">Book</span>
                  <span className="ct-way-arrow" aria-hidden="true">→</span>
                </span>
                <span className="ct-way-val">Free Consultation</span>
                <span className="ct-way-note">Pick a time online →</span>
              </a>
            </div>
          </div>
        </section>

        {/* Message + hours */}
        <section className="pg-sec is-surface">
          <div className="pg-inner ct-msg">
            <div>
              <div className="section-eyebrow-row">
                <div className="section-rule" />
                <span className="eyebrow">Direct Message</span>
              </div>
              <h2 className="pg-h2">Send Us <em>a Message.</em></h2>
              <p className="pg-lead" style={{ marginTop: 18 }}>
                Prefer to email or send project specs? Drop us a note here and we will follow up with next steps.
              </p>
              <dl className="ct-hours">
                <div><dt>Mon – Fri</dt><dd>9:00am – 5:30pm</dd></div>
                <div><dt>Saturday</dt><dd>By appointment</dd></div>
                <div><dt>Sunday</dt><dd>Closed</dd></div>
              </dl>
              <figure className="pg-split-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/hero-showroom.jpg" alt="Kitchen displays on the Heritage Design Center showroom floor" loading="lazy" decoding="async" />
              </figure>
            </div>
            <HoneyBookMessage />
          </div>
        </section>

        {/* Map */}
        <section className="ct-map" aria-label="Map to the showroom">
          <iframe
            title="Heritage Design Center – 8695 Martin Way E, Lacey, WA"
            src="https://www.google.com/maps?q=8695+Martin+Way+E+STE+101,+Lacey,+WA+98516&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </section>

        {/* FAQ */}
        <section id="faq" className="pg-sec" style={{ scrollMarginTop: 80 }}>
          <div className="pg-inner pg-split">
            <div className="pg-split-aside">
              <div className="section-eyebrow-row">
                <div className="section-rule" />
                <span className="eyebrow">Common Questions</span>
              </div>
              <h2 className="pg-h2">Frequently <em>Asked.</em></h2>
              <p className="pg-lead" style={{ marginTop: 18 }}>
                Don&apos;t see your question? Call us at <a href="tel:+13605573441" style={{ color: "var(--gold)" }}>(360) 557-3441</a> or <Link href="/showroom" style={{ color: "var(--gold)" }}>visit the showroom</Link>.
              </p>
              <figure className="pg-split-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/showroom-bath-vanity.jpg" alt="Light oak double vanity with a tall center tower, brass hardware and gold mirrors in the Heritage showroom" loading="lazy" decoding="async" />
              </figure>
            </div>
            <FaqList />
          </div>
        </section>

        <section className="page-cta-section">
          <div className="page-cta-watermark" aria-hidden="true">Contact</div>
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
              <a className="btn btn-outline-gold" href="tel:+13605573441" style={{ color: "var(--white-dim)", borderColor: "var(--gold-border-strong)" }}>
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
