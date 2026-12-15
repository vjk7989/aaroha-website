"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Logo } from "@/components/site/logo";
import { navLinks } from "@/lib/site";
import { cn } from "@/lib/utils";

const arrow =
  "size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5";

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || pathname !== "/";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        solid
          ? "border-line bg-cream/90 text-olive backdrop-blur"
          : "border-transparent bg-transparent text-white",
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link href="/" aria-label="Aaroha home">
          <Logo variant={solid ? "dark" : "light"} />
        </Link>
        <nav className="hidden items-center gap-8 text-[12px] uppercase tracking-[0.2em] md:flex">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="opacity-80 transition-opacity hover:opacity-100">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild size="pill" className="group hidden md:inline-flex">
            <Link href="/#book">
              Plan your occasion
              <ArrowUpRight className={arrow} />
            </Link>
          </Button>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu" className="md:hidden hover:bg-transparent">
                <Menu className="size-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-cream text-olive">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <nav className="mt-16 flex flex-col gap-6 px-6 font-display text-2xl uppercase tracking-[0.08em]">
                {navLinks.map((l) => (
                  <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
                    {l.label}
                  </Link>
                ))}
                <Button asChild size="pill" className="group mt-4">
                  <Link href="/#book" onClick={() => setOpen(false)}>
                    Plan your occasion
                    <ArrowUpRight className={arrow} />
                  </Link>
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
