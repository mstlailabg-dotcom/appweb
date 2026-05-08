"use client";

import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";

import { useAppLocale } from "@/components/intl-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import type { NavItem } from "@/lib/types";
import { cn } from "@/lib/utils";

export function Navbar({
  appName,
  navItems,
  primaryLabel,
  secondaryLabel,
}: {
  appName: string;
  navItems: NavItem[];
  primaryLabel: string;
  secondaryLabel: string;
}) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = useTranslations("Navbar");
  const { locale, setLocale, locales, localeLabels } = useAppLocale();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items = useMemo(() => navItems.filter((item) => item.href !== "#footer"), [navItems]);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6">
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 px-4 py-3 transition duration-300 sm:px-6",
          scrolled
            ? "bg-white/85 shadow-panel backdrop-blur-2xl dark:bg-slate-950/72"
            : "bg-white/55 backdrop-blur-lg dark:bg-white/6",
        )}
      >
        <Link href="#home" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-accent via-accent-2 to-accent-3 text-sm font-bold text-slate-950">
            MC
          </span>
          <div>
            <p className="font-display text-sm font-semibold text-text">{appName}</p>
            <p className="text-xs text-text/60">{t("tagline")}</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-text/72 transition hover:text-text">
              {item.label}
            </Link>
          ))}
          <div className="group relative">
            <button
              type="button"
              className="inline-flex items-center gap-2 text-sm text-text/72 transition hover:text-text"
            >
              {localeLabels[locale]}
              <ChevronDown className="h-4 w-4" />
            </button>
            <div className="pointer-events-none absolute right-0 top-10 w-44 rounded-2xl border border-white/10 bg-white/92 p-2 opacity-0 shadow-panel backdrop-blur-2xl transition group-hover:pointer-events-auto group-hover:opacity-100 dark:bg-slate-950/85">
              {locales.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setLocale(item)}
                  className="w-full rounded-xl px-3 py-2 text-left text-sm text-text/75 transition hover:bg-white/10 hover:text-text"
                >
                  {localeLabels[item]}
                </button>
              ))}
            </div>
          </div>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <ThemeToggle />
          <Link
            href="#waitlist"
            className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-text transition hover:bg-white/15"
          >
            {secondaryLabel}
          </Link>
          <Link
            href="#download"
            className="rounded-full bg-gradient-to-r from-accent via-accent-2 to-accent-3 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-glow transition hover:scale-[1.01]"
          >
            {primaryLabel}
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-text lg:hidden"
          onClick={() => setOpen((current) => !current)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open ? (
        <div className="mx-auto mt-3 max-w-7xl rounded-3xl border border-white/10 bg-white/90 p-4 shadow-panel backdrop-blur-2xl dark:bg-slate-950/80 lg:hidden">
          <div className="flex flex-col gap-3">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-2xl px-4 py-3 text-sm text-text/75 transition hover:bg-white/10 hover:text-text"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
              <p className="mb-2 text-xs uppercase tracking-[0.3em] text-text/55">{t("language")}</p>
              <div className="grid grid-cols-2 gap-2">
                {locales.map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setLocale(item)}
                    className={cn(
                      "rounded-xl border px-3 py-2 text-sm transition",
                      locale === item
                        ? "border-accent/50 bg-white/15 text-text"
                        : "border-white/10 bg-white/5 text-text/70 hover:bg-white/10",
                    )}
                  >
                    {localeLabels[item]}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Link href="#waitlist" className="flex-1 rounded-full border border-white/15 bg-white/10 px-4 py-3 text-center text-sm font-medium text-text">
                {secondaryLabel}
              </Link>
              <Link href="#download" className="flex-1 rounded-full bg-gradient-to-r from-accent via-accent-2 to-accent-3 px-4 py-3 text-center text-sm font-semibold text-slate-950">
                {primaryLabel}
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
