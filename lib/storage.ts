import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

import { defaultBlogs, defaultSiteContent } from "@/lib/default-content";
import type { AdminConfig, BlogPost, SessionRecord, SiteContent, WaitlistSubmission } from "@/lib/types";

const dataDir = path.join(process.cwd(), "data");
const siteDir = path.join(dataDir, "site");
const uploadsDir = path.join(process.cwd(), "public", "uploads");

export const filePaths = {
  content: path.join(siteDir, "content.json"),
  blogs: path.join(siteDir, "blogs.json"),
  waitlist: path.join(siteDir, "waitlist.json"),
  admin: path.join(siteDir, "admin.json"),
  sessions: path.join(siteDir, "sessions.json"),
};

const defaultAdmin: AdminConfig = {
  installed: false,
  email: "",
  passwordHash: "",
  storageMode: "json",
  createdAt: "",
};

async function safeRead<T>(filePath: string, fallback: T): Promise<T> {
  try {
    const raw = await readFile(filePath, "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function atomicWrite(filePath: string, value: unknown) {
  const tempPath = `${filePath}.tmp`;
  const payload = JSON.stringify(value, null, 2);
  await writeFile(tempPath, payload, "utf8");
  await rename(tempPath, filePath);
}

export async function ensureDataFiles() {
  await mkdir(siteDir, { recursive: true });
  await mkdir(uploadsDir, { recursive: true });

  const seedTasks = [
    [filePaths.content, defaultSiteContent],
    [filePaths.blogs, defaultBlogs],
    [filePaths.waitlist, []],
    [filePaths.admin, defaultAdmin],
    [filePaths.sessions, []],
  ] as const;

  await Promise.all(
    seedTasks.map(async ([filePath, fallback]) => {
      const existing = await safeRead(filePath, null);
      if (existing === null) {
        await atomicWrite(filePath, fallback);
      }
    }),
  );
}

export async function getSiteContent(): Promise<SiteContent> {
  await ensureDataFiles();
  return safeRead<SiteContent>(filePaths.content, defaultSiteContent);
}

export async function saveSiteContent(content: SiteContent) {
  await ensureDataFiles();
  await atomicWrite(filePaths.content, content);
}

export async function getBlogs(): Promise<BlogPost[]> {
  await ensureDataFiles();
  return safeRead<BlogPost[]>(filePaths.blogs, defaultBlogs);
}

export async function saveBlogs(blogs: BlogPost[]) {
  await ensureDataFiles();
  await atomicWrite(filePaths.blogs, blogs);
}

export async function getWaitlist(): Promise<WaitlistSubmission[]> {
  await ensureDataFiles();
  return safeRead<WaitlistSubmission[]>(filePaths.waitlist, []);
}

export async function saveWaitlist(entries: WaitlistSubmission[]) {
  await ensureDataFiles();
  await atomicWrite(filePaths.waitlist, entries);
}

export async function getAdminConfig(): Promise<AdminConfig> {
  await ensureDataFiles();
  return safeRead<AdminConfig>(filePaths.admin, defaultAdmin);
}

export async function saveAdminConfig(config: AdminConfig) {
  await ensureDataFiles();
  await atomicWrite(filePaths.admin, config);
}

export async function getSessions(): Promise<SessionRecord[]> {
  await ensureDataFiles();
  return safeRead<SessionRecord[]>(filePaths.sessions, []);
}

export async function saveSessions(sessions: SessionRecord[]) {
  await ensureDataFiles();
  await atomicWrite(filePaths.sessions, sessions);
}

export async function getUploadsDir() {
  await ensureDataFiles();
  return uploadsDir;
}

