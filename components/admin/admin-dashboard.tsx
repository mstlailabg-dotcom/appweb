"use client";

import { useMemo, useState } from "react";
import { ImagePlus, LogOut, Plus, RefreshCcw, Save, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import type { BlogPost, SiteContent, WaitlistSubmission } from "@/lib/types";
import { formatDate } from "@/lib/utils";

type AdminDashboardProps = {
  adminEmail: string;
  initialContent: SiteContent;
  initialBlogs: BlogPost[];
  initialWaitlist: WaitlistSubmission[];
};

type TabKey = "content" | "visuals" | "blog" | "waitlist";

const tabs: Array<{ key: TabKey; label: string }> = [
  { key: "content", label: "Content" },
  { key: "visuals", label: "Visuals" },
  { key: "blog", label: "Blog" },
  { key: "waitlist", label: "Waitlist" },
];

const emptyBlog: BlogPost = {
  slug: "",
  title: "",
  excerpt: "",
  category: "Product",
  readTime: "4 min read",
  publishedAt: new Date().toISOString().slice(0, 10),
  coverImage: "/mockups/24",
  content: "## Start here\n\nWrite your post content here.",
};

async function uploadImage(file: File) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch("/api/admin/upload", {
    method: "POST",
    body: formData,
  });

  const payload = (await response.json()) as { message?: string; url?: string };
  if (!response.ok || !payload.url) {
    throw new Error(payload.message ?? "Image upload failed.");
  }

  return payload.url;
}

function SectionCard({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[1.8rem] border border-white/12 bg-white/8 p-5 shadow-panel backdrop-blur-2xl">
      <div className="mb-5">
        <h2 className="font-display text-2xl text-text">{title}</h2>
        {description ? <p className="mt-2 text-sm leading-6 text-text/62">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-text/70">{label}</span>
      {children}
    </label>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`w-full rounded-2xl border border-white/12 bg-white/10 px-4 py-3 text-text outline-none transition focus:border-accent/50 ${props.className ?? ""}`} />;
}

function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`min-h-28 w-full rounded-2xl border border-white/12 bg-white/10 px-4 py-3 text-text outline-none transition focus:border-accent/50 ${props.className ?? ""}`} />;
}

export function AdminDashboard({
  adminEmail,
  initialContent,
  initialBlogs,
  initialWaitlist,
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("content");
  const [content, setContent] = useState<SiteContent>(initialContent);
  const [blogs, setBlogs] = useState<BlogPost[]>(initialBlogs);
  const [waitlist, setWaitlist] = useState<WaitlistSubmission[]>(initialWaitlist);
  const [editingSlug, setEditingSlug] = useState<string | null>(initialBlogs[0]?.slug ?? null);
  const [blogEditor, setBlogEditor] = useState<BlogPost>(initialBlogs[0] ?? emptyBlog);
  const [notice, setNotice] = useState<string>("");
  const [saving, setSaving] = useState(false);

  const waitlistCount = waitlist.length;
  const latestSubmission = waitlist[0]?.createdAt;
  const editorExists = useMemo(() => blogs.some((entry) => entry.slug === editingSlug), [blogs, editingSlug]);

  function setMessage(message: string) {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 3200);
  }

  async function saveContent() {
    setSaving(true);
    try {
      const response = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const payload = (await response.json()) as { message?: string };
      if (!response.ok) {
        throw new Error(payload.message ?? "Unable to save content.");
      }
      setMessage("Site content saved.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Save failed.");
    } finally {
      setSaving(false);
    }
  }

  async function saveBlog() {
    setSaving(true);
    try {
      const endpoint = editorExists && editingSlug ? `/api/admin/blogs/${editingSlug}` : "/api/admin/blogs";
      const method = editorExists && editingSlug ? "PUT" : "POST";
      const response = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(blogEditor),
      });

      const payload = (await response.json()) as { message?: string; slug?: string };
      if (!response.ok) {
        throw new Error(payload.message ?? "Unable to save blog.");
      }

      const nextSlug = payload.slug ?? blogEditor.slug;
      const savedBlog = { ...blogEditor, slug: nextSlug };
      setBlogs((current) => {
        const others = current.filter((entry) => entry.slug !== editingSlug);
        return [savedBlog, ...others];
      });
      setEditingSlug(nextSlug);
      setBlogEditor(savedBlog);
      setMessage(editorExists ? "Blog updated." : "Blog created.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Blog save failed.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteBlog() {
    if (!editingSlug || !window.confirm("Delete this blog post?")) {
      return;
    }

    setSaving(true);
    try {
      const response = await fetch(`/api/admin/blogs/${editingSlug}`, { method: "DELETE" });
      const payload = (await response.json()) as { message?: string };
      if (!response.ok) {
        throw new Error(payload.message ?? "Unable to delete blog.");
      }

      const remaining = blogs.filter((entry) => entry.slug !== editingSlug);
      setBlogs(remaining);
      setEditingSlug(remaining[0]?.slug ?? null);
      setBlogEditor(remaining[0] ?? emptyBlog);
      setMessage("Blog deleted.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Delete failed.");
    } finally {
      setSaving(false);
    }
  }

  async function refreshWaitlist() {
    try {
      const response = await fetch("/api/admin/waitlist");
      const payload = (await response.json()) as WaitlistSubmission[] | { message?: string };
      if (!response.ok || !Array.isArray(payload)) {
        throw new Error("Unable to refresh waitlist.");
      }
      setWaitlist(payload);
      setMessage("Waitlist refreshed.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Refresh failed.");
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.reload();
  }

  return (
    <div className="admin-grid mx-auto max-w-7xl space-y-6">
      <div className="grid gap-4 lg:grid-cols-[1.4fr_0.6fr]">
        <div className="rounded-[2rem] border border-white/12 bg-white/8 p-6 shadow-panel backdrop-blur-2xl">
          <p className="text-xs uppercase tracking-[0.3em] text-text/55">Admin dashboard</p>
          <h1 className="mt-4 font-display text-4xl text-text">Manage the entire premium landing experience from one place.</h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-text/65">
            Update hero copy, theme colors, screenshots, footer links, blog posts, and waitlist entries. Changes are stored in local JSON files with secure route protection.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`rounded-full border px-4 py-2 text-sm transition ${
                  activeTab === tab.key
                    ? "border-accent/45 bg-white/15 text-text"
                    : "border-white/12 bg-white/6 text-text/70 hover:bg-white/10"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4 rounded-[2rem] border border-white/12 bg-white/8 p-6 shadow-panel backdrop-blur-2xl">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-text/50">Signed in as</p>
            <p className="mt-2 text-sm font-medium text-text">{adminEmail}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/6 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-text/50">Waitlist</p>
              <p className="mt-2 font-display text-3xl text-text">{waitlistCount}</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/6 p-4">
              <p className="text-xs uppercase tracking-[0.24em] text-text/50">Blogs</p>
              <p className="mt-2 font-display text-3xl text-text">{blogs.length}</p>
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/6 p-4 text-sm text-text/62">
            Latest waitlist entry: {latestSubmission ? formatDate(latestSubmission) : "No submissions yet"}
          </div>
          <div className="flex gap-3">
            <Button variant="secondary" className="flex-1" onClick={refreshWaitlist}>
              <RefreshCcw className="mr-2 h-4 w-4" />
              Refresh
            </Button>
            <Button variant="secondary" className="flex-1" onClick={logout}>
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
          {notice ? <p className="text-sm text-emerald-300">{notice}</p> : null}
        </div>
      </div>

      {activeTab === "content" ? (
        <div className="grid gap-6 lg:grid-cols-2">
          <SectionCard title="Global content" description="Branding, navbar copy, hero text, CTA labels, and footer details.">
            <div className="grid gap-4">
              <Field label="App name">
                <Input value={content.appName} onChange={(event) => setContent({ ...content, appName: event.target.value })} />
              </Field>
              <Field label="Short tagline">
                <Textarea value={content.taglineShort} onChange={(event) => setContent({ ...content, taglineShort: event.target.value })} />
              </Field>
              <Field label="Language label">
                <Input value={content.languageLabel} onChange={(event) => setContent({ ...content, languageLabel: event.target.value })} />
              </Field>
              <Field label="Hero eyebrow">
                <Input value={content.hero.eyebrow} onChange={(event) => setContent({ ...content, hero: { ...content.hero, eyebrow: event.target.value } })} />
              </Field>
              <Field label="Hero title">
                <Textarea value={content.hero.title} onChange={(event) => setContent({ ...content, hero: { ...content.hero, title: event.target.value } })} />
              </Field>
              <Field label="Hero tagline">
                <Textarea value={content.hero.tagline} onChange={(event) => setContent({ ...content, hero: { ...content.hero, tagline: event.target.value } })} />
              </Field>
              <Field label="Hero description">
                <Textarea value={content.hero.description} onChange={(event) => setContent({ ...content, hero: { ...content.hero, description: event.target.value } })} />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Primary CTA">
                  <Input value={content.hero.primaryCta} onChange={(event) => setContent({ ...content, hero: { ...content.hero, primaryCta: event.target.value } })} />
                </Field>
                <Field label="Secondary CTA">
                  <Input value={content.hero.secondaryCta} onChange={(event) => setContent({ ...content, hero: { ...content.hero, secondaryCta: event.target.value } })} />
                </Field>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Hero stat label">
                  <Input value={content.hero.statLabel} onChange={(event) => setContent({ ...content, hero: { ...content.hero, statLabel: event.target.value } })} />
                </Field>
                <Field label="Hero stat value">
                  <Input value={content.hero.statValue} onChange={(event) => setContent({ ...content, hero: { ...content.hero, statValue: event.target.value } })} />
                </Field>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Sections and footer" description="Edit showcase headings, section copy, CTA text, navigation labels, and social links.">
            <div className="grid gap-4">
              {[
                ["Showcase heading", content.showcaseHeading, (value: string) => setContent({ ...content, showcaseHeading: value })],
                ["Showcase description", content.showcaseDescription, (value: string) => setContent({ ...content, showcaseDescription: value })],
                ["Features heading", content.featuresHeading, (value: string) => setContent({ ...content, featuresHeading: value })],
                ["Features description", content.featuresDescription, (value: string) => setContent({ ...content, featuresDescription: value })],
                ["Steps heading", content.stepsHeading, (value: string) => setContent({ ...content, stepsHeading: value })],
                ["Steps description", content.stepsDescription, (value: string) => setContent({ ...content, stepsDescription: value })],
                ["Blog heading", content.blogHeading, (value: string) => setContent({ ...content, blogHeading: value })],
                ["Blog description", content.blogDescription, (value: string) => setContent({ ...content, blogDescription: value })],
                ["CTA title", content.cta.title, (value: string) => setContent({ ...content, cta: { ...content.cta, title: value } })],
                ["CTA description", content.cta.description, (value: string) => setContent({ ...content, cta: { ...content.cta, description: value } })],
                ["Footer title", content.footer.title, (value: string) => setContent({ ...content, footer: { ...content.footer, title: value } })],
                ["Footer description", content.footer.description, (value: string) => setContent({ ...content, footer: { ...content.footer, description: value } })],
              ].map(([label, value, update]) => (
                <Field key={label as string} label={label as string}>
                  <Textarea value={value as string} onChange={(event) => (update as (value: string) => void)(event.target.value)} />
                </Field>
              ))}

              <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-text">Navigation items</p>
                  <button
                    type="button"
                    className="rounded-full border border-white/12 px-3 py-1 text-xs text-text/72"
                    onClick={() => setContent({ ...content, navItems: [...content.navItems, { label: "New item", href: "#home" }] })}
                  >
                    Add item
                  </button>
                </div>
                {content.navItems.map((item, index) => (
                  <div key={`${item.label}-${index}`} className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]">
                    <Input value={item.label} onChange={(event) => setContent({ ...content, navItems: content.navItems.map((entry, entryIndex) => (entryIndex === index ? { ...entry, label: event.target.value } : entry)) })} />
                    <Input value={item.href} onChange={(event) => setContent({ ...content, navItems: content.navItems.map((entry, entryIndex) => (entryIndex === index ? { ...entry, href: event.target.value } : entry)) })} />
                    <button
                      type="button"
                      className="rounded-2xl border border-white/12 px-3 text-text/70"
                      onClick={() => setContent({ ...content, navItems: content.navItems.filter((_, entryIndex) => entryIndex !== index) })}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-text">Social links</p>
                  <button
                    type="button"
                    className="rounded-full border border-white/12 px-3 py-1 text-xs text-text/72"
                    onClick={() => setContent({ ...content, footer: { ...content.footer, socialLinks: [...content.footer.socialLinks, { label: "New", href: "https://example.com" }] } })}
                  >
                    Add link
                  </button>
                </div>
                {content.footer.socialLinks.map((link, index) => (
                  <div key={`${link.label}-${index}`} className="grid gap-3 sm:grid-cols-[0.6fr_1.4fr_auto]">
                    <Input value={link.label} onChange={(event) => setContent({ ...content, footer: { ...content.footer, socialLinks: content.footer.socialLinks.map((entry, entryIndex) => (entryIndex === index ? { ...entry, label: event.target.value } : entry)) } })} />
                    <Input value={link.href} onChange={(event) => setContent({ ...content, footer: { ...content.footer, socialLinks: content.footer.socialLinks.map((entry, entryIndex) => (entryIndex === index ? { ...entry, href: event.target.value } : entry)) } })} />
                    <button
                      type="button"
                      className="rounded-2xl border border-white/12 px-3 text-text/70"
                      onClick={() => setContent({ ...content, footer: { ...content.footer, socialLinks: content.footer.socialLinks.filter((_, entryIndex) => entryIndex !== index) } })}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </SectionCard>
          <div className="lg:col-span-2">
            <Button onClick={saveContent} disabled={saving}>
              <Save className="mr-2 h-4 w-4" />
              {saving ? "Saving..." : "Save site content"}
            </Button>
          </div>
        </div>
      ) : null}

      {activeTab === "visuals" ? (
        <div className="space-y-6">
          <SectionCard title="Theme controls" description="Update the main accent palette and core surface colors used across the site.">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {(["primary", "secondary", "tertiary", "surface", "text"] as const).map((key) => (
                <Field key={key} label={key}>
                  <Input value={content.theme[key]} onChange={(event) => setContent({ ...content, theme: { ...content.theme, [key]: event.target.value } })} />
                </Field>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Hero mockups and QR" description="Paste image URLs or upload new assets directly into the JSON-backed CMS.">
            <div className="grid gap-6 lg:grid-cols-4">
              {content.hero.heroMockups.map((mockup, index) => (
                <div key={`${mockup}-${index}`} className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                  <img src={mockup} alt={`Hero mockup ${index + 1}`} className="h-56 w-full rounded-2xl object-cover" />
                  <Input value={mockup} onChange={(event) => setContent({ ...content, hero: { ...content.hero, heroMockups: content.hero.heroMockups.map((entry, entryIndex) => (entryIndex === index ? event.target.value : entry)) } })} />
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm text-text/70">
                    <ImagePlus className="h-4 w-4" />
                    Upload
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={async (event) => {
                        const file = event.target.files?.[0];
                        if (!file) return;
                        const url = await uploadImage(file);
                        setContent({ ...content, hero: { ...content.hero, heroMockups: content.hero.heroMockups.map((entry, entryIndex) => (entryIndex === index ? url : entry)) } });
                        setMessage("Hero image uploaded.");
                      }}
                    />
                  </label>
                </div>
              ))}
              <div className="space-y-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                <img src={content.cta.qrCodeImage} alt="QR code" className="h-56 w-full rounded-2xl bg-white object-contain p-5" />
                <Input value={content.cta.qrCodeImage} onChange={(event) => setContent({ ...content, cta: { ...content.cta, qrCodeImage: event.target.value } })} />
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm text-text/70">
                  <ImagePlus className="h-4 w-4" />
                  Upload
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (event) => {
                      const file = event.target.files?.[0];
                      if (!file) return;
                      const url = await uploadImage(file);
                      setContent({ ...content, cta: { ...content.cta, qrCodeImage: url } });
                      setMessage("QR image uploaded.");
                    }}
                  />
                </label>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Feature cards, steps, and screenshots" description="Edit the showcase assets and the content attached to each visual surface.">
            <div className="space-y-6">
              <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-text">Features</p>
                  <button
                    type="button"
                    className="rounded-full border border-white/12 px-3 py-1 text-xs text-text/72"
                    onClick={() => setContent({ ...content, features: [...content.features, { title: "New feature", description: "Describe the feature.", icon: "Sparkles" }] })}
                  >
                    Add feature
                  </button>
                </div>
                {content.features.map((feature, index) => (
                  <div key={`${feature.title}-${index}`} className="grid gap-3 lg:grid-cols-[0.7fr_1.6fr_0.5fr_auto]">
                    <Input value={feature.title} onChange={(event) => setContent({ ...content, features: content.features.map((entry, entryIndex) => (entryIndex === index ? { ...entry, title: event.target.value } : entry)) })} />
                    <Textarea value={feature.description} onChange={(event) => setContent({ ...content, features: content.features.map((entry, entryIndex) => (entryIndex === index ? { ...entry, description: event.target.value } : entry)) })} />
                    <Input value={feature.icon} onChange={(event) => setContent({ ...content, features: content.features.map((entry, entryIndex) => (entryIndex === index ? { ...entry, icon: event.target.value } : entry)) })} />
                    <button
                      type="button"
                      className="rounded-2xl border border-white/12 px-3 text-text/70"
                      onClick={() => setContent({ ...content, features: content.features.filter((_, entryIndex) => entryIndex !== index) })}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-text">How it works steps</p>
                  <button
                    type="button"
                    className="rounded-full border border-white/12 px-3 py-1 text-xs text-text/72"
                    onClick={() => setContent({ ...content, steps: [...content.steps, { title: "New step", description: "Describe the step." }] })}
                  >
                    Add step
                  </button>
                </div>
                {content.steps.map((step, index) => (
                  <div key={`${step.title}-${index}`} className="grid gap-3 lg:grid-cols-[0.7fr_1.6fr_auto]">
                    <Input value={step.title} onChange={(event) => setContent({ ...content, steps: content.steps.map((entry, entryIndex) => (entryIndex === index ? { ...entry, title: event.target.value } : entry)) })} />
                    <Textarea value={step.description} onChange={(event) => setContent({ ...content, steps: content.steps.map((entry, entryIndex) => (entryIndex === index ? { ...entry, description: event.target.value } : entry)) })} />
                    <button
                      type="button"
                      className="rounded-2xl border border-white/12 px-3 text-text/70"
                      onClick={() => setContent({ ...content, steps: content.steps.filter((_, entryIndex) => entryIndex !== index) })}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>

              <div className="space-y-4 rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-text">Screenshots</p>
                  <button
                    type="button"
                    className="rounded-full border border-white/12 px-3 py-1 text-xs text-text/72"
                    onClick={() => setContent({ ...content, screenshots: [...content.screenshots, { id: String(content.screenshots.length + 1), title: "New screen", description: "Describe this screen.", image: "/mockups/1" }] })}
                  >
                    Add screenshot
                  </button>
                </div>
                <div className="grid gap-4 xl:grid-cols-2">
                  {content.screenshots.map((shot, index) => (
                    <div key={`${shot.id}-${index}`} className="space-y-3 rounded-2xl border border-white/10 bg-slate-950/35 p-4">
                      <img src={shot.image} alt={shot.title} className="h-56 w-full rounded-2xl object-cover" />
                      <div className="grid gap-3 sm:grid-cols-2">
                        <Input value={shot.id} onChange={(event) => setContent({ ...content, screenshots: content.screenshots.map((entry, entryIndex) => (entryIndex === index ? { ...entry, id: event.target.value } : entry)) })} />
                        <Input value={shot.title} onChange={(event) => setContent({ ...content, screenshots: content.screenshots.map((entry, entryIndex) => (entryIndex === index ? { ...entry, title: event.target.value } : entry)) })} />
                      </div>
                      <Textarea value={shot.description} onChange={(event) => setContent({ ...content, screenshots: content.screenshots.map((entry, entryIndex) => (entryIndex === index ? { ...entry, description: event.target.value } : entry)) })} />
                      <Input value={shot.image} onChange={(event) => setContent({ ...content, screenshots: content.screenshots.map((entry, entryIndex) => (entryIndex === index ? { ...entry, image: event.target.value } : entry)) })} />
                      <div className="flex gap-3">
                        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm text-text/70">
                          <ImagePlus className="h-4 w-4" />
                          Upload
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={async (event) => {
                              const file = event.target.files?.[0];
                              if (!file) return;
                              const url = await uploadImage(file);
                              setContent({ ...content, screenshots: content.screenshots.map((entry, entryIndex) => (entryIndex === index ? { ...entry, image: url } : entry)) });
                              setMessage("Screenshot uploaded.");
                            }}
                          />
                        </label>
                        <button
                          type="button"
                          className="rounded-full border border-white/12 px-4 py-2 text-sm text-text/70"
                          onClick={() => setContent({ ...content, screenshots: content.screenshots.filter((_, entryIndex) => entryIndex !== index) })}
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SectionCard>

          <Button onClick={saveContent} disabled={saving}>
            <Save className="mr-2 h-4 w-4" />
            {saving ? "Saving..." : "Save visual settings"}
          </Button>
        </div>
      ) : null}

      {activeTab === "blog" ? (
        <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
          <SectionCard title="Posts" description="Select an existing post or create a new one.">
            <div className="space-y-3">
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm text-text/72"
                onClick={() => {
                  setEditingSlug(null);
                  setBlogEditor(emptyBlog);
                }}
              >
                <Plus className="h-4 w-4" />
                New post
              </button>
              {blogs.map((post) => (
                <button
                  type="button"
                  key={post.slug}
                  onClick={() => {
                    setEditingSlug(post.slug);
                    setBlogEditor(post);
                  }}
                  className={`w-full rounded-2xl border p-4 text-left transition ${
                    editingSlug === post.slug
                      ? "border-accent/45 bg-white/12"
                      : "border-white/10 bg-white/5 hover:bg-white/10"
                  }`}
                >
                  <p className="text-xs uppercase tracking-[0.24em] text-text/50">{post.category}</p>
                  <h3 className="mt-2 font-display text-xl text-text">{post.title}</h3>
                  <p className="mt-2 text-sm text-text/60">{post.excerpt}</p>
                </button>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Editor" description="Manage blog metadata, cover art, and long-form article content.">
            <div className="grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Title">
                  <Input value={blogEditor.title} onChange={(event) => setBlogEditor({ ...blogEditor, title: event.target.value })} />
                </Field>
                <Field label="Slug">
                  <Input value={blogEditor.slug} onChange={(event) => setBlogEditor({ ...blogEditor, slug: event.target.value })} />
                </Field>
              </div>
              <Field label="Excerpt">
                <Textarea value={blogEditor.excerpt} onChange={(event) => setBlogEditor({ ...blogEditor, excerpt: event.target.value })} />
              </Field>
              <div className="grid gap-4 sm:grid-cols-3">
                <Field label="Category">
                  <Input value={blogEditor.category} onChange={(event) => setBlogEditor({ ...blogEditor, category: event.target.value })} />
                </Field>
                <Field label="Read time">
                  <Input value={blogEditor.readTime} onChange={(event) => setBlogEditor({ ...blogEditor, readTime: event.target.value })} />
                </Field>
                <Field label="Publish date">
                  <Input type="date" value={blogEditor.publishedAt} onChange={(event) => setBlogEditor({ ...blogEditor, publishedAt: event.target.value })} />
                </Field>
              </div>
              <Field label="Cover image URL">
                <Input value={blogEditor.coverImage} onChange={(event) => setBlogEditor({ ...blogEditor, coverImage: event.target.value })} />
              </Field>
              <div className="flex items-center gap-4">
                <img src={blogEditor.coverImage} alt={blogEditor.title || "Cover preview"} className="h-40 w-32 rounded-2xl object-cover" />
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 px-4 py-2 text-sm text-text/70">
                  <ImagePlus className="h-4 w-4" />
                  Upload cover
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={async (event) => {
                      const file = event.target.files?.[0];
                      if (!file) return;
                      const url = await uploadImage(file);
                      setBlogEditor({ ...blogEditor, coverImage: url });
                      setMessage("Blog cover uploaded.");
                    }}
                  />
                </label>
              </div>
              <Field label="Content">
                <Textarea className="min-h-[26rem]" value={blogEditor.content} onChange={(event) => setBlogEditor({ ...blogEditor, content: event.target.value })} />
              </Field>
              <div className="flex flex-wrap gap-3">
                <Button onClick={saveBlog} disabled={saving}>
                  <Save className="mr-2 h-4 w-4" />
                  {saving ? "Saving..." : editorExists ? "Update blog" : "Publish blog"}
                </Button>
                {editingSlug ? (
                  <Button variant="secondary" onClick={deleteBlog} disabled={saving}>
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </Button>
                ) : null}
              </div>
            </div>
          </SectionCard>
        </div>
      ) : null}

      {activeTab === "waitlist" ? (
        <SectionCard title="Waitlist submissions" description="Securely stored join requests with validation and spam protection.">
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="min-w-full divide-y divide-white/10 text-left text-sm">
              <thead className="bg-white/6 text-text/60">
                <tr>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Email</th>
                  <th className="px-4 py-3 font-medium">Message</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {waitlist.map((entry) => (
                  <tr key={entry.id} className="bg-white/4">
                    <td className="px-4 py-3 text-text/65">{formatDate(entry.createdAt)}</td>
                    <td className="px-4 py-3 text-text">{entry.name}</td>
                    <td className="px-4 py-3 text-text/72">{entry.email}</td>
                    <td className="px-4 py-3 text-text/65">{entry.message || "No message"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </SectionCard>
      ) : null}
    </div>
  );
}
