import crypto from "node:crypto";
import { headers } from "next/headers";

type RateBucket = {
  count: number;
  resetAt: number;
};

declare global {
  var __mrChatsRateLimit: Map<string, RateBucket> | undefined;
}

const rateStore = globalThis.__mrChatsRateLimit ?? new Map<string, RateBucket>();
globalThis.__mrChatsRateLimit = rateStore;

export async function getClientIp() {
  const headerStore = await headers();
  return (
    headerStore.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headerStore.get("x-real-ip") ||
    "local"
  );
}

export function hashIp(ip: string) {
  return crypto.createHash("sha256").update(ip).digest("hex");
}

export function assertRateLimit(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const existing = rateStore.get(key);

  if (!existing || existing.resetAt <= now) {
    rateStore.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  if (existing.count >= limit) {
    return false;
  }

  existing.count += 1;
  rateStore.set(key, existing);
  return true;
}

export function sanitizeSlug(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

