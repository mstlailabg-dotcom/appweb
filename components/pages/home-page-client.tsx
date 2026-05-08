"use client";

import Link from "next/link";
import { ArrowRight, Code2, HeartHandshake, Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";

import { BlogPreview } from "@/components/blog-preview";
import { CtaSection } from "@/components/cta-section";
import { FeaturesSection } from "@/components/features-section";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { Navbar } from "@/components/navbar";
import { ShowcaseSection } from "@/components/showcase-section";
import { AnimatedSection } from "@/components/ui/animated-section";
import { useLocalizedSiteContent } from "@/hooks/use-localized-site-content";
import type { BlogPost, SiteContent } from "@/lib/types";

export function HomePageClient({ content, blogs }: { content: SiteContent; blogs: BlogPost[] }) {
  const t = useTranslations();
  const localizedContent = useLocalizedSiteContent(content);

  return (
    <main className="page-shell">
      <Navbar
        appName={localizedContent.appName}
        navItems={localizedContent.navItems}
        primaryLabel={localizedContent.hero.primaryCta}
        secondaryLabel={localizedContent.hero.secondaryCta}
      />
      <Hero hero={localizedContent.hero} appName={localizedContent.appName} />
      <ShowcaseSection
        eyebrow={t("Showcase.eyebrow")}
        title={localizedContent.showcaseHeading}
        description={localizedContent.showcaseDescription}
        carouselEyebrow={t("Showcase.carouselEyebrow")}
        carouselTitle={t("Showcase.carouselTitle")}
        carouselDescription={t("Showcase.carouselDescription")}
        sceneLabel={t("Showcase.sceneLabel")}
        screenshots={localizedContent.screenshots}
      />
      <FeaturesSection
        eyebrow={t("Features.eyebrow")}
        title={localizedContent.featuresHeading}
        description={localizedContent.featuresDescription}
        features={localizedContent.features}
      />
      <HowItWorks
        eyebrow={t("Workflow.eyebrow")}
        title={localizedContent.stepsHeading}
        description={localizedContent.stepsDescription}
        steps={localizedContent.steps}
      />

      <AnimatedSection id="developers" className="px-4 py-20 sm:px-6 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          <div className="rounded-[2rem] border border-white/12 bg-white/8 p-6 shadow-panel backdrop-blur-2xl lg:col-span-2">
            <span className="inline-flex rounded-full border border-white/12 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-text/55">
              {t("Home.developersEyebrow")}
            </span>
            <h2 className="mt-5 font-display text-4xl text-text">{t("Home.developersTitle")}</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-text/65">{t("Home.developersDescription")}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["webhooks", "restApi", "roleSync", "moderation", "oauth"].map((item) => (
                <span key={item} className="rounded-full border border-white/12 px-4 py-2 text-sm text-text/70">
                  {t(`Home.badges.${item}`)}
                </span>
              ))}
            </div>
            <Link
              href="#download"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent via-accent-2 to-accent-3 px-5 py-3 text-sm font-semibold text-slate-950"
            >
              {t("Home.developersCta")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6">
            <div id="careers" className="rounded-[2rem] border border-white/12 bg-white/8 p-6 shadow-panel backdrop-blur-2xl">
              <Code2 className="h-6 w-6 text-accent" />
              <h3 className="mt-4 font-display text-2xl text-text">{t("Home.careersTitle")}</h3>
              <p className="mt-3 text-sm leading-6 text-text/65">{t("Home.careersDescription")}</p>
              <div className="mt-5 text-sm text-text/75">{t("Home.careersMeta")}</div>
            </div>
            <div id="donate" className="rounded-[2rem] border border-white/12 bg-white/8 p-6 shadow-panel backdrop-blur-2xl">
              <HeartHandshake className="h-6 w-6 text-accent-2" />
              <h3 className="mt-4 font-display text-2xl text-text">{t("Home.donateTitle")}</h3>
              <p className="mt-3 text-sm leading-6 text-text/65">{t("Home.donateDescription")}</p>
              <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-text">
                <Sparkles className="h-4 w-4" />
                {t("Home.donateMeta")}
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <BlogPreview
        eyebrow={t("BlogPreview.eyebrow")}
        title={localizedContent.blogHeading}
        description={localizedContent.blogDescription}
        viewAllLabel={t("BlogPreview.viewAll")}
        readArticleLabel={t("BlogPreview.readArticle")}
        blogs={blogs.slice(0, 3)}
      />
      <CtaSection
        eyebrow={t("Cta.eyebrow")}
        qrLabel={t("Cta.qrLabel")}
        qrDescription={t("Cta.qrDescription")}
        cta={localizedContent.cta}
      />
      <Footer footer={localizedContent.footer} navItems={localizedContent.navItems} />
    </main>
  );
}
