import Link from "next/link";
import { ArrowRight, BookOpenText, Clock } from "lucide-react";
import { blogPosts } from "@/data/blogs";

export default function Blog() {
  return (
    <section id="blog" className="py-10 md:py-16 scroll-mt-20 border-t border-white/5">
      <div className="space-y-6 md:space-y-8">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-widest text-secondary">
            Writing &amp; Reflections
          </p>
          <h2 className="headline-font text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
            Learning <span className="text-secondary">Stories</span>
          </h2>
          <p className="text-on-surface-variant text-sm sm:text-base">
            Honest notes from balancing academic exams, assignments, and
            building backend-driven applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-secondary/35 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                  <span className="px-2.5 py-0.5 rounded-full bg-secondary/10 border border-secondary/25 text-secondary">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-white/50">
                    <Clock size={12} />
                    {post.date} · {post.readTime}
                  </span>
                </div>

                <h3 className="headline-font text-lg sm:text-xl font-bold text-white leading-snug">
                  {post.title}
                </h3>

                <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-3 border-t border-white/10">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white hover:text-secondary transition-colors"
                >
                  <BookOpenText size={15} />
                  Read Full Story
                  <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
