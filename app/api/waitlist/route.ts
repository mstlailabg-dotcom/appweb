import crypto from "node:crypto";

import { getErrorMessage, jsonError, jsonSuccess } from "@/lib/api";
import { getWaitlist, saveWaitlist } from "@/lib/storage";
import { assertRateLimit, getClientIp, hashIp } from "@/lib/security";
import { waitlistSchema } from "@/lib/validators";

export async function POST(request: Request) {
  try {
    const ip = await getClientIp();
    const rateKey = `waitlist:${ip}`;

    if (!assertRateLimit(rateKey, 6, 1000 * 60 * 60)) {
      return jsonError("Too many submissions. Please try again later.", 429);
    }

    const body = await request.json();
    const parsed = waitlistSchema.safeParse(body);

    if (!parsed.success) {
      return jsonError("Please enter a valid name and email.", 400);
    }

    if (parsed.data.honey) {
      return jsonError("Submission rejected.", 400);
    }

    const waitlist = await getWaitlist();
    const existing = waitlist.find((entry) => entry.email.toLowerCase() === parsed.data.email.toLowerCase());

    if (existing) {
      return jsonSuccess({ message: "This email is already on the waitlist." });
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

    return jsonSuccess({ message: "Success." });
  } catch (error) {
    console.error("[/api/waitlist] Failed to store waitlist submission", error);
    return jsonError(getErrorMessage(error, "Unable to join the waitlist right now."), 500);
  }
}
