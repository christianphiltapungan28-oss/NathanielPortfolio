"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const navigation = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Team", "#team"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
] as const;

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 900) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  // Highlight the nav link of the section currently in view.
  useEffect(() => {
    const ids = [...navigation.map(([, href]) => href), "#contact"];
    const sections = ids
      .map((id) => document.querySelector<HTMLElement>(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`site-header${open ? " is-open" : ""}`}>
      <a className="brand" href="#home" aria-label="Nathaniel home" onClick={close}>
        <Image
          className="brand-mark"
          src="/portfolio/logo.png"
          alt=""
          width={34}
          height={34}
          priority
        />
        <span className="brand-name">
          NATHANIEL<span> / DESIGN &amp; DEVELOPMENT</span>
        </span>
      </a>
      <nav className="site-nav" id="site-nav" aria-label="Main navigation">
        {navigation.map(([label, href]) => (
          <a
            key={href}
            href={href}
            onClick={close}
            aria-current={active === href ? "true" : undefined}
          >
            {label}
          </a>
        ))}
        <a
          className="nav-contact"
          href="#contact"
          onClick={close}
          aria-current={active === "#contact" ? "true" : undefined}
        >
          Contact
        </a>
      </nav>
      <a className="button button-small header-contact" href="#contact" onClick={close}>
        Contact
        <svg aria-hidden="true" viewBox="0 0 16 16" fill="none">
          <path d="M3.5 12.5 12 4m0 0H5m7 0v7" />
        </svg>
      </a>
      <button
        type="button"
        className="menu-toggle"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>
    </header>
  );
}
