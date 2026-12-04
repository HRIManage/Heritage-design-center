"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";

const SCHEDULE_URL =
  "https://10daykitchens.hbportal.co/public/69f4fca66910ddf27daf62b7";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/process", label: "Process" },
  { href: "/showroom", label: "Showroom" },
  { href: "/gallery", label: "Gallery" },
  { href: "/trade", label: "Trade" },
  { href: "/contact", label: "Contact" },
];

export default function NavBar() {
  const navRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    gsap.fromTo(nav, { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "power3.out", delay: 0.2 });

    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu) return;
    if (menuOpen) {
      document.body.style.overflow = "hidden";
      menu.classList.add("open");
      closeBtnRef.current?.focus();
      wasOpen.current = true;
      // Close the menu with the Escape key
      const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setMenuOpen(false); };
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
    document.body.style.overflow = "";
    menu.classList.remove("open");
    // Return keyboard focus to the menu button after closing
    if (wasOpen.current) {
      wasOpen.current = false;
      hamburgerRef.current?.focus();
    }
  }, [menuOpen]);

  const close = () => setMenuOpen(false);

  // Logo leans gently toward the pointer, like a raised metal plaque.
  const tilt = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty("--lry", `${(x * 14).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--lrx", `${(-y * 12).toFixed(2)}deg`);
  };
  const untilt = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.setProperty("--lry", "0deg");
    e.currentTarget.style.setProperty("--lrx", "0deg");
  };

  return (
    <>
      <nav ref={navRef} className={`nav${scrolled ? " scrolled" : ""}`} style={{ opacity: 0 }} aria-label="Main">
        <Link href="/" className="nav-logo" aria-label="Heritage Design Center" onMouseMove={tilt} onMouseLeave={untilt}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/assets/logo.png" alt="Heritage Design Center" width={400} height={139} />
        </Link>
        <div className="nav-center">
          {NAV_LINKS.map(({ href, label }) => (
            <Link key={href} href={href}>{label}</Link>
          ))}
        </div>
        <a className="btn btn-solid nav-cta pulse-shimmer-btn" href={SCHEDULE_URL} target="_blank" rel="noopener noreferrer">
          Book a Consultation
        </a>
        <button
          ref={hamburgerRef}
          className={`hamburger${menuOpen ? " open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* inert + aria-hidden keep the hidden menu out of keyboard/screen-reader reach while closed */}
      <div
        ref={menuRef}
        id="mobile-menu"
        className="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <button
          ref={closeBtnRef}
          className="mobile-menu-close"
          onClick={close}
          aria-label="Close menu"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        {NAV_LINKS.map(({ href, label }) => (
          <Link key={href} href={href} className="ml" onClick={close}>{label}</Link>
        ))}
        <a className="btn btn-solid pulse-shimmer-btn" href={SCHEDULE_URL} target="_blank" rel="noopener noreferrer" onClick={close}>
          Book a Consultation
        </a>
      </div>
    </>
  );
}
