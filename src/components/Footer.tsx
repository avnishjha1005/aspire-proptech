"use client";

import Link from "next/link";
import { FadeUp, StaggerContainer, StaggerItem, FadeIn } from "./AnimationProvider";

const companyLinks = [
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/careers", label: "Careers" },
];

const resourceLinks = [
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy Policy" },
];

export function Footer() {
  return (
    <footer className="relative bg-navy-deep w-full overflow-hidden grain" role="contentinfo">
      <div className="px-6 pt-20 pb-10 md:px-20 md:pt-24 md:pb-12 max-w-[1440px] mx-auto relative z-10">
        <div className="flex flex-col gap-12 md:flex-row md:justify-between">
          <FadeUp className="flex flex-col gap-5 max-w-xs">
            <Link href="/" className="flex items-center gap-2 group" aria-label="Aspire Proptech Home">
              <span className="font-serif text-2xl font-bold text-gold group-hover:text-gold-light transition-colors">
                ASPIRE
              </span>
              <span className="text-[10px] text-gold/40 tracking-[0.25em] uppercase">
                PROPTECH
              </span>
            </Link>
            <p className="text-sm text-white/30 leading-[1.8]">
              Strategic real estate sales, marketing, and consulting for
              residential projects in Bangalore.
            </p>
          </FadeUp>

          <StaggerContainer className="flex gap-16 md:gap-20" stagger={0.08}>
            <StaggerItem className="flex flex-col gap-4">
              <span className="text-[11px] font-semibold text-white/20 tracking-[0.15em] uppercase">
                Company
              </span>
              {companyLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/40 hover:text-gold transition-colors duration-300 animated-underline w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </StaggerItem>
            <StaggerItem className="flex flex-col gap-4">
              <span className="text-[11px] font-semibold text-white/20 tracking-[0.15em] uppercase">
                Resources
              </span>
              {resourceLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/40 hover:text-gold transition-colors duration-300 animated-underline w-fit"
                >
                  {link.label}
                </Link>
              ))}
            </StaggerItem>
            <StaggerItem className="flex flex-col gap-4">
              <span className="text-[11px] font-semibold text-white/20 tracking-[0.15em] uppercase">
                Contact
              </span>
              <a
                href="mailto:hello@aspireprop.com"
                className="text-sm text-white/40 hover:text-gold transition-colors duration-300"
              >
                hello@aspireprop.com
              </a>
              <a
                href="tel:+919876543210"
                className="text-sm text-white/40 hover:text-gold transition-colors duration-300"
              >
                +91 98765 43210
              </a>
              <p className="text-sm text-white/25 leading-relaxed max-w-[200px]">
                Bangalore, Karnataka, India
              </p>
            </StaggerItem>
          </StaggerContainer>
        </div>

        <FadeIn delay={0.3}>
          <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center mt-20 pt-8 border-t border-white/[0.06]">
            <span className="text-[13px] text-white/20">
              &copy; {new Date().getFullYear()} Aspire Proptech. All rights
              reserved.
            </span>
            <div className="flex gap-6">
              {["LinkedIn", "Instagram", "Twitter"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-[13px] text-white/25 hover:text-gold transition-colors duration-300"
                  aria-label={social}
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </footer>
  );
}
