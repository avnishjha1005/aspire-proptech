import Link from "next/link";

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
    <footer className="bg-navy-deep w-full" role="contentinfo">
      <div className="px-6 pt-16 pb-10 md:px-20 md:pt-20 md:pb-10">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="flex flex-col gap-4 max-w-xs">
            <Link href="/" className="flex items-center gap-2" aria-label="Aspire Proptech Home">
              <span className="font-serif text-2xl font-bold text-gold">ASPIRE</span>
              <span className="text-[10px] text-gold/70 tracking-[0.25em] uppercase">PROPTECH</span>
            </Link>
            <p className="text-sm text-white/40 leading-relaxed">
              Strategic real estate sales, marketing, and consulting for residential projects in Bangalore.
            </p>
          </div>

          <div className="flex gap-16 md:gap-20">
            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold text-white/30 tracking-[0.15em] uppercase">
                Company
              </span>
              {companyLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold text-white/30 tracking-[0.15em] uppercase">
                Resources
              </span>
              {resourceLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-xs font-semibold text-white/30 tracking-[0.15em] uppercase">
                Contact
              </span>
              <a
                href="mailto:hello@aspireprop.com"
                className="text-sm text-white/60 hover:text-white transition-colors"
              >
                hello@aspireprop.com
              </a>
              <a
                href="tel:+919876543210"
                className="text-sm text-white/60 hover:text-white transition-colors"
              >
                +91 98765 43210
              </a>
              <p className="text-sm text-white/40 leading-relaxed max-w-[200px]">
                Bangalore, Karnataka, India
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center mt-16 pt-8 border-t border-white/[0.08]">
          <span className="text-[13px] text-white/30">
            &copy; {new Date().getFullYear()} Aspire Proptech. All rights reserved.
          </span>
          <div className="flex gap-6">
            <a href="#" className="text-[13px] text-white/40 hover:text-white transition-colors" aria-label="LinkedIn">
              LinkedIn
            </a>
            <a href="#" className="text-[13px] text-white/40 hover:text-white transition-colors" aria-label="Instagram">
              Instagram
            </a>
            <a href="#" className="text-[13px] text-white/40 hover:text-white transition-colors" aria-label="Twitter">
              Twitter
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
