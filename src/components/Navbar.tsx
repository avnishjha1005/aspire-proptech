"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/insights", label: "Insights" },
  { href: "/careers", label: "Careers" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav
      className="bg-navy w-full sticky top-0 z-50"
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="flex items-center justify-between px-6 py-5 md:px-20">
        <Link href="/" className="flex items-center gap-2" aria-label="Aspire Proptech Home">
          <span className="font-serif text-2xl font-bold text-gold tracking-tight">
            ASPIRE
          </span>
          <span className="text-[11px] text-gold/70 tracking-[0.25em] uppercase">
            PROPTECH
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-white/60 hover:text-white transition-colors tracking-wide"
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Link
          href="/contact"
          className="hidden lg:flex items-center px-7 py-3 bg-gold rounded-sm text-navy text-[13px] font-semibold tracking-wider uppercase hover:bg-gold/90 transition-colors"
        >
          Get in Touch
        </Link>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden flex flex-col gap-[5px] p-1"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-[22px] h-[2px] bg-white rounded-sm transition-transform ${isOpen ? "rotate-45 translate-y-[7px]" : ""}`}
          />
          <span
            className={`block w-[22px] h-[2px] bg-white rounded-sm transition-opacity ${isOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-[16px] h-[2px] bg-gold rounded-sm transition-transform ${isOpen ? "w-[22px] -rotate-45 -translate-y-[7px]" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="lg:hidden flex flex-col gap-4 px-6 pb-6 bg-navy border-t border-white/5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-base text-white/70 hover:text-white py-1"
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="flex items-center justify-center px-7 py-3 bg-gold rounded-sm text-navy text-[13px] font-semibold tracking-wider uppercase mt-2"
            onClick={() => setIsOpen(false)}
          >
            Get in Touch
          </Link>
        </div>
      )}
    </nav>
  );
}
