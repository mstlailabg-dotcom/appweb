import type { MetadataRoute } from "next";

import { getBlogs } from "@/lib/storage";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const blogs = await getBlogs();

  return [
    { url: "https://mrchats.example", changeFrequency: "weekly", priority: 1 },
    { url: "https://mrchats.example/blog", changeFrequency: "weekly", priority: 0.8 },
    ...blogs.map((post) => ({
      url: `https://mrchats.example/blog/${post.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
