import type { AbstractIntlMessages } from "next-intl";

import ar from "@/messages/ar.json";
import bn from "@/messages/bn.json";
import en from "@/messages/en.json";
import es from "@/messages/es.json";
import hi from "@/messages/hi.json";
import pt from "@/messages/pt.json";

export const locales = ["en", "bn", "hi", "ar", "es", "pt"] as const;

export type AppLocale = (typeof locales)[number];

export const defaultLocale: AppLocale = "en";
export const localeStorageKey = "mr-chats-locale";

export const localeLabels: Record<AppLocale, string> = {
  en: "English",
  bn: "বাংলা",
  hi: "हिन्दी",
  ar: "العربية",
  es: "Español",
  pt: "Português",
};

export const rtlLocales = new Set<AppLocale>(["ar"]);

export const appMessages: Record<AppLocale, AbstractIntlMessages> = {
  en,
  bn,
  hi,
  ar,
  es,
  pt,
};

export function isAppLocale(value: string | null | undefined): value is AppLocale {
  return locales.includes(value as AppLocale);
}

export function getLocaleDirection(locale: AppLocale) {
  return rtlLocales.has(locale) ? "rtl" : "ltr";
}

export const featureTranslationKeys = [
  "private",
  "sync",
  "voice",
  "spaces",
  "expression",
  "control",
  "media",
  "developer",
] as const;

export const stepTranslationKeys = ["create", "organize", "share", "grow"] as const;

export const navTranslationKeys: Record<string, string> = {
  "#home": "home",
  "#features": "features",
  "#blog": "blog",
  "#developers": "developers",
  "#careers": "careers",
  "#donate": "donate",
  "#footer": "language",
};
