import { Download, QrCode, SmartphoneCharging } from "lucide-react";

import { AnimatedSection } from "@/components/ui/animated-section";
import { WaitlistForm } from "@/components/waitlist-form";
import type { CtaContent } from "@/lib/types";

export function CtaSection({
  eyebrow,
  qrLabel,
  qrDescription,
  cta,
}: {
  eyebrow: string;
  qrLabel: string;
  qrDescription: string;
  cta: CtaContent;
}) {
  return (
    <AnimatedSection id="download" className="px-4 py-20 sm:px-6 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-8 rounded-[2rem] border border-white/12 bg-white/8 p-6 shadow-panel backdrop-blur-2xl lg:grid-cols-[1.2fr_0.8fr] lg:p-8">
        <div className="space-y-6">
          <span className="inline-flex rounded-full border border-white/12 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-text/60">
            {eyebrow}
          </span>
          <h2 className="font-display text-4xl leading-tight text-text lg:text-5xl">{cta.title}</h2>
          <p className="max-w-2xl text-base leading-7 text-text/68">{cta.description}</p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href="#"
              className="inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-accent via-accent-2 to-accent-3 px-6 py-4 text-sm font-semibold text-slate-950 shadow-glow"
            >
              <Download className="h-4 w-4" />
              {cta.appStoreLabel}
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/15 bg-white/10 px-6 py-4 text-sm font-semibold text-text"
            >
              <SmartphoneCharging className="h-4 w-4" />
              {cta.googlePlayLabel}
            </a>
          </div>

          <div className="grid gap-4 rounded-[1.8rem] border border-white/12 bg-slate-100/80 p-5 sm:grid-cols-[auto_1fr] dark:bg-slate-950/50">
            <img src={cta.qrCodeImage} alt="QR code" className="h-32 w-32 rounded-2xl border border-white/10 bg-white p-3" />
            <div className="self-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/8 px-3 py-1 text-xs uppercase tracking-[0.3em] text-text/60">
                <QrCode className="h-3.5 w-3.5" />
                {qrLabel}
              </div>
              <p className="mt-3 text-sm leading-6 text-text/65">{qrDescription}</p>
            </div>
          </div>
        </div>

        <div id="waitlist" className="scroll-mt-28">
          <WaitlistForm />
        </div>
      </div>
    </AnimatedSection>
  );
}
