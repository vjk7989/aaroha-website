import { cn } from "@/lib/utils";
import { Reveal } from "@/components/site/reveal";

export function SectionHeader({
  title,
  kicker,
  align = "left",
  dark = false,
  className,
}: {
  title: string;
  kicker?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
}) {
  const center = align === "center";
  return (
    <Reveal className={cn(center && "text-center", className)}>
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
