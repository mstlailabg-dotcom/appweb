import { AnimatedSection } from "@/components/ui/animated-section";
import { PhoneMockup } from "@/components/ui/phone-mockup";
import { SectionHeading } from "@/components/ui/section-heading";
import type { ScreenshotItem } from "@/lib/types";

export function ShowcaseSection({
  eyebrow,
  title,
  description,
  carouselEyebrow,
  carouselTitle,
  carouselDescription,
  sceneLabel,
  screenshots,
}: {
  eyebrow: string;
  title: string;
  description: string;
  carouselEyebrow: string;
  carouselTitle: string;
  carouselDescription: string;
  sceneLabel: string;
  screenshots: ScreenshotItem[];
}) {
  const gridItems = screenshots.slice(0, 8);
  const carouselItems = screenshots.slice(8, 17);
  const alternatingItems = screenshots.slice(17);

  return (
    <AnimatedSection className="space-y-10 px-4 py-20 sm:px-6 lg:py-28" delay={0.1}>
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow={eyebrow} title={title} description={description} />

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {gridItems.map((item) => (
            <div key={item.id} className="rounded-[2rem] border border-white/12 bg-white/8 p-5 shadow-panel backdrop-blur-2xl">
              <PhoneMockup src={item.image} title={item.title} className="h-[19rem] w-full rounded-[2rem]" />
              <h3 className="mt-5 font-display text-xl text-text">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-text/65">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 overflow-hidden rounded-[2rem] border border-white/12 bg-white/8 p-5 shadow-panel backdrop-blur-2xl">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-text/55">{carouselEyebrow}</p>
              <h3 className="mt-2 font-display text-2xl text-text">{carouselTitle}</h3>
            </div>
            <p className="max-w-xl text-sm leading-6 text-text/60">{carouselDescription}</p>
          </div>

          <div className="flex snap-x gap-5 overflow-x-auto pb-2">
            {carouselItems.map((item) => (
              <div key={item.id} className="min-w-[16rem] snap-start rounded-[1.8rem] border border-white/10 bg-slate-100/80 p-4 dark:bg-slate-950/50">
                <PhoneMockup src={item.image} title={item.title} className="h-[20rem] w-full" />
                <h4 className="mt-4 text-lg font-semibold text-text">{item.title}</h4>
                <p className="mt-2 text-sm leading-6 text-text/60">{item.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6">
          {alternatingItems.map((item, index) => (
            <div
              key={item.id}
              className="grid items-center gap-8 rounded-[2rem] border border-white/12 bg-white/8 p-6 shadow-panel backdrop-blur-2xl lg:grid-cols-2 lg:p-8"
            >
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <p className="text-xs uppercase tracking-[0.3em] text-text/55">{sceneLabel} {item.id}</p>
                <h3 className="mt-3 font-display text-2xl text-text lg:text-3xl">{item.title}</h3>
                <p className="mt-4 max-w-xl text-base leading-7 text-text/68">{item.description}</p>
              </div>
              <PhoneMockup
                src={item.image}
                title={item.title}
                className={`mx-auto h-[25rem] w-[13rem] ${index % 2 === 1 ? "lg:order-1" : ""}`}
              />
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
