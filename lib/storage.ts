import { defaultBlogs, defaultSiteContent } from "@/lib/default-content";
import { getSupabaseAdminClient } from "@/lib/supabase";
import type { AdminConfig, BlogPost, SessionRecord, SiteContent, WaitlistSubmission } from "@/lib/types";

const DEFAULT_RECORD_ID = "default";

const defaultAdmin: AdminConfig = {
  installed: false,
  email: "",
  passwordHash: "",
  storageMode: "supabase",
  createdAt: "",
};

type SiteContentRow = {
  id: string;
  content: SiteContent;
};

type AdminConfigRow = {
  id: string;
  installed: boolean;
  email: string;
  password_hash: string;
  storage_mode: "json" | "supabase" | string;
  created_at: string | null;
};

type BlogRow = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  read_time: string;
  published_at: string;
  cover_image: string;
  content: string;
};

type WaitlistRow = {
  id: string;
  name: string;
  email: string;
  message: string | null;
  created_at: string;
  ip_hash: string;
};

type SessionRow = {
  token_hash: string;
  created_at: string;
  expires_at: string;
};

let seedPromise: Promise<void> | null = null;

async function execute<T extends { error: { message: string } | null }>(operation: PromiseLike<T>, context: string) {
  const result = await operation;

  if (result.error) {
    throw new Error(`${context}: ${result.error.message}`);
  }

  return result;
}

function toAdminRow(config: AdminConfig): AdminConfigRow {
  return {
    id: DEFAULT_RECORD_ID,
    installed: config.installed,
    email: config.email,
    password_hash: config.passwordHash,
    storage_mode: config.storageMode,
    created_at: config.createdAt || null,
  };
}

function fromAdminRow(row: AdminConfigRow | null): AdminConfig {
  if (!row) {
    return defaultAdmin;
  }

  return {
    installed: row.installed,
    email: row.email,
    passwordHash: row.password_hash,
    storageMode: row.storage_mode === "json" ? "json" : "supabase",
    createdAt: row.created_at || "",
  };
}

function toBlogRow(blog: BlogPost): BlogRow {
  return {
    slug: blog.slug,
    title: blog.title,
    excerpt: blog.excerpt,
    category: blog.category,
    read_time: blog.readTime,
    published_at: blog.publishedAt,
    cover_image: blog.coverImage,
    content: blog.content,
  };
}

function fromBlogRow(row: BlogRow): BlogPost {
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    category: row.category,
    readTime: row.read_time,
    publishedAt: row.published_at,
    coverImage: row.cover_image,
    content: row.content,
  };
}

function toWaitlistRow(entry: WaitlistSubmission): WaitlistRow {
  return {
    id: entry.id,
    name: entry.name,
    email: entry.email,
    message: entry.message || "",
    created_at: entry.createdAt,
    ip_hash: entry.ipHash,
  };
}

function fromWaitlistRow(row: WaitlistRow): WaitlistSubmission {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    message: row.message || "",
    createdAt: row.created_at,
    ipHash: row.ip_hash,
  };
}

function toSessionRow(session: SessionRecord): SessionRow {
  return {
    token_hash: session.tokenHash,
    created_at: session.createdAt,
    expires_at: session.expiresAt,
  };
}

function fromSessionRow(row: SessionRow): SessionRecord {
  return {
    tokenHash: row.token_hash,
    createdAt: row.created_at,
    expiresAt: row.expires_at,
  };
}

async function ensureStorageSeeded() {
  if (seedPromise) {
    return seedPromise;
  }

  seedPromise = (async () => {
    const supabase = getSupabaseAdminClient();

    const [contentResult, adminResult, blogResult] = await Promise.all([
      execute(
        supabase.from("site_content").select("id").eq("id", DEFAULT_RECORD_ID).maybeSingle(),
        "Failed to check site content seed",
      ),
      execute(
        supabase.from("admin_config").select("id").eq("id", DEFAULT_RECORD_ID).maybeSingle(),
        "Failed to check admin config seed",
      ),
      execute(supabase.from("blogs").select("slug").limit(1), "Failed to check blog seed"),
    ]);

    const seedTasks: Promise<unknown>[] = [];

    if (!contentResult.data) {
      seedTasks.push(
        execute(
          supabase.from("site_content").upsert({ id: DEFAULT_RECORD_ID, content: defaultSiteContent }, { onConflict: "id" }),
          "Failed to seed site content",
        ),
      );
    }

    if (!adminResult.data) {
      seedTasks.push(
        execute(supabase.from("admin_config").upsert(toAdminRow(defaultAdmin), { onConflict: "id" }), "Failed to seed admin config"),
      );
    }

    if ((blogResult.data?.length ?? 0) === 0) {
      seedTasks.push(execute(supabase.from("blogs").insert(defaultBlogs.map(toBlogRow)), "Failed to seed blogs"));
    }

    await Promise.all(seedTasks);
  })().catch((error) => {
    seedPromise = null;
    throw error;
  });

  return seedPromise;
}

async function syncCollection<TId extends string>(
  table: "blogs" | "waitlist" | "admin_sessions",
  idColumn: "slug" | "id" | "token_hash",
  ids: TId[],
  rows: unknown[],
  context: string,
) {
  const supabase = getSupabaseAdminClient();

  if (rows.length > 0) {
    await execute(supabase.from(table).upsert(rows), `${context}: failed to upsert records`);
  }

  const existingResult = await execute(supabase.from(table).select(idColumn), `${context}: failed to load existing records`);
  const existingIds = ((existingResult.data as Array<Record<string, string | null>> | null) ?? []).map((entry) =>
    String(entry[idColumn] ?? ""),
  ) as TId[];
  const staleIds = existingIds.filter((id) => !ids.includes(id));

  if (staleIds.length > 0) {
    await execute(supabase.from(table).delete().in(idColumn, staleIds), `${context}: failed to remove stale records`);
  }
}

export async function getSiteContent(): Promise<SiteContent> {
  await ensureStorageSeeded();
  const supabase = getSupabaseAdminClient();
  const result = await execute(
    supabase.from("site_content").select("content").eq("id", DEFAULT_RECORD_ID).maybeSingle(),
    "Failed to load site content",
  );

  return (result.data?.content as SiteContent | undefined) ?? defaultSiteContent;
}

export async function saveSiteContent(content: SiteContent) {
  await ensureStorageSeeded();
  const supabase = getSupabaseAdminClient();
  await execute(
    supabase.from("site_content").upsert({ id: DEFAULT_RECORD_ID, content }, { onConflict: "id" }),
    "Failed to save site content",
  );
}

export async function getBlogs(): Promise<BlogPost[]> {
  await ensureStorageSeeded();
  const supabase = getSupabaseAdminClient();
  const result = await execute(
    supabase.from("blogs").select("*").order("published_at", { ascending: false }).order("slug", { ascending: true }),
    "Failed to load blogs",
  );

  return (result.data as BlogRow[] | null)?.map(fromBlogRow) ?? defaultBlogs;
}

export async function saveBlogs(blogs: BlogPost[]) {
  await ensureStorageSeeded();
  await syncCollection(
    "blogs",
    "slug",
    blogs.map((blog) => blog.slug),
    blogs.map(toBlogRow),
    "Failed to save blogs",
  );
}

export async function getWaitlist(): Promise<WaitlistSubmission[]> {
  await ensureStorageSeeded();
  const supabase = getSupabaseAdminClient();
  const result = await execute(
    supabase.from("waitlist").select("*").order("created_at", { ascending: false }),
    "Failed to load waitlist",
  );

  return ((result.data as WaitlistRow[] | null) ?? []).map(fromWaitlistRow);
}

export async function saveWaitlist(entries: WaitlistSubmission[]) {
  await ensureStorageSeeded();
  await syncCollection(
    "waitlist",
    "id",
    entries.map((entry) => entry.id),
    entries.map(toWaitlistRow),
    "Failed to save waitlist",
  );
}

export async function getAdminConfig(): Promise<AdminConfig> {
  await ensureStorageSeeded();
  const supabase = getSupabaseAdminClient();
  const result = await execute(
    supabase.from("admin_config").select("*").eq("id", DEFAULT_RECORD_ID).maybeSingle(),
    "Failed to load admin config",
  );

  return fromAdminRow((result.data as AdminConfigRow | null) ?? null);
}

export async function saveAdminConfig(config: AdminConfig) {
  await ensureStorageSeeded();
  const supabase = getSupabaseAdminClient();
  await execute(
    supabase.from("admin_config").upsert(toAdminRow(config), { onConflict: "id" }),
    "Failed to save admin config",
  );
}

export async function getSessions(): Promise<SessionRecord[]> {
  await ensureStorageSeeded();
  const supabase = getSupabaseAdminClient();
  const result = await execute(
    supabase.from("admin_sessions").select("*").order("created_at", { ascending: false }),
    "Failed to load admin sessions",
  );

  return ((result.data as SessionRow[] | null) ?? []).map(fromSessionRow);
}

export async function saveSessions(sessions: SessionRecord[]) {
  await ensureStorageSeeded();
  await syncCollection(
    "admin_sessions",
    "token_hash",
    sessions.map((session) => session.tokenHash),
    sessions.map(toSessionRow),
    "Failed to save admin sessions",
  );
}
