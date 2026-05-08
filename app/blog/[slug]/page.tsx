import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { BlogDetailPageClient } from "@/components/pages/blog-detail-page-client";
import { getBlogs, getSiteContent } from "@/lib/storage";

export const dynamic = "force-dynamic";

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

  return <BlogDetailPageClient content={content} post={post} />;
}
