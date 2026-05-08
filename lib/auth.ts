import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import crypto from "node:crypto";

import { getAdminConfig, getSessions, saveAdminConfig, saveSessions } from "@/lib/storage";

const SESSION_COOKIE = "mr_admin_session";
const SESSION_MS = 1000 * 60 * 60 * 24 * 7;

function hashToken(token: string) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export async function isInstalled() {
  const config = await getAdminConfig();
  return config.installed;
}

export async function installAdmin(email: string, password: string) {
  const passwordHash = await bcrypt.hash(password, 12);
  await saveAdminConfig({
    installed: true,
    email: email.toLowerCase(),
    passwordHash,
    storageMode: "supabase",
    createdAt: new Date().toISOString(),
  });
}

export async function verifyAdmin(email: string, password: string) {
  const config = await getAdminConfig();
  if (!config.installed || config.email !== email.toLowerCase()) {
    return false;
  }

  return bcrypt.compare(password, config.passwordHash);
}

export async function createAdminSession() {
  const token = crypto.randomBytes(32).toString("hex");
  const now = Date.now();
  const sessions = await getSessions();
  sessions.push({
    tokenHash: hashToken(token),
    createdAt: new Date(now).toISOString(),
    expiresAt: new Date(now + SESSION_MS).toISOString(),
  });
  await saveSessions(sessions);

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: SESSION_MS / 1000,
  });
}

export async function clearAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (token) {
    const sessions = await getSessions();
    const filtered = sessions.filter((entry) => entry.tokenHash !== hashToken(token));
    await saveSessions(filtered);
  }
  cookieStore.delete(SESSION_COOKIE);
}

export async function hasActiveAdminSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) {
    return false;
  }

  const sessions = await getSessions();
  const now = Date.now();
  const active = sessions.filter((entry) => new Date(entry.expiresAt).getTime() > now);

  if (active.length !== sessions.length) {
    await saveSessions(active);
  }

  return active.some((entry) => entry.tokenHash === hashToken(token));
}

export async function requireAdminSession() {
  const installed = await isInstalled();
  if (!installed) {
    redirect("/myrifat?setup=1");
  }

  const authed = await hasActiveAdminSession();
  if (!authed) {
    redirect("/myrifat");
  }
}
