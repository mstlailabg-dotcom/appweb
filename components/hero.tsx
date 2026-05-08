"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download, PlayCircle } from "lucide-react";
import { useTranslations } from "next-intl";

import { PhoneMockup } from "@/components/ui/phone-mockup";
import type { HeroContent } from "@/lib/types";

export function Hero({ hero, appName }: { hero: HeroContent; appName: string }) {
  const t = useTranslations("Hero");

  return (
    <section id="home" className="relative overflow-hidden px-4 pb-20 pt-10 sm:px-6 lg:pb-28 lg:pt-16">
      <div className="absolute inset-0 -z-20 bg-hero-glow" />
      <div className="absolute left-1/2 top-10 -z-10 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.08fr_0.92fr]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.32em] text-text/70 backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-accent" />
            {hero.eyebrow}
          </span>
          <h1 className="mt-6 font-display text-5xl leading-[1.02] text-text sm:text-6xl lg:text-7xl">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-text/72 sm:text-xl">{hero.tagline}</p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-text/56">{hero.description}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="#download"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent via-accent-2 to-accent-3 px-6 py-4 text-sm font-semibold text-slate-950 shadow-glow transition hover:scale-[1.01]"
            >
              <Download className="h-4 w-4" />
              {hero.primaryCta}
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <Link
              href="#waitlist"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/10 px-6 py-4 text-sm font-semibold text-text backdrop-blur-xl transition hover:bg-white/15"
            >
              <PlayCircle className="h-4 w-4" />
              {hero.secondaryCta}
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <div className="rounded-3xl border border-white/12 bg-white/8 px-5 py-4 backdrop-blur-xl">
              <p className="text-xs uppercase tracking-[0.24em] text-text/55">{hero.statLabel}</p>
              <p className="mt-2 font-display text-3xl text-text">{hero.statValue}</p>
            </div>
            <div className="rounded-3xl border border-white/12 bg-white/8 px-5 py-4 backdrop-blur-xl">
              <p className="text-xs uppercase tracking-[0.24em] text-text/55">{t("whySwitchTitle")}</p>
              <p className="mt-2 max-w-xs text-sm leading-6 text-text/72">
                {t("whySwitchDescription")}
              </p>
            </div>
          </div>

          <div className="mt-10 flex items-center gap-3 text-sm text-text/55">
            <span className="rounded-full border border-white/12 px-3 py-1">{t("platformIos")}</span>
            <span className="rounded-full border border-white/12 px-3 py-1">{t("platformAndroid")}</span>
            <span className="rounded-full border border-white/12 px-3 py-1">{t("platformWaitlist")}</span>
            <span className="rounded-full border border-white/12 px-3 py-1">{t("platformApi")} </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex min-h-[32rem] items-center justify-center"
        >
          <div className="absolute inset-x-0 bottom-10 h-40 rounded-full bg-accent/20 blur-3xl" />
          <PhoneMockup
            src={hero.heroMockups[1] ?? hero.heroMockups[0]}
            title="Main app preview"
            className="absolute left-2 top-16 hidden h-[26rem] w-[13rem] -rotate-12 animate-float lg:block"
          />
          <PhoneMockup src={hero.heroMockups[0]} title="Primary app preview" className="relative z-10 h-[31rem] w-[15.5rem]" />
          <PhoneMockup
            src={hero.heroMockups[2] ?? hero.heroMockups[0]}
            title="Secondary app preview"
            className="absolute bottom-0 right-2 h-[24rem] w-[12rem] rotate-12 animate-float [animation-delay:1.6s]"
          />
        </motion.div>
      </div>
    </section>
  );
}
