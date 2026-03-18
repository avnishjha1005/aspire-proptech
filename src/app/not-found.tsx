import Link from "next/link";
import { SectionLabel } from "@/components/SectionLabel";

export default function NotFound() {
  return (
    <section className="bg-navy flex flex-col items-center justify-center px-6 py-28 md:px-20 md:py-40 min-h-[60vh]">
      <div className="flex flex-col items-center gap-6 max-w-[600px] text-center">
        <span className="font-serif text-[120px] md:text-[160px] font-bold text-gold/10 leading-none">
          404
        </span>
        <SectionLabel>Page Not Found</SectionLabel>
        <h1 className="font-serif text-3xl md:text-4xl font-bold text-white leading-tight -mt-4">
          This page doesn&apos;t exist.
        </h1>
        <p className="text-base text-white/40 leading-relaxed">
          The page you&apos;re looking for may have been moved, deleted, or
          never existed. Let&apos;s get you back on track.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-4">
          <Link
            href="/"
            className="flex items-center justify-center px-8 py-3.5 bg-gold rounded-sm text-navy text-sm font-semibold tracking-wider uppercase hover:bg-gold/90 transition-colors"
          >
            Go Home
          </Link>
          <Link
            href="/contact"
            className="flex items-center justify-center px-8 py-3.5 border border-white/20 rounded-sm text-white text-sm font-medium tracking-wide hover:border-white/40 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
