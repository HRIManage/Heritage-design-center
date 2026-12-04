"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SOCIAL_LINKS } from "@/src/seo";

gsap.registerPlugin(ScrollTrigger);

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/process", label: "Process" },
  { href: "/showroom", label: "Showroom" },
  { href: "/gallery", label: "Gallery" },
  { href: "/trade", label: "Trade Partners" },
  { href: "/contact", label: "Contact & FAQ" },
];

export default function SiteFooter() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    if (ScrollTrigger.isTouch === 1) {
      gsap.set(el.querySelectorAll(".footer-reveal"), { opacity: 1, y: 0 });
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll(".footer-reveal"),
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true } }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <footer ref={footerRef} className="footer-layout bg-[#F2EEE6] border-t-2 border-[var(--gold)]">
      <div className="footer-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Column 1: Logo & Brand Intro */}
          <div className="lg:col-span-4 flex flex-col justify-start footer-reveal">
            {/* Logo on a dark plaque, like the sign in the showroom */}
            <Link href="/" className="footer-plaque mb-7" aria-label="Heritage Design Center home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/logo.png" alt="Heritage Design Center" className="footer-plaque-logo" />
            </Link>
            <p className="text-[var(--text-dim)] font-normal text-[17px] leading-relaxed max-w-sm">
              Heritage is a kitchen and bath design house serving all of Western Washington, from Olympia to Seattle and everywhere in between. We handle detailed specifications, supply luxury cabinetry and stone, and coordinate direct job-site deliveries.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 flex flex-col justify-start footer-reveal">
            <h4 className="text-[var(--gold)] font-body text-[15px] tracking-[0.18em] uppercase font-semibold mb-6">
              Explore
            </h4>
            <nav className="flex flex-col gap-4">
              {NAV_LINKS.map(({ href, label }) => (
                <Link 
                  key={href} 
                  href={href} 
                  className="text-[var(--text-dim)] hover:text-[var(--gold)] font-medium text-[17px] tracking-wide transition-colors duration-200"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 3: Contact */}
          <div className="lg:col-span-3 flex flex-col justify-start footer-reveal">
            <h4 className="text-[var(--gold)] font-body text-[15px] tracking-[0.18em] uppercase font-semibold mb-6">
              Showroom
            </h4>
            <p className="text-[var(--text-dim)] font-normal text-[17px] leading-relaxed mb-4">
              <a href="https://maps.google.com/?q=8695+Martin+Way+E+Lacey+WA" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--gold)] transition-colors duration-200">
                8695 Martin Way E #101<br />
                Lacey, WA 98516
              </a>
            </p>
            <div className="flex flex-col gap-2 font-medium text-[17px]">
              <a href="tel:+13605573441" className="text-[var(--text-dim)] hover:text-[var(--gold)] transition-colors duration-200">
                (360) 557-3441
              </a>
              <a href="mailto:showroom@heritagedesignctr.com" className="text-[var(--text-dim)] hover:text-[var(--gold)] transition-colors duration-200 break-all">
                showroom@heritagedesignctr.com
              </a>
            </div>
            <div className="flex items-center gap-4 mt-6">
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Heritage Design Center on Facebook"
                className="w-10 h-10 flex items-center justify-center border border-[var(--gold-border-strong)] text-[var(--gold-deep)] hover:bg-[var(--gold)] hover:text-white transition-colors duration-200"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
                </svg>
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Heritage Design Center on Instagram"
                className="w-10 h-10 flex items-center justify-center border border-[var(--gold-border-strong)] text-[var(--gold-deep)] hover:bg-[var(--gold)] hover:text-white transition-colors duration-200"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                  <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
                  <circle cx="12" cy="12" r="3.8" />
                  <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 4: Hours */}
          <div className="lg:col-span-3 lg:-ml-12 flex flex-col justify-start footer-reveal">
            <h4 className="text-[var(--gold)] font-body text-[15px] tracking-[0.18em] uppercase font-semibold mb-6">
              Hours
            </h4>
            <p className="text-[var(--text-dim)] font-normal text-[17px] leading-relaxed lg:whitespace-nowrap">
              Mon – Fri: 9:00 AM – 5:30 PM<br />
              Sat: By appointment only<br />
              Sun: Closed
            </p>
          </div>

        </div>

        {/* Fine Print */}
        <div className="mt-16 pt-8 border-t border-[var(--gold-border)] flex flex-col sm:flex-row justify-between items-center gap-4 text-[15px] text-[var(--text-dim)] font-normal footer-reveal">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6">
            <span>© {new Date().getFullYear()} Heritage Design Center. All rights reserved.</span>
            <Link href="/privacy" className="hover:text-[var(--gold)] underline underline-offset-4 transition-colors duration-200">
              Privacy Policy
            </Link>
          </div>
          <div className="tracking-wider uppercase text-[14px] font-medium text-[var(--gold)]">
            Design. Supply. Delivered right.
          </div>
        </div>
      </div>
    </footer>
  );
}
