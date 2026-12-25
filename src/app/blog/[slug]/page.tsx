import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock } from "lucide-react";
import { blogPosts } from "@/data/blogs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GlowBackground from "@/components/GlowBackground";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) {
    return { title: "Story Not Found | S.B. Himel" };
  }
  return {
    title: `${post.title} | S.B. Himel`,
    description: post.excerpt,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="min-h-screen flex flex-col relative bg-background">
      <GlowBackground />
      <Navbar />

      <main className="flex-1 relative z-10 pt-28 pb-20 px-4 sm:px-6 lg:px-8">
        <article className="max-w-3xl mx-auto space-y-10">
          <Link
            href="/#blog"
            className="inline-flex items-center gap-2 text-white/65 hover:text-secondary transition-colors font-mono text-xs sm:text-sm uppercase tracking-wider"
          >
            <ArrowLeft size={15} /> Back to Stories
          </Link>

          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
              <span className="px-3 py-1 rounded-full bg-secondary/15 border border-secondary/30 text-secondary">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 text-white/55">
                <Clock size={13} />
                {post.date} · {post.readTime}
              </span>
            </div>

            <h1 className="headline-font text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
              {post.title}
            </h1>
            <p className="text-base sm:text-lg text-white/75 leading-relaxed">
              {post.excerpt}
            </p>
          </header>

          <div className="space-y-5 text-base sm:text-lg text-on-surface-variant leading-relaxed border-t border-white/10 pt-8">
            {post.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <section className="rounded-3xl bg-white/[0.03] border border-white/10 p-6 sm:p-8 space-y-4">
            <h2 className="headline-font text-xl font-bold text-white">
              Key Takeaways
            </h2>
            <ul className="space-y-2.5">
              {post.takeaways.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-white/85"
                >
                  <CheckCircle2
                    size={17}
                    className="text-emerald-400 shrink-0 mt-1"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </main>

      <Footer />
    </div>
  );
}
