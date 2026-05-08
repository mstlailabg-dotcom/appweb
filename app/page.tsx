import { ArrowRight, Code2, HeartHandshake, Sparkles } from "lucide-react";
import Link from "next/link";

import { BlogPreview } from "@/components/blog-preview";
import { CtaSection } from "@/components/cta-section";
import { FeaturesSection } from "@/components/features-section";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { Navbar } from "@/components/navbar";
import { ShowcaseSection } from "@/components/showcase-section";
import { AnimatedSection } from "@/components/ui/animated-section";
import { getBlogs, getSiteContent } from "@/lib/storage";

export default async function HomePage() {
  const [content, blogs] = await Promise.all([getSiteContent(), getBlogs()]);

  return (
    <main className="page-shell">
      <Navbar
        appName={content.appName}
        navItems={content.navItems}
        primaryLabel={content.hero.primaryCta}
        secondaryLabel={content.hero.secondaryCta}
      />
      <Hero hero={content.hero} appName={content.appName} />
      <ShowcaseSection
        title={content.showcaseHeading}
        description={content.showcaseDescription}
        screenshots={content.screenshots}
      />
      <FeaturesSection
        title={content.featuresHeading}
        description={content.featuresDescription}
        features={content.features}
      />
      <HowItWorks title={content.stepsHeading} description={content.stepsDescription} steps={content.steps} />

      <AnimatedSection id="developers" className="px-4 py-20 sm:px-6 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
          <div className="rounded-[2rem] border border-white/12 bg-white/8 p-6 shadow-panel backdrop-blur-2xl lg:col-span-2">
            <span className="inline-flex rounded-full border border-white/12 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-text/55">
              Developers
            </span>
            <h2 className="mt-5 font-display text-4xl text-text">An API surface that feels as polished as the app.</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-text/65">
              Ship community bots, moderation tools, analytics dashboards, and custom onboarding flows with a clean developer experience.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Webhooks", "REST API", "Role sync", "Moderation events", "OAuth ready"].map((item) => (
                <span key={item} className="rounded-full border border-white/12 px-4 py-2 text-sm text-text/70">
                  {item}
                </span>
              ))}
            </div>
            <Link
              href="#download"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent via-accent-2 to-accent-3 px-5 py-3 text-sm font-semibold text-slate-950"
            >
              Explore developer access
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-6">
            <div id="careers" className="rounded-[2rem] border border-white/12 bg-white/8 p-6 shadow-panel backdrop-blur-2xl">
              <Code2 className="h-6 w-6 text-accent" />
              <h3 className="mt-4 font-display text-2xl text-text">Careers</h3>
              <p className="mt-3 text-sm leading-6 text-text/65">
                We are building with care across product, motion, community, and infrastructure.
              </p>
              <div className="mt-5 text-sm text-text/75">Remote-friendly, craft-focused, and shipping deliberately.</div>
            </div>
            <div id="donate" className="rounded-[2rem] border border-white/12 bg-white/8 p-6 shadow-panel backdrop-blur-2xl">
              <HeartHandshake className="h-6 w-6 text-accent-2" />
              <h3 className="mt-4 font-display text-2xl text-text">Donate</h3>
              <p className="mt-3 text-sm leading-6 text-text/65">
                Support privacy-first tooling, creator education, and sustainable product development.
              </p>
              <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-text">
                <Sparkles className="h-4 w-4" />
                Community-backed roadmap
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <BlogPreview title={content.blogHeading} description={content.blogDescription} blogs={blogs.slice(0, 3)} />
      <CtaSection cta={content.cta} />
      <Footer footer={content.footer} navItems={content.navItems} />
    </main>
  );
}

