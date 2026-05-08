import { getIcon } from "@/lib/icon-map";
import type { FeatureItem } from "@/lib/types";
import { AnimatedSection } from "@/components/ui/animated-section";
import { SectionHeading } from "@/components/ui/section-heading";

export function FeaturesSection({
  eyebrow,
  title,
  description,
  features,
}: {
  eyebrow: string;
  title: string;
  description: string;
  features: FeatureItem[];
}) {
  return (
    <AnimatedSection id="features" className="px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = getIcon(feature.icon);
            return (
              <div
                key={`${feature.title}-${index}`}
                className="group relative overflow-hidden rounded-[2rem] border border-white/12 bg-white/8 p-6 shadow-panel backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/12"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/30 to-accent-3/30 text-text">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-xl text-text">{feature.title}</h3>
                <p className="mt-3 text-sm leading-6 text-text/65">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
