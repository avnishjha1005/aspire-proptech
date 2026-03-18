import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, getAllProjectSlugs, projects } from "@/data/projects";
import { SectionLabel } from "@/components/SectionLabel";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.name} — Case Study`,
    description: project.scope,
    openGraph: {
      title: `${project.name} — Case Study`,
      description: project.scope,
      type: "article",
      url: `https://aspireprop.com/projects/${slug}`,
      siteName: "Aspire Proptech",
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projects.length - 1 ? projects[currentIndex + 1] : null;

  return (
    <>
      {/* Hero */}
      <section className="relative bg-navy overflow-hidden">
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

        <div className="relative max-w-7xl mx-auto px-6 md:px-10 py-20 md:py-28 lg:py-32">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-gold transition-colors mb-8"
          >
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
                strokeWidth={2}
                d="M7 16l-4-4m0 0l4-4m-4 4h18"
              />
            </svg>
            All Projects
          </Link>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <span className="bg-gold/20 text-gold text-[10px] md:text-[11px] font-medium tracking-wider uppercase px-3 py-1.5 rounded-full">
                {project.type}
              </span>
              <span className="text-sm text-white/40">{project.location}</span>
            </div>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight">
              {project.name}
            </h1>

            <p className="text-base md:text-lg text-white/50 leading-relaxed max-w-[700px] mt-2">
              {project.scope}
            </p>
          </div>

          {/* Metrics Bar */}
          <div className="flex flex-wrap gap-8 md:gap-12 mt-12 pt-8 border-t border-white/10">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col gap-1">
                <span className="text-2xl md:text-3xl font-serif font-bold text-gold">
                  {metric.value}
                </span>
                <span className="text-xs tracking-wider uppercase text-white/40">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Image Placeholder */}
      <section className="bg-cream px-6 md:px-10 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="w-full aspect-[21/9] bg-sand rounded-lg flex items-center justify-center border border-sand">
            <div className="flex flex-col items-center gap-3 text-muted/40">
              <svg
                className="w-16 h-16"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1}
                  d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.41a2.25 2.25 0 013.182 0l2.909 2.91M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"
                />
              </svg>
              <span className="text-sm font-medium">Project Gallery</span>
            </div>
          </div>
        </div>
      </section>

      {/* Challenge, Solution, Results */}
      <section className="bg-cream px-6 py-16 md:px-10 md:py-24">
        <div className="max-w-4xl mx-auto flex flex-col gap-16 md:gap-20">
          <div className="flex flex-col md:flex-row gap-6 md:gap-12">
            <div className="md:w-1/3 flex-shrink-0">
              <SectionLabel>The Challenge</SectionLabel>
            </div>
            <div className="md:w-2/3">
              <p className="text-muted text-base md:text-lg leading-[1.8]">
                {project.challenge}
              </p>
            </div>
          </div>

          <div className="h-[1px] bg-sand" />

          <div className="flex flex-col md:flex-row gap-6 md:gap-12">
            <div className="md:w-1/3 flex-shrink-0">
              <SectionLabel>Our Solution</SectionLabel>
            </div>
            <div className="md:w-2/3">
              <p className="text-muted text-base md:text-lg leading-[1.8]">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="h-[1px] bg-sand" />

          <div className="flex flex-col md:flex-row gap-6 md:gap-12">
            <div className="md:w-1/3 flex-shrink-0">
              <SectionLabel>The Results</SectionLabel>
            </div>
            <div className="md:w-2/3">
              <p className="text-muted text-base md:text-lg leading-[1.8]">
                {project.results}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      {project.testimonial && (
        <section className="bg-navy px-6 py-16 md:px-10 md:py-24">
          <div className="max-w-3xl mx-auto flex flex-col items-center gap-6 text-center">
            <svg
              className="w-10 h-10 text-gold/30"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" />
            </svg>
            <blockquote className="font-serif text-xl md:text-2xl lg:text-3xl text-white leading-relaxed italic">
              &ldquo;{project.testimonial.quote}&rdquo;
            </blockquote>
            <div className="flex flex-col gap-1">
              <span className="text-sm font-medium text-gold">
                {project.testimonial.author}
              </span>
              <span className="text-xs text-white/40">
                {project.testimonial.role}
              </span>
            </div>
          </div>
        </section>
      )}

      {/* Project Navigation */}
      <section className="bg-white px-6 py-12 md:px-10 md:py-16">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              className="group flex items-center gap-3 hover:text-gold transition-colors"
            >
              <svg
                className="w-5 h-5 text-muted group-hover:text-gold transition-colors"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16l-4-4m0 0l4-4m-4 4h18"
                />
              </svg>
              <div className="flex flex-col">
                <span className="text-xs text-muted uppercase tracking-wider">
                  Previous
                </span>
                <span className="font-serif text-sm md:text-base font-semibold text-navy group-hover:text-gold transition-colors">
                  {prevProject.name}
                </span>
              </div>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group flex items-center gap-3 text-right hover:text-gold transition-colors"
            >
              <div className="flex flex-col">
                <span className="text-xs text-muted uppercase tracking-wider">
                  Next
                </span>
                <span className="font-serif text-sm md:text-base font-semibold text-navy group-hover:text-gold transition-colors">
                  {nextProject.name}
                </span>
              </div>
              <svg
                className="w-5 h-5 text-muted group-hover:text-gold transition-colors"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4-4m4 4H3"
                />
              </svg>
            </Link>
          ) : (
            <div />
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy px-6 py-16 md:px-10 md:py-24">
        <div className="max-w-[800px] mx-auto flex flex-col items-center gap-6 text-center">
          <SectionLabel>Start Your Project</SectionLabel>
          <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight">
            Ready to create results like these for your project?
          </h2>
          <p className="text-base text-white/40 leading-relaxed max-w-[500px]">
            Let&apos;s discuss how we can bring the same strategy and execution
            discipline to your next launch.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold/90 text-navy font-semibold text-sm px-8 py-4 rounded-sm tracking-wider uppercase transition-colors"
            >
              Get in Touch
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white text-sm px-8 py-4 rounded-sm tracking-wide transition-colors"
            >
              View All Projects
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
