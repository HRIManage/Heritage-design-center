import Link from "next/link";
import NavBar from "@/components/NavBar";
import SiteFooter from "@/components/SiteFooter";

// Update this date whenever the policy text changes.
const LAST_UPDATED = "December 1, 2026";

const sections: { id: string; title: string; body: React.ReactNode }[] = [
  {
    id: "overview",
    title: "Overview",
    body: (
      <>
        <p>
          Heritage Design Center (&ldquo;Heritage,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) operates
          the website heritagedesignctr.com and a kitchen and bath design showroom at 8695 Martin Way E #101, Lacey,
          WA 98516. This Privacy Policy explains what information we collect when you visit our website, book a
          consultation, or contact us, and how we use and protect it.
        </p>
        <p>By using our website, you agree to the practices described in this policy.</p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    body: (
      <>
        <p><strong>Information you give us.</strong> When you book a consultation, send us a message, call, or email, you may share:</p>
        <ul>
          <li>Your name, email address, and phone number</li>
          <li>Your project address or general location</li>
          <li>Project details such as room type, budget, timeline, photos, plans, or measurements</li>
          <li>For builders and contractors: company name and project information</li>
        </ul>
        <p><strong>Information collected automatically.</strong> When you browse our site, we collect limited, anonymous usage data such as pages viewed, referring website, approximate country, browser type, and device type. This helps us understand which pages are useful and improve the site.</p>
      </>
    ),
  },
  {
    id: "how-we-use",
    title: "How We Use Your Information",
    body: (
      <>
        <p>We use the information we collect to:</p>
        <ul>
          <li>Schedule and prepare for design consultations and showroom visits</li>
          <li>Respond to your questions and send quotes, estimates, and project updates</li>
          <li>Order materials and coordinate deliveries for your project</li>
          <li>Improve our website, services, and customer experience</li>
          <li>Meet legal, tax, and accounting obligations</li>
        </ul>
        <p>We do <strong>not</strong> sell your personal information, and we do not share it with third parties for their own marketing.</p>
      </>
    ),
  },
  {
    id: "third-party-services",
    title: "Third-Party Services We Use",
    body: (
      <>
        <p>We rely on a small number of trusted service providers to run our website and business. They only receive the information they need to provide their service to us:</p>
        <ul>
          <li><strong>HoneyBook</strong> — powers our consultation booking and contact forms, and helps us manage client communication. Information you submit through these forms is stored by HoneyBook. See <a href="https://www.honeybook.com/terms/privacy" target="_blank" rel="noopener noreferrer">HoneyBook&rsquo;s privacy policy</a>.</li>
          <li><strong>Vercel</strong> — hosts our website and provides privacy-friendly visitor analytics that do not use cookies or track you across other websites. See <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">Vercel&rsquo;s privacy policy</a>.</li>
          <li><strong>Google Maps</strong> — when you click our address, you are taken to Google Maps, which is governed by <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google&rsquo;s privacy policy</a>.</li>
          <li><strong>Suppliers, installers, and delivery partners</strong> — when you place an order, we share the details needed (such as name, delivery address, and phone number) to fulfill it.</li>
        </ul>
        <p>We may also disclose information if required by law, or to protect our rights, property, or safety, or that of our clients.</p>
      </>
    ),
  },
  {
    id: "cookies",
    title: "Cookies",
    body: (
      <p>
        Our own website does not use advertising or tracking cookies. Our analytics are cookieless. Our booking and
        contact form provider (HoneyBook) may set cookies or use a small tracking pixel to make its forms work and
        measure form activity. You can block or delete cookies in your browser settings; some form features may not
        work correctly if you do.
      </p>
    ),
  },
  {
    id: "retention-security",
    title: "Data Retention & Security",
    body: (
      <p>
        We keep your information only as long as needed to complete your project, provide warranty and after-sale
        support, and meet legal and accounting requirements. We use reasonable administrative and technical
        safeguards to protect your information, but no method of transmission or storage over the internet is
        completely secure.
      </p>
    ),
  },
  {
    id: "your-choices",
    title: "Your Choices & Rights",
    body: (
      <>
        <p>You may contact us at any time to:</p>
        <ul>
          <li>Ask what personal information we hold about you</li>
          <li>Correct or update your information</li>
          <li>Ask us to delete your information (unless we must keep it for legal or accounting reasons)</li>
          <li>Opt out of any marketing emails — every marketing email also includes an unsubscribe link</li>
        </ul>
        <p>We will respond to verified requests within a reasonable time and will not treat you differently for exercising these choices.</p>
      </>
    ),
  },
  {
    id: "children",
    title: "Children's Privacy",
    body: (
      <p>
        Our website and services are intended for adults. We do not knowingly collect personal information from
        children under 13. If you believe a child has sent us information, please contact us and we will delete it.
      </p>
    ),
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    body: (
      <p>
        We may update this Privacy Policy from time to time. When we do, we will change the &ldquo;Last updated&rdquo;
        date at the top of this page. We encourage you to review it periodically.
      </p>
    ),
  },
  {
    id: "contact",
    title: "Contact Us",
    body: (
      <>
        <p>If you have questions about this policy or your information, please contact us:</p>
        <address className="privacy-contact">
          Heritage Design Center<br />
          8695 Martin Way E #101<br />
          Lacey, WA 98516<br />
          <a href="tel:+13605573441">(360) 557-3441</a><br />
          <a href="mailto:showroom@heritagedesignctr.com">showroom@heritagedesignctr.com</a>
        </address>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <>
      <NavBar />
      <main id="main-content">

      <section className="page-hero privacy-hero">
        <div className="page-hero-overlay" aria-hidden="true" />
        <div className="page-hero-inner">
          <span className="eyebrow">Legal</span>
          <h1>
            Privacy<br />
            <em>Policy</em>
          </h1>
          <p className="page-hero-sub">Last updated: {LAST_UPDATED}</p>
        </div>
      </section>

      <section className="privacy-section">
        <div className="privacy-inner">
          <nav className="privacy-toc" aria-label="On this page">
            <span className="eyebrow">On this page</span>
            <ol>
              {sections.map(({ id, title }) => (
                <li key={id}><a href={`#${id}`}>{title}</a></li>
              ))}
            </ol>
          </nav>

          <article className="privacy-body">
            {sections.map(({ id, title, body }) => (
              <section key={id} id={id} className="privacy-block">
                <h2>{title}</h2>
                {body}
              </section>
            ))}
            <p className="privacy-back">
              <Link href="/">← Back to Home</Link>
            </p>
          </article>
        </div>
      </section>

      </main>
      <SiteFooter />
    </>
  );
}
