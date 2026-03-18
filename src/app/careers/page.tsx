import { Metadata } from "next";
import { SectionLabel } from "@/components/SectionLabel";
import { CareerForm } from "@/components/CareerForm";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Aspire Proptech — Bangalore's most results-driven real estate marketing team. View open positions and apply today.",
  openGraph: {
    title: "Careers at Aspire Proptech",
    description:
      "We're building the most results-driven real estate marketing team in Bangalore. View open roles.",
    url: "https://aspireprop.com/careers",
  },
};

const openRoles = [
  {
    title: "Marketing Manager",
    location: "Bangalore, India",
    type: "Full-time",
    description:
      "Lead end-to-end marketing campaigns for residential real estate projects. You'll own strategy, execution, and performance across digital and offline channels — working directly with developer clients.",
  },
  {
    title: "Digital Marketing Specialist",
    location: "Bangalore, India",
    type: "Full-time",
    description:
      "Plan, execute, and optimize paid media campaigns across Google, Meta, and programmatic platforms. Deep knowledge of lead-generation funnels and A/B testing is essential.",
  },
  {
    title: "Business Development Associate",
    location: "Bangalore, India",
    type: "Full-time",
    description:
      "Identify and build relationships with real estate developers across Bangalore. You'll drive new business acquisition through outreach, presentations, and strategic networking.",
  },
  {
    title: "Content Strategist",
    location: "Bangalore, India",
    type: "Full-time",
    description:
      "Craft compelling narratives for project brands — from website copy and brochure content to social media campaigns and thought-leadership articles that position our clients as market leaders.",
  },
];

const benefits = [
  {
    title: "Growth-First Culture",
    description:
      "We invest in your development with mentorship, learning budgets, and clear career progression paths.",
  },
  {
    title: "Real Impact",
    description:
      "Work on projects that shape Bangalore's skyline. See the direct results of your strategy in units sold and revenue generated.",
  },
  {
    title: "Collaborative Team",
    description:
      "A small, senior team where your voice matters. No bureaucracy — just smart people solving interesting problems together.",
  },
  {
    title: "Competitive Compensation",
    description:
      "Market-leading salary, performance bonuses, health insurance, and flexible work arrangements.",
  },
];

export default function CareersPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy flex flex-col items-center justify-center px-6 py-20 md:px-20 md:py-28 lg:py-32">
        <div className="flex flex-col items-center gap-6 md:gap-8 max-w-[900px]">
          <SectionLabel>Careers</SectionLabel>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-[64px] font-bold text-white text-center leading-[1.1] tracking-tight">
            Join Our Team
          </h1>
          <p className="text-base md:text-lg text-white/50 text-center leading-relaxed max-w-[640px]">
            We&apos;re building the most results-driven real estate marketing
            team in Bangalore. If you thrive on ownership, impact, and working
            with ambitious people — we want to hear from you.
          </p>
        </div>
      </section>

      {/* Why Aspire */}
      <section className="bg-cream px-6 py-16 md:px-20 md:py-24">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col items-center gap-6 mb-14 md:mb-20">
            <SectionLabel>Why Aspire</SectionLabel>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy text-center leading-tight">
              More than a workplace.
            </h2>
            <p className="text-base md:text-lg text-muted text-center leading-relaxed max-w-[600px]">
              At Aspire, you won&apos;t just execute tasks — you&apos;ll own outcomes.
              We operate at the intersection of real estate, technology, and
              marketing, giving you exposure to high-stakes projects that
              move fast and demand creative thinking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="border border-sand rounded-sm p-8 md:p-10 flex flex-col gap-4 hover:border-gold/40 transition-colors bg-white"
              >
                <h3 className="font-serif text-xl md:text-2xl font-bold text-navy leading-tight">
                  {benefit.title}
                </h3>
                <p className="text-muted text-base leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="bg-white px-6 py-16 md:px-20 md:py-24">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col items-center gap-6 mb-14 md:mb-20">
            <SectionLabel>Open Positions</SectionLabel>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-navy text-center leading-tight">
              Current Openings
            </h2>
          </div>

          <div
            className="flex flex-col gap-6"
            role="list"
            aria-label="Open positions"
          >
            {openRoles.map((role) => (
              <div
                key={role.title}
                role="listitem"
                className="border border-sand rounded-sm p-7 md:p-10 flex flex-col md:flex-row md:items-center gap-6 hover:border-gold/40 transition-colors"
              >
                <div className="flex-1 flex flex-col gap-3">
                  <h3 className="font-serif text-xl md:text-2xl font-bold text-navy leading-tight">
                    {role.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted">
                    <span className="flex items-center gap-1.5">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                        />
                      </svg>
                      {role.location}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        aria-hidden="true"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      {role.type}
                    </span>
                  </div>
                  <p className="text-muted text-sm md:text-base leading-relaxed">
                    {role.description}
                  </p>
                </div>
                <div className="flex-shrink-0">
                  <a
                    href="#apply"
                    className="inline-flex items-center justify-center px-7 py-3.5 bg-gold rounded-sm text-navy text-sm font-semibold tracking-wider uppercase hover:bg-gold/90 transition-colors"
                    aria-label={`Apply now for ${role.title} position`}
                  >
                    Apply Now
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section
        id="apply"
        className="bg-navy px-6 py-16 md:px-20 md:py-24 scroll-mt-20"
        aria-label="Application form"
      >
        <div className="max-w-[800px] mx-auto flex flex-col items-center gap-8">
          <div className="text-center flex flex-col gap-4">
            <SectionLabel>Apply Now</SectionLabel>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Submit Your Application
            </h2>
            <p className="text-base md:text-lg text-white/50 leading-relaxed max-w-[560px] mx-auto">
              Whether you see an open role that fits or want to send a general
              application, we&apos;d love to hear from you.
            </p>
          </div>

          <CareerForm positions={openRoles.map((r) => r.title)} />
        </div>
      </section>
    </>
  );
}
