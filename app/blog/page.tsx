import { BlogIndexPageClient } from "@/components/pages/blog-index-page-client";
import { getBlogs, getSiteContent } from "@/lib/storage";

export const dynamic = "force-dynamic";

export default async function BlogIndexPage() {
  const [content, blogs] = await Promise.all([getSiteContent(), getBlogs()]);

  return <BlogIndexPageClient content={content} blogs={blogs} />;
}
