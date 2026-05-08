import { NextResponse } from "next/server";

import { hasActiveAdminSession } from "@/lib/auth";
import { getWaitlist } from "@/lib/storage";

export async function GET() {
  if (!(await hasActiveAdminSession())) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const waitlist = await getWaitlist();
  return NextResponse.json(waitlist);
}

