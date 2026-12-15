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
          "flex items-center gap-3 font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-gold",
          center && "justify-center",
        )}
      >
        <span className="h-px w-6 bg-gold" />
        {eyebrow}
      </div>
      <h2
        className={cn(
          "mt-5 max-w-[20ch] font-display text-3xl uppercase leading-tight tracking-[0.04em] md:text-5xl",
          dark ? "text-white" : "text-olive",
          center && "mx-auto",
        )}
      >
        {title}
      </h2>
      {kicker && (
        <p
          className={cn(
            "mt-4 font-serif text-lg italic",
            dark ? "text-white/80" : "text-olive/75",
          )}
        >
          {kicker}
        </p>
      )}
    </Reveal>
  );
}
