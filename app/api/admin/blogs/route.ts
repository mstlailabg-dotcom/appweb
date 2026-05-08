import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { hasActiveAdminSession } from "@/lib/auth";
import { getBlogs, saveBlogs } from "@/lib/storage";
import { sanitizeSlug } from "@/lib/security";
import { blogSchema } from "@/lib/validators";

export async function GET() {
  if (!(await hasActiveAdminSession())) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const blogs = await getBlogs();
  return NextResponse.json(blogs);
}

export async function POST(request: Request) {
  if (!(await hasActiveAdminSession())) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = blogSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ message: "Blog validation failed." }, { status: 400 });
  }

  const blogs = await getBlogs();
  const slug = sanitizeSlug(parsed.data.slug || parsed.data.title);

  if (blogs.some((entry) => entry.slug === slug)) {
    return NextResponse.json({ message: "A blog with this slug already exists." }, { status: 400 });
  }

  blogs.unshift({ ...parsed.data, slug });
  await saveBlogs(blogs);

  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/myrifat");

  return NextResponse.json({ message: "Blog created.", slug });
}

