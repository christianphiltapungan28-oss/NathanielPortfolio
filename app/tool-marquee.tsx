"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const tools = [
  { name: "Figma", label: "Figma", src: "/tool-logos/figma.svg" },
  { name: "Framer", label: "Framer", src: "/tool-logos/framer.svg" },
  {
    name: "Motion (formerly Framer Motion)",
    label: "Motion",
    src: "/tool-logos/motion.svg",
  },
  { name: "Vercel", label: "Vercel", src: "/tool-logos/vercel.svg" },
  { name: "Next.js", label: "Next.js", src: "/tool-logos/nextjs.svg" },
  { name: "React", label: "React", src: "/tool-logos/react.svg" },
  { name: "GitHub", label: "GitHub", src: "/tool-logos/github.svg" },
  {
    name: "Visual Studio Code",
    label: "Visual Studio Code",
    src: "/tool-logos/vscode.svg",
  },
] as const;

function LogoGroup({ decorative = false }: { decorative?: boolean }) {
  return (
    <ul className="tool-marquee-group" aria-hidden={decorative || undefined}>
      {tools.map((tool) => (
        <li className="tool-marquee-item" key={tool.name}>
          <Image
            className="tool-marquee-logo"
            src={tool.src}
            alt={decorative ? "" : `${tool.name} logo`}
            width={40}
            height={40}
            loading={decorative ? "lazy" : "eager"}
          />
          <span aria-hidden="true">{tool.label}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ToolMarquee() {
  const [paused, setPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(preference.matches);

    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  return (
    <section className="tool-marquee" aria-label="Tools and technologies">
      <div className="tool-marquee-header section-shell">
        <p className="eyebrow"><span>Tools</span> / In my workflow</p>
        <button
          className="button button-outline tool-marquee-toggle"
          type="button"
          aria-controls="tool-marquee-track"
          aria-label={
            prefersReducedMotion
              ? "Animation disabled by reduced-motion preference"
              : paused
                ? "Play tool logo marquee"
                : "Pause tool logo marquee"
          }
          disabled={prefersReducedMotion}
          onClick={() => setPaused((value) => !value)}
        >
          <span>{prefersReducedMotion ? "Static" : paused ? "Play" : "Pause"}</span>
          {!prefersReducedMotion && (
            <svg aria-hidden="true" viewBox="0 0 16 16">
              {paused ? (
                <path d="M5 3.5v9l7-4.5-7-4.5z" />
              ) : (
                <>
                  <path d="M5 3.5h2v9H5z" />
                  <path d="M9 3.5h2v9H9z" />
                </>
              )}
            </svg>
          )}
        </button>
      </div>
      <div className="tool-marquee-viewport">
        <div
          className={`tool-marquee-track${paused ? " is-paused" : ""}`}
          id="tool-marquee-track"
        >
          <LogoGroup />
          <LogoGroup decorative />
        </div>
      </div>
    </section>
  );
}
