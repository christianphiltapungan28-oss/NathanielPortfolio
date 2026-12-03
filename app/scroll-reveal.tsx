"use client";

import { useEffect } from "react";

const TARGETS = [
  ".about-copy",
  ".about-card",
  ".section-heading",
  ".team-card",
  ".skill-column",
  ".project-card",
  ".contact-copy",
  ".contact-form",
  ".section-footnote",
  ".site-footer",
].join(",");

export default function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const elements = Array.from(document.querySelectorAll<HTMLElement>(TARGETS));

    // Stagger siblings so grids animate in sequence instead of all at once.
    const seen = new Map<Element, number>();
    for (const el of elements) {
      const parent = el.parentElement;
      if (!parent) continue;
      const index = seen.get(parent) ?? 0;
      seen.set(parent, index + 1);
      el.style.setProperty("--reveal-delay", `${Math.min(index, 4) * 90}ms`);
      el.classList.add("reveal");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting && entry.intersectionRatio >= 0.12) {
            el.classList.add("in-view");
          } else if (!entry.isIntersecting) {
            // Reset once fully out of view so it animates again on return.
            // Offscreen above -> will slide down in when scrolling up;
            // offscreen below -> slides up in when scrolling down.
            const above = entry.boundingClientRect.top < 0;
            el.style.setProperty("--reveal-y", above ? "-32px" : "32px");
            el.classList.remove("in-view");
          }
        }
      },
      { threshold: [0, 0.12] },
    );

    elements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
      elements.forEach((el) => {
        el.classList.remove("reveal", "in-view");
        el.style.removeProperty("--reveal-delay");
        el.style.removeProperty("--reveal-y");
      });
    };
  }, []);

  return null;
}
