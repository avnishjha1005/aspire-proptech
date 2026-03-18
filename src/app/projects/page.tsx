import { Metadata } from "next";
import Link from "next/link";
import { SectionLabel } from "@/components/SectionLabel";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Our Projects",
  description:
    "Explore our portfolio of successful real estate projects across Bangalore — from premium residences to plotted developments. 25+ projects delivered, 2000+ units sold.",
  openGraph: {
    title: "Our Projects — Aspire Proptech",
    description:
      "Case studies of successful real estate launches across Bangalore with measurable outcomes.",
    url: "https://aspireprop.com/projects",
  },
};

export default function ProjectsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-navy text-white overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]">
          <div
            className="h-full w-full"
            style={{
              backgroundImage:
                "linear-gradient(#C9A96E 1px, transparent 1px), linear-gradient(90deg, #C9A96E 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-28 md:py-40">
          <SectionLabel>Portfolio</SectionLabel>

          <h1 className="mt-4 font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight leading-[1.1]">
            Our Projects
          </h1>

          <p className="mt-6 max-w-2xl text-base md:text-lg text-white/70 leading-relaxed">
            A curated look at the residential launches, plotted developments,
            and premium communities we have taken to market across Bangalore —
            with measurable outcomes at every stage.
          </p>

          <div className="mt-10 flex flex-wrap gap-8">
            {[
              { value: "25+", label: "Projects Delivered" },
              { value: "2,000+", label: "Units Sold" },
              { value: "₹500 Cr+", label: "Revenue Generated" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl md:text-3xl font-serif text-gold">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs tracking-wide uppercase text-white/50">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Grid */}
      <section className="bg-cream max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28">
        <div className="text-center mb-14 md:mb-20">
          <SectionLabel>Case Studies</SectionLabel>
          <h2 className="mt-3 font-serif text-3xl md:text-4xl text-navy tracking-tight">
            Featured Case Studies
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-muted text-sm md:text-base leading-relaxed">
            Each project represents a tailored strategy — from brand creation to
            the final unit sold. Here is what the numbers look like.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Link
              key={project.slug}
              href={`/projects/${project.slug}`}
              className="group"
            >
              <article className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
                {/* Image Placeholder */}
                <div className="relative aspect-[4/3] bg-sand overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg
                      className="w-10 h-10 text-muted/30"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1}
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.41a2.25 2.25 0 013.182 0l2.909 2.91M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"
                      />
                    </svg>
                  </div>

                  {/* Type Tag */}
                  <span className="absolute top-4 left-4 bg-navy/90 backdrop-blur text-white text-[10px] md:text-[11px] font-medium tracking-wider uppercase px-3 py-1.5 rounded-full">
                    {project.type}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 md:p-7 flex flex-col flex-1">
                  <p className="text-[11px] text-muted tracking-wide uppercase">
                    {project.location}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl md:text-2xl text-navy leading-snug group-hover:text-gold transition-colors duration-300">
                    {project.name}
                  </h3>

                  {/* Scope */}
                  <div className="mt-4 flex-1">
                    <p className="text-[10px] font-medium text-gold tracking-[0.15em] uppercase mb-1.5">
                      Scope of Involvement
                    </p>
                    <p className="text-sm text-muted leading-relaxed line-clamp-3">
                      {project.scope}
                    </p>
                  </div>

                  {/* Metrics */}
                  <div className="mt-5 pt-5 border-t border-sand">
                    <div className="grid grid-cols-3 gap-3">
                      {project.metrics.map((metric) => (
                        <div key={metric.label}>
                          <p className="text-lg md:text-xl font-serif text-navy">
                            {metric.value}
                          </p>
                          <p className="mt-0.5 text-[10px] md:text-[11px] text-muted tracking-wide uppercase">
                            {metric.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* View Case Study link */}
                  <div className="mt-5 pt-4 border-t border-sand flex items-center justify-between">
                    <span className="text-xs font-semibold text-gold tracking-wider uppercase group-hover:tracking-[0.2em] transition-all">
                      View Case Study
                    </span>
                    <svg
                      className="w-4 h-4 text-gold group-hover:translate-x-1 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy text-white">
        <div className="max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28 text-center">
          <SectionLabel>Start Your Project</SectionLabel>

          <h2 className="mt-4 font-serif text-3xl sm:text-4xl md:text-5xl tracking-tight leading-tight">
            Ready to add your project
            <br className="hidden sm:block" /> to this portfolio?
          </h2>

          <p className="mt-5 max-w-lg mx-auto text-white/60 text-sm md:text-base leading-relaxed">
            Whether you are launching a new phase or repositioning existing
            inventory, we bring the strategy and execution to deliver results.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold/90 text-navy font-semibold text-sm px-8 py-3.5 rounded-sm tracking-wider uppercase transition-colors duration-200"
            >
              Get in Touch
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                />
              </svg>
            </Link>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white text-sm px-8 py-3.5 rounded-sm tracking-wide transition-colors duration-200"
            >
              Explore Our Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
