"use client";

import { useState } from "react";
import { LockKeyhole, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";

import { useAppLocale } from "@/components/intl-provider";
import { Button } from "@/components/ui/button";
import { readJsonResponse } from "@/lib/http";

type Credentials = {
  email: string;
  password: string;
};

function AccessShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  const t = useTranslations("AdminAuth");
  const { locale, setLocale, locales, localeLabels } = useAppLocale();

  return (
    <div className="mx-auto max-w-lg rounded-[2rem] border border-white/12 bg-white/8 p-8 shadow-panel backdrop-blur-2xl">
      <div className="mb-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent via-accent-2 to-accent-3 text-slate-950">
              <Sparkles className="h-6 w-6" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-text/55">{t("badge")}</p>
              <h1 className="mt-2 font-display text-3xl text-text">{title}</h1>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {locales.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setLocale(item)}
                className={`rounded-full border px-3 py-1 text-xs transition ${
                  locale === item
                    ? "border-accent/50 bg-white/15 text-text"
                    : "border-white/12 text-text/70 hover:bg-white/10"
                }`}
              >
                {localeLabels[item]}
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className="mb-8 text-sm leading-7 text-text/65">{description}</p>
      {children}
    </div>
  );
}

function CredentialsForm({
  endpoint,
  buttonLabel,
  title,
  description,
}: {
  endpoint: "/api/admin/install" | "/api/admin/login";
  buttonLabel: string;
  title: string;
  description: string;
}) {
  const t = useTranslations("AdminAuth");
  const [form, setForm] = useState<Credentials>({ email: "", password: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const payload = await readJsonResponse<{ message?: string }>(response);
      if (!response.ok) {
        throw new Error(payload.message ?? t("defaultError"));
      }

      window.location.reload();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : t("defaultError"));
    } finally {
      setStatus("idle");
    }
  }

  return (
    <AccessShell title={title} description={description}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor={`${endpoint}-email`} className="mb-2 block text-sm font-medium text-text/70">
            {t("emailLabel")}
          </label>
          <input
            id={`${endpoint}-email`}
            type="email"
            required
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            className="w-full rounded-2xl border border-white/12 bg-white/10 px-4 py-3 text-text outline-none transition focus:border-accent/50"
            placeholder={t("emailPlaceholder")}
          />
        </div>
        <div>
          <label htmlFor={`${endpoint}-password`} className="mb-2 block text-sm font-medium text-text/70">
            {t("passwordLabel")}
          </label>
          <input
            id={`${endpoint}-password`}
            type="password"
            required
            minLength={8}
            value={form.password}
            onChange={(event) => setForm((current) => ({ ...current, password: event.target.value }))}
            className="w-full rounded-2xl border border-white/12 bg-white/10 px-4 py-3 text-text outline-none transition focus:border-accent/50"
            placeholder={t("passwordPlaceholder")}
          />
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm leading-6 text-text/60">
          <div className="mb-2 inline-flex items-center gap-2 font-medium text-text/72">
            <LockKeyhole className="h-4 w-4" />
            {t("storageModeTitle")}
          </div>
          {t("storageModeDescription")}
        </div>
        <Button type="submit" className="w-full" disabled={status === "loading"}>
          {status === "loading" ? t("working") : buttonLabel}
        </Button>
        {message ? <p className="text-sm text-rose-300">{message}</p> : null}
      </form>
    </AccessShell>
  );
}

export function AdminInstallView() {
  const t = useTranslations("AdminAuth");

  return (
    <CredentialsForm
      endpoint="/api/admin/install"
      buttonLabel={t("installButton")}
      title={t("installTitle")}
      description={t("installDescription")}
    />
  );
}

export function AdminLoginView() {
  const t = useTranslations("AdminAuth");

  return (
    <CredentialsForm
      endpoint="/api/admin/login"
      buttonLabel={t("loginButton")}
      title={t("loginTitle")}
      description={t("loginDescription")}
    />
  );
}
