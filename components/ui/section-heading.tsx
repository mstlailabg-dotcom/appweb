import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-3xl space-y-4", align === "center" && "mx-auto text-center")}>
      <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.3em] text-text/70 backdrop-blur-xl">
        {eyebrow}
      </span>
      <h2 className="font-display text-3xl leading-tight text-text sm:text-4xl lg:text-5xl">{title}</h2>
      <p className="text-base leading-7 text-text/70 sm:text-lg">{description}</p>
    </div>
  );
}

