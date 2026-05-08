"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/button";
import { readJsonResponse } from "@/lib/http";

type FormState = {
  name: string;
  email: string;
  message: string;
  honey: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  message: "",
  honey: "",
};

export function WaitlistForm() {
  const t = useTranslations("Waitlist");
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const payload = await readJsonResponse<{ message?: string }>(response);
      if (!response.ok) {
        throw new Error(payload.message ?? "Unable to join the waitlist.");
      }

      setStatus("success");
      setMessage(t("success"));
      setForm(initialState);
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : t("defaultError"));
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-[2rem] border border-white/12 bg-white/8 p-6 shadow-panel backdrop-blur-2xl">
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium text-text/70">
          {t("nameLabel")}
        </label>
        <input
          id="name"
          value={form.name}
          onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
          className="w-full rounded-2xl border border-white/12 bg-white/10 px-4 py-3 text-text outline-none transition focus:border-accent/50"
          placeholder={t("namePlaceholder")}
          required
        />
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium text-text/70">
          {t("emailLabel")}
        </label>
        <input
          id="email"
          type="email"
          value={form.email}
          onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
          className="w-full rounded-2xl border border-white/12 bg-white/10 px-4 py-3 text-text outline-none transition focus:border-accent/50"
          placeholder={t("emailPlaceholder")}
          required
        />
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium text-text/70">
          {t("messageLabel")} <span className="text-text/45">{t("optional")}</span>
        </label>
        <textarea
          id="message"
          value={form.message}
          onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
          className="min-h-32 w-full rounded-2xl border border-white/12 bg-white/10 px-4 py-3 text-text outline-none transition focus:border-accent/50"
          placeholder={t("messagePlaceholder")}
        />
      </div>
      <input
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        value={form.honey}
        onChange={(event) => setForm((current) => ({ ...current, honey: event.target.value }))}
        aria-hidden="true"
      />
      <Button type="submit" className="w-full" disabled={status === "loading"}>
        {status === "loading" ? t("submitting") : t("submit")}
      </Button>
      {message ? (
        <p className={status === "success" ? "text-sm text-emerald-300" : "text-sm text-rose-300"}>{message}</p>
      ) : null}
    </form>
  );
}
