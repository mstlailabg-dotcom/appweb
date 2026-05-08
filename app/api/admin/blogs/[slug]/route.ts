import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { hasActiveAdminSession } from "@/lib/auth";
import { getBlogs, saveBlogs } from "@/lib/storage";
import { sanitizeSlug } from "@/lib/security";
import { blogSchema } from "@/lib/validators";

export async function PUT(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  if (!(await hasActiveAdminSession())) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { slug: currentSlug } = await params;
  const body = await request.json();
  const parsed = blogSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ message: "Blog validation failed." }, { status: 400 });
  }

  const blogs = await getBlogs();
  const nextSlug = sanitizeSlug(parsed.data.slug || parsed.data.title);
  const index = blogs.findIndex((entry) => entry.slug === currentSlug);

  if (index === -1) {
    return NextResponse.json({ message: "Blog not found." }, { status: 404 });
  }

  const duplicate = blogs.some((entry, entryIndex) => entry.slug === nextSlug && entryIndex !== index);
  if (duplicate) {
    return NextResponse.json({ message: "Another blog already uses this slug." }, { status: 400 });
  }

  blogs[index] = { ...parsed.data, slug: nextSlug };
  await saveBlogs(blogs);

  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath(`/blog/${currentSlug}`);
  revalidatePath(`/blog/${nextSlug}`);
  revalidatePath("/myrifat");

  return NextResponse.json({ message: "Blog updated.", slug: nextSlug });
}

export async function DELETE(_: Request, { params }: { params: Promise<{ slug: string }> }) {
  if (!(await hasActiveAdminSession())) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await params;
  const blogs = await getBlogs();
  const filtered = blogs.filter((entry) => entry.slug !== slug);

  if (filtered.length === blogs.length) {
    return NextResponse.json({ message: "Blog not found." }, { status: 404 });
  }

  await saveBlogs(filtered);
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/myrifat");

  return NextResponse.json({ message: "Blog deleted." });
}

