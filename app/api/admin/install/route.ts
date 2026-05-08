import { NextResponse } from "next/server";

import { createAdminSession, installAdmin, isInstalled } from "@/lib/auth";
import { assertRateLimit, getClientIp } from "@/lib/security";
import { installSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const ip = await getClientIp();
  if (!assertRateLimit(`install:${ip}`, 5, 1000 * 60 * 60)) {
    return NextResponse.json({ message: "Too many attempts. Please try again later." }, { status: 429 });
  }

  if (await isInstalled()) {
    return NextResponse.json({ message: "Admin is already configured." }, { status: 400 });
  }

  const body = await request.json();
  const parsed = installSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ message: "Please provide a valid email and password." }, { status: 400 });
  }

  await installAdmin(parsed.data.email, parsed.data.password);
  await createAdminSession();

  return NextResponse.json({ message: "Installed" });
}

