import { Metadata } from "next";
import Link from "next/link";
import { SectionLabel } from "@/components/SectionLabel";

export const metadata: Metadata = {
  title: "Services",
  description:
    "End-to-end marketing, branding, and sales solutions built exclusively for residential real estate developers in Bangalore.",
  openGraph: {
    title: "Our Services — Aspire Proptech",
    description:
      "Real estate marketing strategy, digital campaigns, lead generation, branding, sales funnel design, and project launch orchestration.",
    url: "https://aspireprop.com/services",
  },
};

const services = [
  {
    num: "01",
    title: "Real Estate Marketing Strategy",
    description:
      "We build comprehensive go-to-market strategies tailored to each project's unique positioning, target demographic, and competitive landscape. From market research and buyer persona development to pricing strategy and channel planning, every element is designed to maximize absorption velocity and revenue per square foot.",
  },
  {
    num: "02",
    title: "Digital Marketing Campaigns",
    description:
      "High-performance digital advertising across search, social, and programmatic channels — all optimized for the real estate buyer journey. We manage everything from creative production and media buying to A/B testing and attribution modeling, ensuring every rupee spent drives measurable pipeline.",
  },
  {
    num: "03",
    title: "Lead Generation Systems",
    description:
      "Systematic lead capture and nurturing funnels built to convert online interest into qualified site visits. Our tech-enabled approach combines landing page optimization, CRM automation, and multi-touch follow-up sequences that keep prospects engaged from first click to booking.",
  },
  {
    num: "04",
    title: "Branding & Positioning",
    description:
      "Project naming, visual identity design, and market positioning that differentiates your development in a crowded landscape. We craft brand narratives that resonate with target buyers, supported by premium collateral — from brochures and signage to immersive digital experiences.",
  },
  {
    num: "05",
    title: "Sales Funnel Design",
    description:
      "End-to-end buyer journey mapping from first touchpoint to final booking, optimized at every stage for conversion. We design and implement sales processes, train on-ground teams, and deploy technology to reduce drop-offs, shorten sales cycles, and improve close rates.",
  },
  {
    num: "06",
    title: "Project Launch Strategy",
    description:
      "Full-stack launch orchestration — from pre-launch buzz building and channel partner activation to launch-day event execution and post-launch momentum management. We treat every launch as a campaign with clear milestones, KPIs, and contingency plans.",
  },
];

const processSteps = [
  {
    num: "01",
    title: "Discovery & Audit",
    description:
      "We begin with a deep dive into your project — location analysis, competitive benchmarking, buyer profiling, and a candid assessment of where you stand today.",
  },
  {
    num: "02",
    title: "Strategy & Roadmap",
    description:
      "Based on our findings, we build a custom go-to-market plan with clear timelines, budgets, channel strategies, and projected outcomes.",
  },
  {
    num: "03",
    title: "Execution & Launch",
    description:
      "Our team takes ownership of execution — creative production, media deployment, CRM setup, sales team coordination, and launch management.",
  },
  {
    num: "04",
    title: "Optimize & Scale",
    description:
      "We continuously monitor performance, refine campaigns, and scale what works. Monthly reviews keep you aligned on progress and ROI.",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy flex flex-col items-center justify-center px-6 py-20 md:px-20 md:py-28 lg:py-32">
        <div className="flex flex-col items-center gap-6 md:gap-8 max-w-[900px]">
          <SectionLabel>What We Do</SectionLabel>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-[64px] font-bold text-white text-center leading-[1.1] tracking-tight">
            Our Services
          </h1>
          <p className="text-base md:text-lg text-white/50 text-center leading-relaxed max-w-[640px]">
            End-to-end marketing, branding, and sales solutions built
            exclusively for residential real estate developers in Bangalore.
          </p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="bg-cream px-6 py-16 md:px-20 md:py-24">
        <div className="max-w-[1200px] mx-auto flex flex-col gap-20 md:gap-28">
          {services.map((service, i) => {
            const isEven = i % 2 === 0;
            return (
              <div
                key={service.num}
                className={`flex flex-col gap-8 md:gap-16 ${
                  isEven ? "md:flex-row" : "md:flex-row-reverse"
                } items-center`}
              >
                {/* Text */}
                <div className="flex-1 flex flex-col gap-4 md:gap-6">
                  <span className="font-serif text-5xl md:text-[72px] font-bold text-gold/20 leading-none">
                    {service.num}
                  </span>
                  <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-navy leading-tight">
                    {service.title}
                  </h2>
                  <p className="text-muted text-base md:text-lg leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Visual Placeholder */}
                <div className="flex-1 w-full">
                  <div className="w-full aspect-[4/3] bg-sand rounded-sm flex items-center justify-center">
                    <span className="font-serif text-3xl md:text-4xl font-bold text-gold/30">
                      {service.num}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Process */}
      <section className="bg-navy px-6 py-16 md:px-20 md:py-24">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col items-center gap-6 mb-14 md:mb-20">
            <SectionLabel>How We Work</SectionLabel>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center leading-tight">
              Our Process
            </h2>
            <p className="text-base md:text-lg text-white/50 text-center leading-relaxed max-w-[600px]">
              A proven, repeatable framework that takes your project from
              concept to sold-out — with full transparency at every stage.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {processSteps.map((step) => (
              <div
                key={step.num}
                className="border border-white/10 rounded-sm p-8 md:p-10 flex flex-col gap-4 hover:border-gold/40 transition-colors"
              >
                <span className="font-serif text-4xl md:text-5xl font-bold text-gold/30 leading-none">
                  {step.num}
                </span>
                <h3 className="font-serif text-xl md:text-2xl font-bold text-white leading-tight">
                  {step.title}
                </h3>
                <p className="text-white/50 text-base leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-cream px-6 py-16 md:px-20 md:py-24">
        <div className="max-w-[800px] mx-auto flex flex-col items-center gap-6 md:gap-8 text-center">
          <SectionLabel>Ready to Start?</SectionLabel>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy leading-tight">
            Let&apos;s build a strategy that sells.
          </h2>
          <p className="text-muted text-base md:text-lg leading-relaxed max-w-[560px]">
            Whether you&apos;re launching a new project or looking to accelerate
            an existing one, we&apos;d love to understand your goals and show
            you what&apos;s possible.
          </p>
          <Link
            href="/contact"
            className="flex items-center justify-center px-9 py-4 bg-gold rounded-sm text-navy text-sm font-semibold tracking-wider uppercase hover:bg-gold/90 transition-colors mt-2"
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </>
  );
}
