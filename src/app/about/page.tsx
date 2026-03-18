import { Metadata } from "next";
import Link from "next/link";
import { SectionLabel } from "@/components/SectionLabel";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Aspire Proptech — Bangalore's trusted real estate sales, marketing, and consulting firm helping developers and landowners build successful projects.",
  openGraph: {
    title: "About Aspire Proptech",
    description:
      "A real estate sales, marketing, and consulting firm rooted in Bangalore — built to help developers turn vision into velocity.",
    url: "https://aspireprop.com/about",
  },
};

const values = [
  {
    num: "01",
    title: "Integrity First",
    desc: "We build relationships on transparency and trust. Every recommendation we make is rooted in what is genuinely best for our clients and their buyers.",
  },
  {
    num: "02",
    title: "Market Obsession",
    desc: "We study Bangalore's real estate micro-markets obsessively — pricing trends, buyer demographics, competitive positioning — so our strategies are always grounded in reality.",
  },
  {
    num: "03",
    title: "Execution Excellence",
    desc: "Strategy without execution is just a document. We pride ourselves on meticulous, on-ground delivery that turns plans into sold-out projects.",
  },
  {
    num: "04",
    title: "Long-term Partnerships",
    desc: "We don't chase one-off deals. We invest in multi-project relationships where our success is measured by our clients' sustained growth.",
  },
];

const approach = [
  {
    title: "Research & Discovery",
    desc: "We begin every engagement with deep market research — understanding the location, target buyer, competitive landscape, and pricing dynamics before a single rupee is spent.",
  },
  {
    title: "Strategy & Positioning",
    desc: "We craft a differentiated positioning and go-to-market strategy that gives the project a clear identity in Bangalore's crowded real estate market.",
  },
  {
    title: "Launch & Execution",
    desc: "From digital campaigns and lead generation to on-ground sales teams and channel partner networks, we orchestrate every element of the launch.",
  },
  {
    title: "Optimize & Scale",
    desc: "We continuously monitor performance data, optimize funnels, and scale what works — ensuring sustained velocity from pre-launch through final close.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="bg-navy flex flex-col items-center justify-center px-6 py-20 md:px-20 md:py-28 lg:py-32"
        aria-label="About hero"
      >
        <div className="flex flex-col items-center gap-6 md:gap-8 max-w-[900px]">
          <SectionLabel>Who We Are</SectionLabel>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-[64px] font-bold text-white text-center leading-[1.1] tracking-tight">
            About Aspire Proptech
          </h1>
          <p className="text-base md:text-lg text-white/50 text-center leading-relaxed max-w-[640px]">
            A real estate sales, marketing, and consulting firm rooted in
            Bangalore — built to help developers and landowners turn vision into
            velocity.
          </p>
        </div>
      </section>

      {/* Company Background */}
      <section
        className="bg-cream px-6 py-16 md:px-20 md:py-24"
        aria-label="Company background"
      >
        <div className="max-w-[1100px] mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-start">
          <div className="flex flex-col gap-4">
            <SectionLabel>Our Story</SectionLabel>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy leading-tight">
              Built in Bangalore, for Bangalore&apos;s real estate market
            </h2>
          </div>
          <div className="flex flex-col gap-6">
            <p className="text-base md:text-lg text-muted leading-relaxed">
              Aspire Proptech was founded with a singular conviction: that
              Bangalore&apos;s residential real estate market deserves a
              strategic partner who understands both the art of marketing and
              the science of selling homes.
            </p>
            <p className="text-base md:text-lg text-muted leading-relaxed">
              We operate at the intersection of sales, marketing, and
              consulting — helping developers and landowners navigate every
              stage from land assessment and project positioning to full-stack
              launch execution and sales closure. Over the years, we have
              partnered with leading developers across North, East, and South
              Bangalore to deliver projects worth hundreds of crores.
            </p>
            <p className="text-base md:text-lg text-muted leading-relaxed">
              What sets us apart is our refusal to work like a traditional
              agency. We think like developers, act like owners, and measure
              success by the only metric that matters — units sold and revenue
              generated.
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Philosophy */}
      <section
        className="bg-white px-6 py-16 md:px-20 md:py-24"
        aria-label="Vision and philosophy"
      >
        <div className="max-w-[1100px] mx-auto flex flex-col gap-12 md:gap-16">
          <div className="flex flex-col items-center gap-4 text-center">
            <SectionLabel>Vision &amp; Philosophy</SectionLabel>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy leading-tight max-w-[700px]">
              Redefining how real estate is marketed and sold in India
            </h2>
            <p className="text-base md:text-lg text-muted leading-relaxed max-w-[640px]">
              We believe the Indian real estate industry is ready for a new
              standard of professionalism — one where data-driven strategy,
              brand thinking, and relentless execution come together to
              create outcomes that matter.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {values.map((v) => (
              <div
                key={v.num}
                className="flex flex-col gap-3 p-6 md:p-8 bg-cream rounded-sm border border-sand"
              >
                <span className="text-xs font-medium text-gold tracking-widest">
                  {v.num}
                </span>
                <h3 className="font-serif text-xl md:text-2xl font-semibold text-navy">
                  {v.title}
                </h3>
                <p className="text-sm md:text-base text-muted leading-relaxed">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership / Founder */}
      <section
        className="bg-navy px-6 py-16 md:px-20 md:py-24"
        aria-label="Leadership"
      >
        <div className="max-w-[1100px] mx-auto grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Placeholder image */}
          <div className="relative aspect-[4/5] w-full max-w-[440px] mx-auto md:mx-0 bg-navy-deep rounded-sm overflow-hidden flex items-center justify-center border border-white/10">
            <div className="flex flex-col items-center gap-3 text-white/20">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-16 h-16"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span className="text-xs tracking-wider uppercase">
                Photo Coming Soon
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <SectionLabel>Leadership</SectionLabel>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-white leading-tight">
              Driven by conviction, grounded in experience
            </h2>
            <p className="text-base md:text-lg text-white/50 leading-relaxed">
              Aspire Proptech is led by a founder who brings deep operational
              experience in Bangalore&apos;s residential real estate ecosystem —
              from land sourcing and feasibility analysis to full-scale project
              marketing and sales execution.
            </p>
            <p className="text-base md:text-lg text-white/50 leading-relaxed">
              Having worked closely with developers, landowners, and channel
              partners across the city, our leadership team understands the
              nuances that make or break a project launch. This hands-on
              experience informs everything we do — from the strategies we
              design to the teams we assemble on the ground.
            </p>
            <div className="flex flex-col gap-1 pt-4 border-t border-white/10">
              <span className="text-sm font-medium text-gold tracking-wide">
                Founder &amp; Managing Director
              </span>
              <span className="font-serif text-lg text-white">
                Aspire Proptech
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Approach to Real Estate Marketing */}
      <section
        className="bg-cream px-6 py-16 md:px-20 md:py-24"
        aria-label="Our approach"
      >
        <div className="max-w-[1100px] mx-auto flex flex-col gap-12 md:gap-16">
          <div className="flex flex-col items-center gap-4 text-center">
            <SectionLabel>Our Approach</SectionLabel>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-navy leading-tight max-w-[700px]">
              A proven framework for launching and selling real estate
            </h2>
            <p className="text-base md:text-lg text-muted leading-relaxed max-w-[640px]">
              Every project is different, but our methodology is consistent.
              We follow a structured, four-phase approach that turns raw
              potential into market-ready momentum.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {approach.map((step, i) => (
              <div
                key={step.title}
                className="flex gap-5 p-6 md:p-8 bg-white rounded-sm border border-sand"
              >
                <span className="font-serif text-4xl md:text-5xl font-bold text-sand leading-none shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-serif text-xl md:text-2xl font-semibold text-navy">
                    {step.title}
                  </h3>
                  <p className="text-sm md:text-base text-muted leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="bg-navy px-6 py-16 md:px-20 md:py-24"
        aria-label="Get in touch"
      >
        <div className="max-w-[800px] mx-auto flex flex-col items-center gap-6 md:gap-8 text-center">
          <SectionLabel>Let&apos;s Work Together</SectionLabel>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Ready to launch your next project with a team that delivers?
          </h2>
          <p className="text-base md:text-lg text-white/50 leading-relaxed max-w-[560px]">
            Whether you are a developer planning a new launch or a landowner
            exploring your options, we would love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 w-full sm:w-auto pt-4">
            <Link
              href="/contact"
              className="flex items-center justify-center px-9 py-4 bg-gold rounded-sm text-navy text-sm font-semibold tracking-wider uppercase hover:bg-gold/90 transition-colors w-full sm:w-auto"
            >
              Start a Conversation
            </Link>
            <Link
              href="/services"
              className="flex items-center justify-center px-9 py-4 border border-white/20 rounded-sm text-white text-sm font-medium tracking-wide hover:border-white/40 transition-colors w-full sm:w-auto"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
