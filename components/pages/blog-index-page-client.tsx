"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { useLocalizedSiteContent } from "@/hooks/use-localized-site-content";
import type { BlogPost, SiteContent } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export function BlogIndexPageClient({ content, blogs }: { content: SiteContent; blogs: BlogPost[] }) {
  const t = useTranslations();
  const localizedContent = useLocalizedSiteContent(content);

  return (
    <main className="page-shell">
      <Navbar
        appName={localizedContent.appName}
        navItems={localizedContent.navItems}
        primaryLabel={localizedContent.hero.primaryCta}
        secondaryLabel={localizedContent.hero.secondaryCta}
      />
      <section className="px-4 pb-20 pt-14 sm:px-6 lg:pb-28 lg:pt-20">
        <div className="mx-auto max-w-7xl">
          <span className="inline-flex rounded-full border border-white/12 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-text/55">
            {t("BlogIndex.eyebrow")}
          </span>
          <h1 className="mt-5 font-display text-5xl text-text sm:text-6xl">{t("BlogIndex.title")}</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-text/65">{t("BlogIndex.description")}</p>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {blogs.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group overflow-hidden rounded-[2rem] border border-white/12 bg-white/8 shadow-panel backdrop-blur-2xl transition duration-300 hover:-translate-y-1"
              >
                <img src={post.coverImage} alt={post.title} className="h-60 w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-text/50">
                    <span>{post.category}</span>
                    <span>{formatDate(post.publishedAt)}</span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl text-text">{post.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-text/65">{post.excerpt}</p>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-text">
                    {t("BlogIndex.readArticle")}
                    <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <Footer footer={localizedContent.footer} navItems={localizedContent.navItems} />
    </main>
  );
}
