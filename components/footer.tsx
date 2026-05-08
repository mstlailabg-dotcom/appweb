"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";

import { useAppLocale } from "@/components/intl-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import type { FooterContent, NavItem } from "@/lib/types";

export function Footer({
  footer,
  navItems,
}: {
  footer: FooterContent;
  navItems: NavItem[];
}) {
  const t = useTranslations("Footer");
  const { locale, setLocale, locales, localeLabels } = useAppLocale();

  return (
    <footer id="footer" className="px-4 pb-10 pt-6 sm:px-6">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/12 bg-white/8 p-6 shadow-panel backdrop-blur-2xl lg:p-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h3 className="font-display text-3xl text-text">{footer.title}</h3>
            <p className="mt-4 max-w-xl text-sm leading-7 text-text/65">{footer.description}</p>
            <div className="mt-6 flex items-center gap-3">
              <ThemeToggle />
              {footer.socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/12 px-4 py-2 text-sm text-text/72 transition hover:bg-white/10 hover:text-text"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-text/50">{t("navigation")}</p>
              <div className="mt-4 flex flex-col gap-3">
                {navItems.map((item) => (
                  <Link key={item.href} href={item.href} className="text-sm text-text/72 transition hover:text-text">
                    {item.label}
                  </Link>
                ))}
                <Link href="/blog" className="text-sm text-text/72 transition hover:text-text">{t("blogIndex")}</Link>
                <Link href="/myrifat" className="text-sm text-text/72 transition hover:text-text">{t("admin")}</Link>
              </div>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-text/50">{t("languages")}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {locales.map((language) => (
                  <button
                    key={language}
                    type="button"
                    onClick={() => setLocale(language)}
                    className={`rounded-full border px-3 py-1 text-xs transition ${
                      locale === language
                        ? "border-accent/50 bg-white/12 text-text"
                        : "border-white/12 text-text/68 hover:bg-white/10"
                    }`}
                  >
                    {localeLabels[language]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-6 text-sm text-text/50">{footer.copyright}</div>
      </div>
    </footer>
  );
}
