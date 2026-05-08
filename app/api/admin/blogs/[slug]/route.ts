import { revalidatePath } from "next/cache";

import { getErrorMessage, jsonError, jsonSuccess } from "@/lib/api";
import { hasActiveAdminSession } from "@/lib/auth";
import { getBlogs, saveBlogs } from "@/lib/storage";
import { sanitizeSlug } from "@/lib/security";
import { blogSchema } from "@/lib/validators";

export async function PUT(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    if (!(await hasActiveAdminSession())) {
      return jsonError("Unauthorized", 401);
    }

    const { slug: currentSlug } = await params;
    const body = await request.json();
    const parsed = blogSchema.safeParse(body);

    if (!parsed.success) {
      return jsonError("Blog validation failed.", 400);
    }

    const blogs = await getBlogs();
    const nextSlug = sanitizeSlug(parsed.data.slug || parsed.data.title);
    const index = blogs.findIndex((entry) => entry.slug === currentSlug);

    if (index === -1) {
      return jsonError("Blog not found.", 404);
    }

    const duplicate = blogs.some((entry, entryIndex) => entry.slug === nextSlug && entryIndex !== index);
    if (duplicate) {
      return jsonError("Another blog already uses this slug.", 400);
    }

    blogs[index] = { ...parsed.data, slug: nextSlug };
    await saveBlogs(blogs);

    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/blog/${currentSlug}`);
    revalidatePath(`/blog/${nextSlug}`);
    revalidatePath("/myrifat");

    return jsonSuccess({ message: "Blog updated.", slug: nextSlug });
  } catch (error) {
    console.error("[/api/admin/blogs/[slug]] Failed to update blog", error);
    return jsonError(getErrorMessage(error, "Unable to update the blog."), 500);
  }
}

export async function DELETE(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    if (!(await hasActiveAdminSession())) {
      return jsonError("Unauthorized", 401);
    }

    const { slug } = await params;
    const blogs = await getBlogs();
    const filtered = blogs.filter((entry) => entry.slug !== slug);

    if (filtered.length === blogs.length) {
      return jsonError("Blog not found.", 404);
    }

    await saveBlogs(filtered);
    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/blog/${slug}`);
    revalidatePath("/myrifat");

    return jsonSuccess({ message: "Blog deleted." });
  } catch (error) {
    console.error("[/api/admin/blogs/[slug]] Failed to delete blog", error);
    return jsonError(getErrorMessage(error, "Unable to delete the blog."), 500);
  }
}
