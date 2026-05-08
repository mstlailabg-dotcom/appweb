"use client";

import { NextIntlClientProvider } from "next-intl";
import { createContext, useContext, useEffect, useMemo, useState } from "react";

import {
  appMessages,
  defaultLocale,
  getLocaleDirection,
  isAppLocale,
  localeLabels,
  locales,
  localeStorageKey,
  type AppLocale,
} from "@/lib/i18n";

type IntlContextValue = {
  locale: AppLocale;
  setLocale: (locale: AppLocale) => void;
  locales: typeof locales;
  localeLabels: Record<AppLocale, string>;
  direction: "ltr" | "rtl";
};

const IntlContext = createContext<IntlContextValue | null>(null);

function getPreferredLocale() {
  if (typeof window === "undefined") {
    return defaultLocale;
  }

  const savedLocale = window.localStorage.getItem(localeStorageKey);
  if (isAppLocale(savedLocale)) {
    return savedLocale;
  }

  const browserLocale = navigator.language.toLowerCase();
  const matched = locales.find((locale) => browserLocale === locale || browserLocale.startsWith(`${locale}-`));

  return matched ?? defaultLocale;
}

export function IntlProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<AppLocale>(defaultLocale);

  useEffect(() => {
    setLocale(getPreferredLocale());
  }, []);

  useEffect(() => {
    const direction = getLocaleDirection(locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = direction;
    window.localStorage.setItem(localeStorageKey, locale);
  }, [locale]);

  const value = useMemo<IntlContextValue>(
    () => ({
      locale,
      setLocale,
      locales,
      localeLabels,
      direction: getLocaleDirection(locale),
    }),
    [locale],
  );

  return (
    <IntlContext.Provider value={value}>
      <NextIntlClientProvider locale={locale} messages={appMessages[locale]}>
        {children}
      </NextIntlClientProvider>
    </IntlContext.Provider>
  );
}

export function useAppLocale() {
  const context = useContext(IntlContext);

  if (!context) {
    throw new Error("useAppLocale must be used within IntlProvider.");
  }

  return context;
}
