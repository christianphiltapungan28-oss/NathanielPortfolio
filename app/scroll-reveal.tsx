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
          if (!entry.isIntersecting || entry.intersectionRatio < 0.12) continue;

          const el = entry.target as HTMLElement;
          el.classList.add("in-view");
          observer.unobserve(el);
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
      });
    };
  }, []);

  return null;
}
