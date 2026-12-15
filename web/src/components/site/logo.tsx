import Image from "next/image";
import { asset } from "@/lib/asset";
import { cn } from "@/lib/utils";

export function Logo({
  variant = "dark",
  className,
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  return (
    <Image
      src={asset(`/brand/logo-${variant}.png`)}
      alt="Aaroha"
      width={933}
      height={194}
      className={cn("h-8 w-auto min-w-[120px]", className)}
    />
  );
}

export function Monogram({
  tone = "gold",
  decorative = true,
  className,
}: {
  tone?: "gold" | "olive";
  decorative?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={asset(`/brand/monogram-${tone}.png`)}
      alt={decorative ? "" : "Aaroha"}
      aria-hidden={decorative || undefined}
      width={478}
      height={468}
      className={className}
    />
  );
}
