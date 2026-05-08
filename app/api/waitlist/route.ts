import crypto from "node:crypto";
import { NextResponse } from "next/server";

import { getWaitlist, saveWaitlist } from "@/lib/storage";
import { assertRateLimit, getClientIp, hashIp } from "@/lib/security";
import { waitlistSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const ip = await getClientIp();
  const rateKey = `waitlist:${ip}`;

  if (!assertRateLimit(rateKey, 6, 1000 * 60 * 60)) {
    return NextResponse.json({ message: "Too many submissions. Please try again later." }, { status: 429 });
  }

  const body = await request.json();
  const parsed = waitlistSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ message: "Please enter a valid name and email." }, { status: 400 });
  }

  if (parsed.data.honey) {
    return NextResponse.json({ message: "Submission rejected." }, { status: 400 });
  }

  const waitlist = await getWaitlist();
  const existing = waitlist.find((entry) => entry.email.toLowerCase() === parsed.data.email.toLowerCase());

  if (existing) {
    return NextResponse.json({ message: "This email is already on the waitlist." }, { status: 200 });
  }

  waitlist.unshift({
    id: crypto.randomUUID(),
    name: parsed.data.name.trim(),
    email: parsed.data.email.toLowerCase().trim(),
    message: parsed.data.message?.trim() || "",
    createdAt: new Date().toISOString(),
    ipHash: hashIp(ip),
  });

  await saveWaitlist(waitlist);

  return NextResponse.json({ message: "Success" });
}

