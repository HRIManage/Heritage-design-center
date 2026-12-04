"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * HomeSectionFlow — homepage only. As each section scrolls into view its
 * content glides up into place, tied to the scroll position so it feels like
 * one continuous movement rather than separate pop-ins.
 *
 * Only the content moves, never the section itself, so backgrounds stay
 * joined with no gaps. Elements another component already animates are left
 * alone, and the sticky showroom slider is skipped entirely.
 */
export default function HomeSectionFlow() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const small = window.matchMedia("(max-width: 767px)").matches;
    const dist = small ? 36 : 80;

    let ctx: ReturnType<typeof gsap.context> | undefined;
    // Wait until the sections' own animations are set up, so we can skip them.
    const timer = window.setTimeout(() => {
      ctx = gsap.context(() => {
        const sections = document.querySelectorAll<HTMLElement>("#main-content > section:not(.hero):not(.ss)");
        sections.forEach((section) => {
          const parts = Array.from(section.children).filter(
            (el): el is HTMLElement =>
              el instanceof HTMLElement &&
              el.tagName !== "STYLE" &&
              el.getBoundingClientRect().height > 0 &&
              gsap.getTweensOf(el).length === 0
          );
          if (!parts.length) return;
          parts.forEach((el, i) => {
            gsap.fromTo(
              el,
              { y: dist + i * 18 },
              {
                y: 0,
                ease: "none",
                scrollTrigger: { trigger: section, start: "top bottom", end: "top 35%", scrub: 1 },
              }
            );
          });
        });
      });
      ScrollTrigger.refresh();
    }, 600);

    return () => {
      window.clearTimeout(timer);
      ctx?.revert();
    };
  }, []);

  return null;
}
