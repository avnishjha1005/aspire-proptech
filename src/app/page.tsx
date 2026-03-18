import Link from "next/link";
import { SectionLabel } from "@/components/SectionLabel";

const stats = [
  { value: "25+", label: "Projects Delivered" },
  { value: "2000+", label: "Units Sold" },
  { value: "₹500 Cr+", label: "Revenue Generated" },
  { value: "8+", label: "Years Experience" },
];

const services = [
  { num: "01", title: "Marketing Strategy", desc: "Comprehensive go-to-market plans tailored for residential real estate launches in Bangalore." },
  { num: "02", title: "Digital Campaigns", desc: "High-performance digital advertising across search, social, and programmatic channels." },
  { num: "03", title: "Lead Generation", desc: "Systematic lead capture and nurturing funnels designed to convert interest into site visits." },
  { num: "04", title: "Branding & Positioning", desc: "Project naming, identity design, and positioning that differentiates in a crowded market." },
  { num: "05", title: "Sales Funnel Design", desc: "End-to-end buyer journey mapping from first click to booking, optimized for conversion." },
  { num: "06", title: "Project Launch", desc: "Full-stack launch orchestration — from pre-launch buzz to on-ground sales execution." },
];

const projects = [
  {
    tag: "Residential", location: "North Bangalore", name: "Avasa Northgate",
    desc: "Full marketing strategy, digital campaigns, and sales execution. 120+ units sold in Phase 1.",
    metrics: [{ value: "120+", label: "Units Sold" }, { value: "₹85 Cr", label: "Revenue" }],
  },
  {
    tag: "Plotted Development", location: "East Bangalore", name: "Greenfield Estates",
    desc: "Branding, positioning, and pre-launch campaign management. Sold out within 4 months.",
    metrics: [{ value: "80", label: "Plots Sold" }, { value: "4 mo", label: "Sell-out" }],
  },
  {
    tag: "Premium Villa", location: "South Bangalore", name: "Serene Villas",
    desc: "Complete project launch strategy, lead generation, and on-ground sales support.",
    metrics: [{ value: "45", label: "Villas Sold" }, { value: "₹120 Cr", label: "Revenue" }],
  },
];

const whyAspire = [
  { title: "Deep Market Knowledge", desc: "We understand Bangalore's micro-markets, buyer psychology, and competitive landscape intimately." },
  { title: "Outcome-Driven Approach", desc: "We measure success in units sold and revenue generated — not just impressions and clicks." },
  { title: "Full-Stack Execution", desc: "From strategy to on-ground sales, we own the entire pipeline so nothing falls through the cracks." },
  { title: "Developer-First Mindset", desc: "We're your strategic partner, not a vendor. We think like developers and act like owners." },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy flex flex-col items-center justify-center px-6 py-20 md:px-20 md:py-28 lg:py-32">
        <div className="flex flex-col items-center gap-6 md:gap-8 max-w-[900px]">
          <SectionLabel>Strategic Real Estate Partners</SectionLabel>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-[64px] font-bold text-white text-center leading-[1.1] tracking-tight">
            We don&apos;t just market properties. We launch real estate brands.
          </h1>
          <p className="text-base md:text-lg text-white/50 text-center leading-relaxed max-w-[640px]">
            Aspire Proptech is Bangalore&apos;s trusted sales, marketing, and consulting partner for residential real estate developers and landowners.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 w-full sm:w-auto pt-4">
            <Link
              href="/contact"
              className="flex items-center justify-center px-9 py-4 bg-gold rounded-sm text-navy text-sm font-semibold tracking-wider uppercase hover:bg-gold/90 transition-colors w-full sm:w-auto"
            >
              Start a Conversation
            </Link>
            <Link
              href="/projects"
              className="flex items-center justify-center px-9 py-4 border border-white/20 rounded-sm text-white text-sm font-medium tracking-wide hover:border-white/40 transition-colors w-full sm:w-auto"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white px-6 py-10 md:px-20 md:py-12" aria-label="Key statistics">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center gap-1 py-4 md:py-0 md:border-r md:last:border-r-0 border-sand">
              <span className="font-serif text-3xl md:text-[42px] font-bold text-navy">
                {stat.value}
              </span>
              <span className="text-[11px] md:text-[13px] text-muted tracking-[0.1em] uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* About Snapshot */}
      <section className="bg-cream px-6 py-16 md:px-20 md:py-28">
        <div className="flex flex-col md:flex-row items-start gap-10 md:gap-20">
          <div className="flex flex-col gap-6 flex-1">
            <SectionLabel>Who We Are</SectionLabel>
            <h2 className="font-serif text-3xl md:text-[44px] font-bold text-navy leading-tight">
              A strategic partner for real estate developers.
            </h2>
            <p className="text-base text-muted leading-relaxed">
              Aspire Proptech works alongside developers, landowners, and brands to plan, market, and sell residential real estate projects across Bangalore. We bring together strategy, digital marketing, and on-ground sales execution to deliver measurable outcomes.
            </p>
            <Link href="/about" className="flex items-center gap-2 pt-2 group">
              <span className="text-sm font-semibold text-navy tracking-wide">
                Learn more about us
              </span>
              <span className="text-lg text-gold group-hover:translate-x-1 transition-transform">
                &rarr;
              </span>
            </Link>
          </div>
          <div className="flex-1 w-full h-60 md:h-[420px] bg-sand rounded flex items-center justify-center">
            <span className="text-sm text-muted">Aspire Team / Office Image</span>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-navy px-6 py-16 md:px-20 md:py-28">
        <div className="flex flex-col gap-8 md:gap-16">
          <div className="flex flex-col gap-4 max-w-[560px]">
            <SectionLabel>What We Do</SectionLabel>
            <h2 className="font-serif text-3xl md:text-[44px] font-bold text-white leading-tight">
              End-to-end real estate marketing and sales.
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {services.map((s) => (
              <div
                key={s.num}
                className="flex flex-col gap-3 md:gap-4 p-7 md:p-10 border border-white/[0.08] rounded"
              >
                <span className="font-serif text-3xl md:text-4xl text-gold/80">
                  {s.num}
                </span>
                <h3 className="text-base md:text-xl font-semibold text-white">
                  {s.title}
                </h3>
                <p className="text-[13px] md:text-sm text-white/50 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="bg-cream px-6 py-16 md:px-20 md:py-28">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-10 md:mb-12">
          <div className="flex flex-col gap-4 max-w-[560px]">
            <SectionLabel>Featured Projects</SectionLabel>
            <h2 className="font-serif text-3xl md:text-[44px] font-bold text-navy leading-tight">
              Projects that speak for themselves.
            </h2>
          </div>
          <Link href="/projects" className="flex items-center gap-2 group">
            <span className="text-sm font-semibold text-navy tracking-wide">
              View all projects
            </span>
            <span className="text-lg text-gold group-hover:translate-x-1 transition-transform">
              &rarr;
            </span>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {projects.map((p, i) => (
            <article
              key={i}
              className="flex flex-col rounded overflow-hidden bg-white"
            >
              <div className="w-full h-48 md:h-60 bg-sand flex items-center justify-center">
                <span className="text-sm text-muted">Project Image</span>
              </div>
              <div className="flex flex-col gap-3 p-5 md:p-6">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] md:text-[11px] font-medium text-gold tracking-[0.12em] uppercase px-2.5 py-1 border border-gold rounded-sm">
                    {p.tag}
                  </span>
                  <span className="text-[11px] text-muted">{p.location}</span>
                </div>
                <h3 className="font-serif text-xl md:text-[22px] font-semibold text-navy leading-snug">
                  {p.name}
                </h3>
                <p className="text-[13px] md:text-sm text-muted leading-relaxed">
                  {p.desc}
                </p>
                <div className="flex gap-6 pt-2">
                  {p.metrics.map((m, j) => (
                    <div key={j} className="flex flex-col gap-0.5">
                      <span className="text-lg md:text-xl font-bold text-navy">
                        {m.value}
                      </span>
                      <span className="text-[10px] md:text-[11px] text-muted uppercase tracking-wider">
                        {m.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Why Aspire */}
      <section className="bg-white px-6 py-16 md:px-20 md:py-28">
        <div className="flex flex-col items-center gap-4 mb-10 md:mb-16">
          <SectionLabel>Why Aspire</SectionLabel>
          <h2 className="font-serif text-3xl md:text-[44px] font-bold text-navy leading-tight text-center">
            Built for developers who want results.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-12">
          {whyAspire.map((item, i) => (
            <div
              key={i}
              className="flex flex-col gap-3 md:gap-4 pt-6 md:pt-10 border-t-2 border-gold"
            >
              <h3 className="text-base md:text-lg font-semibold text-navy">
                {item.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy px-6 py-16 md:px-20 md:py-24 flex flex-col items-center gap-6 md:gap-8">
        <SectionLabel>Ready to Launch?</SectionLabel>
        <h2 className="font-serif text-3xl md:text-5xl font-bold text-white text-center leading-tight max-w-[700px]">
          Let&apos;s build your next success story together.
        </h2>
        <p className="text-sm md:text-base text-white/50 text-center max-w-[500px] leading-relaxed">
          Whether you&apos;re launching a new project or looking to accelerate sales, we&apos;d love to hear from you.
        </p>
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 w-full sm:w-auto pt-2">
          <Link
            href="/contact"
            className="flex items-center justify-center px-9 py-4 bg-gold rounded-sm text-navy text-sm font-semibold tracking-wider uppercase hover:bg-gold/90 transition-colors w-full sm:w-auto"
          >
            Get in Touch
          </Link>
          <a
            href="tel:+919876543210"
            className="flex items-center justify-center px-9 py-4 border border-white/20 rounded-sm text-white text-sm font-medium tracking-wide hover:border-white/40 transition-colors w-full sm:w-auto"
          >
            Call Us Now
          </a>
        </div>
      </section>
    </>
  );
}
