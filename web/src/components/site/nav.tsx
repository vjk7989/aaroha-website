"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, House, Images, Phone, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/logo";
import { navLinks } from "@/lib/site";
import { cn } from "@/lib/utils";

const tabs = [
  { label: "Home", href: "/", Icon: House, match: (p: string) => p === "/" },
  {
    label: "Experiences",
    href: "/#experiences",
    Icon: Sparkles,
    match: (p: string) => p === "/experiences" || p.startsWith("/experiences/"),
  },
  { label: "Gallery", href: "/gallery/", Icon: Images, match: (p: string) => p === "/gallery" || p === "/gallery/" },
  {
    label: "Journal",
    href: "/blog/",
    Icon: BookOpen,
    match: (p: string) => p === "/blog" || p.startsWith("/blog/"),
  },
  { label: "Contact", href: "/contact/", Icon: Phone, match: (p: string) => p === "/contact" || p === "/contact/" },
];

export function Nav() {
  const pathname = usePathname();

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b border-line/60 bg-white/90 text-olive backdrop-blur",
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-20">
          <Link href="/" aria-label="Aaroha home" className="inline-flex min-h-11 items-center">
            <Logo />
          </Link>
          <nav className="hidden items-center gap-8 text-[14px] md:flex">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={cn(
                  "py-3 transition-colors hover:text-olive",
                  pathname === l.href || pathname === l.href.replace(/\/$/, "") ? "text-olive" : "text-olive/70",
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild size="pill" className="group hidden md:inline-flex">
              <Link href="/#book">
                Plan your occasion
                <span className="size-1.5 rounded-full bg-gold" />
              </Link>
            </Button>
          </div>
        </div>
      </header>
      <nav
        aria-label="Mobile"
        className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        <div className="grid grid-cols-5">
          {tabs.map(({ label, href, Icon, match }) => {
            const active = match(pathname);
            return (
              <Link
                key={label}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-16 flex-col items-center justify-center gap-1",
                  active ? "text-olive" : "text-olive/70",
                )}
              >
                <Icon className={cn("size-5", active && "text-gold-ink")} aria-hidden />
                <span className="text-[11px] font-medium">{label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
