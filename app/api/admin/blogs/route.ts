import { revalidatePath } from "next/cache";

import { getErrorMessage, jsonError, jsonSuccess } from "@/lib/api";
import { hasActiveAdminSession } from "@/lib/auth";
import { getBlogs, saveBlogs } from "@/lib/storage";
import { sanitizeSlug } from "@/lib/security";
import { blogSchema } from "@/lib/validators";

export async function GET() {
  try {
    if (!(await hasActiveAdminSession())) {
      return jsonError("Unauthorized", 401);
    }

    const blogs = await getBlogs();
    return jsonSuccess({ blogs });
  } catch (error) {
    console.error("[/api/admin/blogs] Failed to load blogs", error);
    return jsonError(getErrorMessage(error, "Unable to load blogs."), 500);
  }
}

export async function POST(request: Request) {
  try {
    if (!(await hasActiveAdminSession())) {
      return jsonError("Unauthorized", 401);
    }

    const body = await request.json();
    const parsed = blogSchema.safeParse(body);

    if (!parsed.success) {
      return jsonError("Blog validation failed.", 400);
    }

    const blogs = await getBlogs();
    const slug = sanitizeSlug(parsed.data.slug || parsed.data.title);

    if (blogs.some((entry) => entry.slug === slug)) {
      return jsonError("A blog with this slug already exists.", 400);
    }

    blogs.unshift({ ...parsed.data, slug });
    await saveBlogs(blogs);

    revalidatePath("/");
    revalidatePath("/blog");
    revalidatePath(`/blog/${slug}`);
    revalidatePath("/myrifat");

    return jsonSuccess({ message: "Blog created.", slug });
  } catch (error) {
    console.error("[/api/admin/blogs] Failed to create blog", error);
    return jsonError(getErrorMessage(error, "Unable to save the blog."), 500);
  }
}
