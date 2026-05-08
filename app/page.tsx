import { HomePageClient } from "@/components/pages/home-page-client";
import { getBlogs, getSiteContent } from "@/lib/storage";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [content, blogs] = await Promise.all([getSiteContent(), getBlogs()]);

  return <HomePageClient content={content} blogs={blogs} />;
}
