"use client";

import Link from "next/link";
import { useState } from "react";

const nav = [
  { label: "Work", href: "/#work" },
  { label: "Experience", href: "/#experience" },
  { label: "Skills", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="shell header-inner">
        <Link className="brand" href="/" aria-label="Akhil P A — home" onClick={() => setOpen(false)}>
          <span className="brand-mark">a<span>.</span></span>
          <span>Akhil P A</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {nav.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
        <div className="header-actions">
          <Link className="resume-link" href="/resume">Résumé <span aria-hidden="true">→</span></Link>
          <button className="menu-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"}><span></span><span></span></button>
        </div>
      </div>
      {open && <nav className="mobile-nav" aria-label="Mobile navigation" id="mobile-navigation">
        {nav.map((item) => <Link key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}<span aria-hidden="true">→</span></Link>)}
        <Link href="/resume" onClick={() => setOpen(false)}>Résumé <span aria-hidden="true">→</span></Link>
      </nav>}
    </header>
  );
}
