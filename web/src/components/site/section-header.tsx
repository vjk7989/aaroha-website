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
          "flex items-center gap-3 text-xs font-medium uppercase tracking-[0.2em]",
          dark ? "text-gold" : "text-clay",
          center && "justify-center",
        )}
      >
        <span className="h-px w-6 bg-gold" />
        {eyebrow}
      </div>
      <h2
        className={cn(
          "mt-5 max-w-[16ch] font-display text-4xl leading-[1.05] tracking-tight md:text-6xl",
          dark ? "text-cream" : "text-ink",
          center && "mx-auto",
        )}
      >
        {title}
      </h2>
      {kicker && (
        <p
          className={cn(
            "mt-4 font-serif text-xl italic md:text-2xl",
            dark ? "text-cream/80" : "text-ink-soft",
          )}
        >
          {kicker}
        </p>
      )}
    </Reveal>
  );
}
