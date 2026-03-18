"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  FadeUp,
  FadeIn,
  SlideIn,
  RevealLine,
  StaggerContainer,
  StaggerItem,
  AnimatedCounter,
  MagneticButton,
} from "@/components/AnimationProvider";
import { SectionLabel } from "@/components/SectionLabel";

const stats = [
  { value: 25, suffix: "+", label: "Projects Delivered" },
  { value: 2000, suffix: "+", label: "Units Sold" },
  { value: 500, prefix: "₹", suffix: " Cr+", label: "Revenue Generated" },
  { value: 8, suffix: "+", label: "Years Experience" },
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
    tag: "Residential",
    location: "North Bangalore",
    name: "Avasa Northgate",
    desc: "Full marketing strategy, digital campaigns, and sales execution. 120+ units sold in Phase 1.",
    metrics: [
      { value: "120+", label: "Units Sold" },
      { value: "₹85 Cr", label: "Revenue" },
    ],
  },
  {
    tag: "Plotted Development",
    location: "East Bangalore",
    name: "Greenfield Estates",
    desc: "Branding, positioning, and pre-launch campaign management. Sold out within 4 months.",
    metrics: [
      { value: "80", label: "Plots Sold" },
      { value: "4 mo", label: "Sell-out" },
    ],
  },
  {
    tag: "Premium Villa",
    location: "South Bangalore",
    name: "Serene Villas",
    desc: "Complete project launch strategy, lead generation, and on-ground sales support.",
    metrics: [
      { value: "45", label: "Villas Sold" },
      { value: "₹120 Cr", label: "Revenue" },
    ],
  },
];

const whyAspire = [
  {
    title: "Deep Market Knowledge",
    desc: "We understand Bangalore's micro-markets, buyer psychology, and competitive landscape intimately.",
  },
  {
    title: "Outcome-Driven Approach",
    desc: "We measure success in units sold and revenue generated — not just impressions and clicks.",
  },
  {
    title: "Full-Stack Execution",
    desc: "From strategy to on-ground sales, we own the entire pipeline so nothing falls through the cracks.",
  },
  {
    title: "Developer-First Mindset",
    desc: "We're your strategic partner, not a vendor. We think like developers and act like owners.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-navy flex flex-col items-center justify-center px-6 py-28 md:px-20 md:py-36 lg:py-44 overflow-hidden grain">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          <motion.div
            className="absolute top-20 right-20 w-[300px] h-[300px] rounded-full bg-gold/[0.03] blur-[100px]"
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-20 left-20 w-[400px] h-[400px] rounded-full bg-gold/[0.02] blur-[120px]"
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Subtle grid */}
          <div className="absolute inset-0 opacity-[0.02]" style={{
            backgroundImage: `linear-gradient(rgba(201,169,110,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,169,110,0.3) 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
          }} />
        </div>

        <div className="relative z-10 flex flex-col items-center gap-8 max-w-[900px]">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <SectionLabel>Strategic Real Estate Partners</SectionLabel>
          </motion.div>

          <div className="overflow-hidden">
            <motion.h1
              className="font-serif text-4xl md:text-6xl lg:text-[72px] font-bold text-white text-center leading-[1.05] tracking-tight"
              initial={{ y: 100 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              We don&apos;t just market properties.{" "}
              <span className="text-gold italic">We launch real estate brands.</span>
            </motion.h1>
          </div>

          <motion.p
            className="text-base md:text-lg text-white/40 text-center leading-relaxed max-w-[600px]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            Aspire Proptech is Bangalore&apos;s trusted sales, marketing, and
            consulting partner for residential real estate developers and
            landowners.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 w-full sm:w-auto pt-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.8 }}
          >
            <MagneticButton>
              <Link
                href="/contact"
                className="flex items-center justify-center px-10 py-4 bg-gold rounded-sm text-navy text-sm font-semibold tracking-wider uppercase btn-glow hover:bg-gold-light transition-all duration-300 w-full sm:w-auto"
              >
                Start a Conversation
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link
                href="/projects"
                className="flex items-center justify-center px-10 py-4 border border-white/15 rounded-sm text-white text-sm font-medium tracking-wide hover:border-gold/50 hover:text-gold transition-all duration-300 w-full sm:w-auto"
              >
                View Our Work
              </Link>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center pt-1.5">
            <motion.div
              className="w-1 h-2 bg-gold rounded-full"
              animate={{ opacity: [1, 0.3, 1], y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>
      </section>

      {/* Stats */}
      <section className="bg-white px-6 py-12 md:px-20 md:py-16" aria-label="Key statistics">
        <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 max-w-[1280px] mx-auto" stagger={0.15}>
          {stats.map((stat, i) => (
            <StaggerItem
              key={i}
              className="flex flex-col items-center gap-2 py-4 md:py-0 md:border-r md:last:border-r-0 border-sand"
            >
              <AnimatedCounter
                target={stat.value}
                prefix={stat.prefix || ""}
                suffix={stat.suffix}
                className="font-serif text-3xl md:text-5xl font-bold text-navy tabular-nums"
              />
              <span className="text-[11px] md:text-[13px] text-muted tracking-[0.1em] uppercase">
                {stat.label}
              </span>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* About Snapshot */}
      <section className="bg-cream px-6 py-20 md:px-20 md:py-32">
        <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20 max-w-[1280px] mx-auto">
          <SlideIn direction="left" className="flex flex-col gap-6 flex-1">
            <SectionLabel>Who We Are</SectionLabel>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-navy leading-[1.1]">
              A strategic partner for{" "}
              <span className="text-gold italic">real estate developers.</span>
            </h2>
            <p className="text-base text-muted leading-[1.8]">
              Aspire Proptech works alongside developers, landowners, and brands
              to plan, market, and sell residential real estate projects across
              Bangalore. We bring together strategy, digital marketing, and
              on-ground sales execution to deliver measurable outcomes.
            </p>
            <Link
              href="/about"
              className="flex items-center gap-3 pt-2 group w-fit"
            >
              <span className="text-sm font-semibold text-navy tracking-wide animated-underline">
                Learn more about us
              </span>
              <motion.span
                className="text-gold"
                whileHover={{ x: 4 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                &rarr;
              </motion.span>
            </Link>
          </SlideIn>

          <SlideIn direction="right" className="flex-1 w-full">
            <div className="relative group">
              <div className="w-full h-72 md:h-[460px] bg-sand rounded-lg overflow-hidden flex items-center justify-center img-zoom">
                <span className="text-sm text-muted">
                  Aspire Team / Office Image
                </span>
              </div>
              {/* Decorative frame */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-gold/20 rounded-lg -z-10 group-hover:border-gold/40 transition-colors duration-500" />
            </div>
          </SlideIn>
        </div>
      </section>

      {/* Services */}
      <section className="relative bg-navy px-6 py-20 md:px-20 md:py-32 overflow-hidden grain">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-gold/[0.02] blur-[150px]" />
        <div className="flex flex-col gap-12 md:gap-20 max-w-[1280px] mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-6">
            <FadeUp className="flex flex-col gap-4 max-w-[560px]">
              <SectionLabel>What We Do</SectionLabel>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-white leading-[1.1]">
                End-to-end real estate{" "}
                <span className="text-gold italic">marketing and sales.</span>
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <Link href="/services" className="flex items-center gap-3 group w-fit">
                <span className="text-sm font-semibold text-white/60 tracking-wide animated-underline hover:text-white transition-colors">
                  All services
                </span>
                <span className="text-gold">&rarr;</span>
              </Link>
            </FadeUp>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5" stagger={0.08}>
            {services.map((s) => (
              <StaggerItem key={s.num}>
                <motion.div
                  className="flex flex-col gap-4 p-8 md:p-10 border border-white/[0.06] rounded-lg group cursor-default h-full"
                  whileHover={{
                    borderColor: "rgba(201, 169, 110, 0.2)",
                    backgroundColor: "rgba(201, 169, 110, 0.03)",
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="font-serif text-4xl text-gold/30 group-hover:text-gold/60 transition-colors duration-500">
                    {s.num}
                  </span>
                  <h3 className="text-lg font-semibold text-white group-hover:text-gold transition-colors duration-300">
                    {s.title}
                  </h3>
                  <p className="text-sm text-white/40 leading-relaxed group-hover:text-white/60 transition-colors duration-300">
                    {s.desc}
                  </p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Horizontal divider with animation */}
      <div className="bg-cream px-6 md:px-20 py-2">
        <FadeIn>
          <div className="shimmer-line h-[1px] w-full max-w-[1280px] mx-auto" />
        </FadeIn>
      </div>

      {/* Featured Projects */}
      <section className="bg-cream px-6 py-20 md:px-20 md:py-32">
        <div className="max-w-[1280px] mx-auto">
          <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4 mb-12 md:mb-16">
            <FadeUp className="flex flex-col gap-4 max-w-[560px]">
              <SectionLabel>Featured Projects</SectionLabel>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-navy leading-[1.1]">
                Projects that speak{" "}
                <span className="text-gold italic">for themselves.</span>
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <Link href="/projects" className="flex items-center gap-3 group w-fit">
                <span className="text-sm font-semibold text-navy tracking-wide animated-underline">
                  View all projects
                </span>
                <span className="text-gold">&rarr;</span>
              </Link>
            </FadeUp>
          </div>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-7" stagger={0.12}>
            {projects.map((p, i) => (
              <StaggerItem key={i}>
                <article className="flex flex-col rounded-lg overflow-hidden bg-white card-hover group">
                  <div className="w-full h-52 md:h-64 bg-sand flex items-center justify-center img-zoom relative">
                    <span className="text-sm text-muted relative z-10">
                      Project Image
                    </span>
                    <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/10 transition-colors duration-500" />
                  </div>
                  <div className="flex flex-col gap-3 p-6 md:p-7">
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] md:text-[11px] font-medium text-gold tracking-[0.12em] uppercase px-3 py-1 border border-gold/40 rounded-full">
                        {p.tag}
                      </span>
                      <span className="text-[11px] text-muted">
                        {p.location}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl md:text-2xl font-semibold text-navy leading-snug group-hover:text-gold transition-colors duration-300">
                      {p.name}
                    </h3>
                    <p className="text-[13px] md:text-sm text-muted leading-relaxed">
                      {p.desc}
                    </p>
                    <div className="flex gap-6 pt-3 mt-1 border-t border-sand">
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
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Why Aspire */}
      <section className="bg-white px-6 py-20 md:px-20 md:py-32">
        <div className="max-w-[1280px] mx-auto">
          <FadeUp className="flex flex-col items-center gap-4 mb-12 md:mb-20">
            <SectionLabel>Why Aspire</SectionLabel>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-navy leading-tight text-center">
              Built for developers who{" "}
              <span className="text-gold italic">want results.</span>
            </h2>
          </FadeUp>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10" stagger={0.1}>
            {whyAspire.map((item, i) => (
              <StaggerItem key={i}>
                <motion.div
                  className="flex flex-col gap-4 pt-8 border-t-2 border-gold/30 group cursor-default"
                  whileHover={{ borderColor: "#C9A96E" }}
                  transition={{ duration: 0.3 }}
                >
                  <span className="text-[40px] font-serif text-gold/20 leading-none group-hover:text-gold/40 transition-colors duration-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-lg font-semibold text-navy group-hover:text-gold transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-navy px-6 py-20 md:px-20 md:py-32 flex flex-col items-center overflow-hidden grain">
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold/[0.04] blur-[150px]"
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative z-10 flex flex-col items-center gap-6 md:gap-8 max-w-[700px]">
          <RevealLine>
            <SectionLabel>Ready to Launch?</SectionLabel>
          </RevealLine>

          <RevealLine delay={0.1}>
            <h2 className="font-serif text-3xl md:text-[56px] font-bold text-white text-center leading-[1.1]">
              Let&apos;s build your next{" "}
              <span className="text-gold italic">success story</span> together.
            </h2>
          </RevealLine>

          <FadeUp delay={0.3}>
            <p className="text-sm md:text-base text-white/40 text-center max-w-[500px] leading-relaxed">
              Whether you&apos;re launching a new project or looking to
              accelerate sales, we&apos;d love to hear from you.
            </p>
          </FadeUp>

          <FadeUp delay={0.4} className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5 w-full sm:w-auto pt-4">
            <MagneticButton>
              <Link
                href="/contact"
                className="flex items-center justify-center px-10 py-4 bg-gold rounded-sm text-navy text-sm font-semibold tracking-wider uppercase btn-glow hover:bg-gold-light transition-all duration-300 w-full sm:w-auto"
              >
                Get in Touch
              </Link>
            </MagneticButton>
            <MagneticButton>
              <a
                href="tel:+919876543210"
                className="flex items-center justify-center px-10 py-4 border border-white/15 rounded-sm text-white text-sm font-medium tracking-wide hover:border-gold/50 hover:text-gold transition-all duration-300 w-full sm:w-auto"
              >
                Call Us Now
              </a>
            </MagneticButton>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
