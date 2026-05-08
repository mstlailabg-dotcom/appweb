"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";

import { featureTranslationKeys, navTranslationKeys, stepTranslationKeys } from "@/lib/i18n";
import type { SiteContent } from "@/lib/types";

export function useLocalizedSiteContent(content: SiteContent) {
  const t = useTranslations();

  return useMemo<SiteContent>(
    () => ({
      ...content,
      appName: t("Brand.appName"),
      taglineShort: t("Brand.taglineShort"),
      languageLabel: t("Navbar.language"),
      navItems: content.navItems.map((item) => {
        const key = navTranslationKeys[item.href];
        return {
          ...item,
          label: key ? t(`Nav.${key}`) : item.label,
        };
      }),
      hero: {
        ...content.hero,
        eyebrow: t("Hero.eyebrow"),
        title: t("Hero.title"),
        tagline: t("Hero.tagline"),
        description: t("Hero.description"),
        primaryCta: t("Hero.primaryCta"),
        secondaryCta: t("Hero.secondaryCta"),
        statLabel: t("Hero.statLabel"),
        statValue: t("Hero.statValue"),
      },
      showcaseHeading: t("Showcase.title"),
      showcaseDescription: t("Showcase.description"),
      featuresHeading: t("Features.title"),
      featuresDescription: t("Features.description"),
      features: content.features.map((feature, index) => ({
        ...feature,
        title: t(`Features.items.${featureTranslationKeys[index]}.title`),
        description: t(`Features.items.${featureTranslationKeys[index]}.description`),
      })),
      stepsHeading: t("Workflow.title"),
      stepsDescription: t("Workflow.description"),
      steps: content.steps.map((step, index) => ({
        ...step,
        title: t(`Workflow.items.${stepTranslationKeys[index]}.title`),
        description: t(`Workflow.items.${stepTranslationKeys[index]}.description`),
      })),
      blogHeading: t("BlogPreview.title"),
      blogDescription: t("BlogPreview.description"),
      cta: {
        ...content.cta,
        title: t("Cta.title"),
        description: t("Cta.description"),
        appStoreLabel: t("Cta.appStoreLabel"),
        googlePlayLabel: t("Cta.googlePlayLabel"),
      },
      footer: {
        ...content.footer,
        title: t("Footer.title"),
        description: t("Footer.description"),
        copyright: t("Footer.copyright"),
      },
    }),
    [content, t],
  );
}
