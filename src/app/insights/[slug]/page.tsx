import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug, getAllPostSlugs, posts, categoryColors } from "@/data/posts";
import { BlogPostSchema } from "@/components/StructuredData";
import { SectionLabel } from "@/components/SectionLabel";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      authors: [post.author.name],
      url: `https://aspireprop.com/insights/${slug}`,
      siteName: "Aspire Proptech",
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const formattedDate = new Date(post.date).toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const relatedPosts = posts
    .filter((p) => p.category === post.category && p.slug !== post.slug)
    .slice(0, 2);

  const contentSections = post.content.split("\n\n").map((block, i) => {
    if (block.startsWith("### ")) {
      return (
        <h3
          key={i}
          className="font-serif text-xl md:text-2xl font-semibold text-navy mt-8 mb-3 leading-tight"
        >
          {block.replace("### ", "")}
        </h3>
      );
    }
    if (block.startsWith("## ")) {
      return (
        <h2
          key={i}
          className="font-serif text-2xl md:text-3xl font-bold text-navy mt-10 mb-4 leading-tight"
        >
          {block.replace("## ", "")}
        </h2>
      );
    }
    if (block.startsWith("- ")) {
      const items = block.split("\n").filter((line) => line.startsWith("- "));
      return (
        <ul key={i} className="list-none space-y-2 my-4">
          {items.map((item, j) => {
            const text = item.replace("- ", "");
            const parts = text.split(/(\*\*[^*]+\*\*)/g);
            return (
              <li
                key={j}
                className="flex items-start gap-3 text-muted text-base leading-relaxed"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2.5 shrink-0" />
                <span>
                  {parts.map((part, k) =>
                    part.startsWith("**") && part.endsWith("**") ? (
                      <strong key={k} className="text-charcoal font-semibold">
                        {part.slice(2, -2)}
                      </strong>
                    ) : (
                      <span key={k}>{part}</span>
                    )
                  )}
                </span>
              </li>
            );
          })}
        </ul>
      );
    }
    const parts = block.split(/(\*\*[^*]+\*\*)/g);
    return (
      <p key={i} className="text-muted text-base md:text-lg leading-[1.8] mb-4">
        {parts.map((part, k) =>
          part.startsWith("**") && part.endsWith("**") ? (
            <strong key={k} className="text-charcoal font-semibold">
              {part.slice(2, -2)}
            </strong>
          ) : (
            <span key={k}>{part}</span>
          )
        )}
      </p>
    );
  });

  return (
    <>
      <BlogPostSchema
        title={post.title}
        description={post.excerpt}
        date={post.date}
        author={post.author.name}
        url={`https://aspireprop.com/insights/${slug}`}
      />

      {/* Hero */}
      <section className="bg-navy px-6 py-20 md:px-20 md:py-28 lg:py-32">
        <div className="max-w-[800px] mx-auto flex flex-col gap-6">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-gold transition-colors w-fit"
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
            Back to Insights
          </Link>

          <div className="flex items-center gap-3">
            <span
              className={`px-3 py-1 text-[10px] font-semibold tracking-wider uppercase rounded-sm ${categoryColors[post.category]}`}
            >
              {post.category}
            </span>
            <span className="text-sm text-white/40">{post.readingTime}</span>
          </div>

          <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-[1.15] tracking-tight">
            {post.title}
          </h1>

          <p className="text-base md:text-lg text-white/50 leading-relaxed">
            {post.excerpt}
          </p>

          <div className="flex items-center gap-4 pt-4 border-t border-white/10">
            <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
              <span className="text-sm font-semibold text-gold">
                {post.author.name.charAt(0)}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium text-white">
                {post.author.name}
              </span>
              <span className="text-xs text-white/40">
                {post.author.role} &middot; {formattedDate}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="bg-cream px-6 py-16 md:px-20 md:py-24">
        <div className="max-w-[720px] mx-auto">{contentSections}</div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="bg-white px-6 py-16 md:px-20 md:py-24">
          <div className="max-w-[1200px] mx-auto">
            <div className="flex flex-col items-center gap-4 mb-12">
              <SectionLabel>Related Insights</SectionLabel>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-navy text-center">
                Continue Reading
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/insights/${related.slug}`}
                  className="group flex flex-col gap-4 p-6 md:p-8 border border-sand rounded-sm hover:border-gold/40 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-3 py-1 text-[10px] font-semibold tracking-wider uppercase rounded-sm ${categoryColors[related.category]}`}
                    >
                      {related.category}
                    </span>
                    <span className="text-xs text-muted">
                      {related.readingTime}
                    </span>
                  </div>
                  <h3 className="font-serif text-lg md:text-xl font-bold text-navy leading-snug group-hover:text-gold transition-colors">
                    {related.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed line-clamp-2">
                    {related.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-navy px-6 py-16 md:px-20 md:py-24">
        <div className="max-w-[800px] mx-auto flex flex-col items-center gap-6 text-center">
          <SectionLabel>Get in Touch</SectionLabel>
          <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight">
            Want to discuss how these insights apply to your project?
          </h2>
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
