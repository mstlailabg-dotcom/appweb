import { cn } from "@/lib/utils";

export function PhoneMockup({
  src,
  title,
  className,
}: {
  src: string;
  title: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group relative overflow-hidden rounded-[2.4rem] border border-white/15 bg-white/10 p-2 shadow-panel backdrop-blur-2xl",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-x-10 top-0 h-8 rounded-b-3xl bg-black/70" />
      <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-200 dark:bg-slate-950">
        <img src={src} alt={title} className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.02]" />
      </div>
    </div>
  );
}
