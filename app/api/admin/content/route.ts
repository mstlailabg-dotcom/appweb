import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

import { hasActiveAdminSession } from "@/lib/auth";
import { getSiteContent, saveSiteContent } from "@/lib/storage";
import { contentSchema } from "@/lib/validators";

export async function GET() {
  if (!(await hasActiveAdminSession())) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const content = await getSiteContent();
  return NextResponse.json(content);
}

export async function PUT(request: Request) {
  if (!(await hasActiveAdminSession())) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = contentSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ message: "Content validation failed." }, { status: 400 });
  }

  await saveSiteContent(parsed.data);
  revalidatePath("/", "layout");
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath("/myrifat");

  return NextResponse.json({ message: "Content saved." });
}

