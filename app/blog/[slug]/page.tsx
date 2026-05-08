import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { getBlogs, getSiteContent } from "@/lib/storage";
import { formatDate, renderRichText } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const blogs = await getBlogs();
  const post = blogs.find((entry) => entry.slug === slug);

  if (!post) {
    return { title: "Blog post not found" };
  }

  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [content, blogs] = await Promise.all([getSiteContent(), getBlogs()]);
  const post = blogs.find((entry) => entry.slug === slug);

  if (!post) {
    notFound();
  }

  const blocks = renderRichText(post.content);

  return (
    <main className="page-shell">
      <Navbar
        appName={content.appName}
        navItems={content.navItems}
        primaryLabel={content.hero.primaryCta}
        secondaryLabel={content.hero.secondaryCta}
      />
      <article className="px-4 pb-20 pt-14 sm:px-6 lg:pb-28 lg:pt-20">
        <div className="mx-auto max-w-4xl rounded-[2rem] border border-white/12 bg-white/8 p-6 shadow-panel backdrop-blur-2xl lg:p-10">
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.24em] text-text/50">
            <span>{post.category}</span>
            <span>{formatDate(post.publishedAt)}</span>
            <span>{post.readTime}</span>
          </div>
          <h1 className="mt-5 font-display text-4xl leading-tight text-text sm:text-5xl">{post.title}</h1>
          <p className="mt-4 text-lg leading-8 text-text/66">{post.excerpt}</p>
          <img src={post.coverImage} alt={post.title} className="mt-10 h-[26rem] w-full rounded-[1.8rem] object-cover" />
          <div className="mt-10 space-y-6">
            {blocks.map((block, index) =>
              block.type === "heading" ? (
                <h2 key={index} className="font-display text-3xl text-text">
                  {block.value}
                </h2>
              ) : (
                <p key={index} className="text-base leading-8 text-text/72">
                  {block.value}
                </p>
              ),
            )}
          </div>
        </div>
      </article>
      <Footer footer={content.footer} navItems={content.navItems} />
    </main>
  );
}

