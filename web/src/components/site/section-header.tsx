import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/reveal";

export function SectionHeader({
  eyebrow,
  title,
  kicker,
  align = "left",
  dark = false,
  className,
}: {
  eyebrow: string;
  title: string;
  kicker?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}) {
  const center = align === "center";
  return (
    <Reveal className={cn(center && "text-center", className)}>
      <div
        className={cn(
          "flex items-center gap-2 font-sans text-[11px] font-medium uppercase tracking-[0.2em]",
          dark ? "text-white/80" : "text-olive/70",
          center && "justify-center",
        )}
      >
        <span className="size-1.5 rounded-full bg-gold" />
        {eyebrow}
      </div>
      <h2
        className={cn(
          "mt-5 max-w-[20ch] font-display text-4xl font-normal leading-[1.05] tracking-[-0.01em] md:text-[56px]",
          dark ? "text-white" : "text-olive",
          center && "mx-auto",
        )}
      >
        {title}
      </h2>
      {kicker && (
        <p className={cn("mt-4 font-sans text-base", dark ? "text-white/80" : "text-olive/70")}>
          {kicker}
        </p>
      )}
    </Reveal>
  );
}
