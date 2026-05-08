import { NextResponse } from "next/server";

import { createAdminSession, isInstalled, verifyAdmin } from "@/lib/auth";
import { assertRateLimit, getClientIp } from "@/lib/security";
import { loginSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const ip = await getClientIp();
  if (!assertRateLimit(`login:${ip}`, 12, 1000 * 60 * 30)) {
    return NextResponse.json({ message: "Too many login attempts. Please wait a bit." }, { status: 429 });
  }

  if (!(await isInstalled())) {
    return NextResponse.json({ message: "Admin setup has not been completed yet." }, { status: 400 });
  }

  const body = await request.json();
  const parsed = loginSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ message: "Please provide a valid email and password." }, { status: 400 });
  }

  const valid = await verifyAdmin(parsed.data.email, parsed.data.password);
  if (!valid) {
    return NextResponse.json({ message: "Invalid credentials." }, { status: 401 });
  }

  await createAdminSession();

  return NextResponse.json({ message: "Logged in" });
}

