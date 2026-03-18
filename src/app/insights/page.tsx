import { Metadata } from "next";
import Link from "next/link";
import { SectionLabel } from "@/components/SectionLabel";
import { posts, categoryColors } from "@/data/posts";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Market intelligence, strategy frameworks, and on-the-ground perspectives from Bangalore's real estate marketing specialists.",
  openGraph: {
    title: "Insights — Aspire Proptech",
    description:
      "Real estate marketing insights, market analysis, and developer strategies from the Aspire team.",
    url: "https://aspireprop.com/insights",
  },
};

const categories = [
  "Market Analysis",
  "Developer Strategy",
  "Infrastructure",
  "Marketing Tips",
] as const;

export default function InsightsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy flex flex-col items-center justify-center px-6 py-20 md:px-20 md:py-28 lg:py-32">
        <div className="flex flex-col items-center gap-6 md:gap-8 max-w-[900px]">
          <SectionLabel>Blog &amp; Resources</SectionLabel>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-[64px] font-bold text-white text-center leading-[1.1] tracking-tight">
            Insights
          </h1>
          <p className="text-base md:text-lg text-white/50 text-center leading-relaxed max-w-[640px]">
            Market intelligence, strategy frameworks, and on-the-ground
            perspectives from Bangalore&apos;s real estate marketing specialists.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="bg-cream px-6 py-8 md:px-20 md:py-10 border-b border-sand">
        <div className="max-w-[1200px] mx-auto flex flex-wrap items-center gap-3">
          <span className="text-sm font-medium text-muted mr-2">Filter:</span>
          {categories.map((cat) => (
            <span
              key={cat}
              className="px-4 py-2 text-xs font-medium tracking-wider uppercase border border-sand rounded-sm text-muted hover:border-gold hover:text-gold transition-colors cursor-pointer"
            >
              {cat}
            </span>
          ))}
        </div>
      </section>

      {/* Posts Grid */}
      <section className="bg-cream px-6 py-16 md:px-20 md:py-24">
        <div className="max-w-[1200px] mx-auto">
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
            role="list"
            aria-label="Blog posts"
          >
            {posts.map((post) => {
              const formattedDate = new Date(post.date).toLocaleDateString(
                "en-IN",
                { year: "numeric", month: "long", day: "numeric" }
              );

              return (
                <article
                  key={post.slug}
                  role="listitem"
                  className="group flex flex-col bg-white rounded-sm border border-sand hover:border-gold/40 transition-colors overflow-hidden"
                >
                  {/* Image Placeholder */}
                  <div className="w-full aspect-[16/10] bg-sand flex items-center justify-center">
                    <svg
                      className="w-10 h-10 text-muted/30"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={1.5}
                        d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.41a2.25 2.25 0 013.182 0l2.909 2.91m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5z"
                      />
                    </svg>
                  </div>

                  {/* Content */}
                  <div className="flex flex-col gap-3 p-6 md:p-7 flex-1">
                    <div className="flex items-center gap-3">
                      <span
                        className={`px-3 py-1 text-[10px] font-semibold tracking-wider uppercase rounded-sm ${categoryColors[post.category]}`}
                      >
                        {post.category}
                      </span>
                      <span className="text-xs text-muted">
                        {post.readingTime}
                      </span>
                    </div>
                    <h2 className="font-serif text-lg md:text-xl font-bold text-navy leading-snug group-hover:text-gold transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-muted text-sm leading-relaxed flex-1">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <time className="text-xs text-muted" dateTime={post.date}>
                        {formattedDate}
                      </time>
                      <Link
                        href={`/insights/${post.slug}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-gold tracking-wider uppercase hover:gap-3 transition-all"
                        aria-label={`Read more about ${post.title}`}
                      >
                        Read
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
                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                          />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="bg-navy px-6 py-16 md:px-20 md:py-24">
        <div className="max-w-[800px] mx-auto flex flex-col items-center gap-6 md:gap-8 text-center">
          <SectionLabel>Stay Updated</SectionLabel>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Get insights delivered to your inbox.
          </h2>
          <p className="text-base md:text-lg text-white/50 leading-relaxed max-w-[560px]">
            Join 500+ developers and marketing leaders who receive our
            fortnightly newsletter on Bangalore real estate trends.
          </p>
          <Link
            href="/contact"
            className="flex items-center justify-center px-9 py-4 bg-gold rounded-sm text-navy text-sm font-semibold tracking-wider uppercase hover:bg-gold/90 transition-colors mt-2"
          >
            Subscribe Now
          </Link>
        </div>
      </section>
    </>
  );
}
