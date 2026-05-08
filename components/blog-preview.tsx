import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { BlogPost } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { AnimatedSection } from "@/components/ui/animated-section";
import { SectionHeading } from "@/components/ui/section-heading";

export function BlogPreview({
  eyebrow,
  title,
  description,
  viewAllLabel,
  readArticleLabel,
  blogs,
}: {
  eyebrow: string;
  title: string;
  description: string;
  viewAllLabel: string;
  readArticleLabel: string;
  blogs: BlogPost[];
}) {
  return (
    <AnimatedSection id="blog" className="px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow={eyebrow} title={title} description={description} />
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/8 px-5 py-3 text-sm font-medium text-text transition hover:bg-white/12"
          >
            {viewAllLabel}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {blogs.map((post) => (
            <Link
              href={`/blog/${post.slug}`}
              key={post.slug}
              className="group overflow-hidden rounded-[2rem] border border-white/12 bg-white/8 shadow-panel backdrop-blur-2xl transition duration-300 hover:-translate-y-1"
            >
              <img src={post.coverImage} alt={post.title} className="h-56 w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-text/50">
                  <span>{post.category}</span>
                  <span>{formatDate(post.publishedAt)}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl text-text">{post.title}</h3>
                <p className="mt-3 text-sm leading-6 text-text/65">{post.excerpt}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-text">
                  {readArticleLabel}
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
