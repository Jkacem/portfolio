"use client";

import { useState, useEffect } from "react";
import { personalInfo } from "../data";

const links = [
  { href: "#hero", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? "bg-[#080d1a]/85 backdrop-blur-xl border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.4)]" : "bg-transparent"
    }`}>
      <nav className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <a href="#hero" className="font-bold text-xl tracking-tight text-transparent bg-clip-text hover:opacity-80 transition-opacity"
          style={{ backgroundImage: "linear-gradient(110deg, #60a5fa 0%, #818cf8 100%)" }}>
          KJ.
        </a>

        <ul className="hidden md:flex items-center gap-12">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="text-slate-400 hover:text-blue-400 transition-colors text-sm font-medium uppercase tracking-widest">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href={`mailto:${personalInfo.email}`} className="hidden md:inline-block btn-glow text-sm">
          Contact
        </a>

        <button className="md:hidden text-slate-300" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen
              ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </nav>

      {menuOpen && (
        <div className="md:hidden glass mx-4 mb-4 p-5 flex flex-col gap-4">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
              className="text-slate-300 hover:text-blue-400 transition-colors font-medium text-sm uppercase">
              {l.label}
            </a>
          ))}
          <a href={`mailto:${personalInfo.email}`} className="btn-glow text-center text-sm mt-1">Contact</a>
        </div>
      )}
    </header>
  );
}
