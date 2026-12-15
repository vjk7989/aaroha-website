"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Reveal } from "@/components/site/reveal";
import type { GalleryItem } from "@/lib/gallery";
import { cn } from "@/lib/utils";

const spans = {
  lg: "col-span-2 row-span-2",
  wide: "col-span-2",
  tall: "row-span-2",
  sm: "",
};

export function GalleryGrid({ items, limit }: { items: GalleryItem[]; limit?: number }) {
  const shown = limit ? items.slice(0, limit) : items;
  const [index, setIndex] = useState<number | null>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);
  const step = (d: number) =>
    setIndex((i) => (i === null ? i : (i + d + shown.length) % shown.length));
  const current = index === null ? null : shown[index];

  return (
    <>
      <div className="grid auto-rows-[180px] grid-flow-dense grid-cols-2 gap-3 md:auto-rows-[220px] md:grid-cols-4 md:gap-4">
        {shown.map((item, i) => (
          <Reveal key={item.src} delay={(i % 4) * 0.08} className={cn("min-h-0", spans[item.span ?? "sm"])}>
            <button
              type="button"
              aria-label={`View photo: ${item.alt}`}
              onClick={(e) => {
                openerRef.current = e.currentTarget;
                setIndex(i);
              }}
              className="group relative block size-full overflow-hidden rounded-[20px] bg-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <Image
                src={item.src}
                alt=""
                fill
                sizes="(min-width: 768px) 25vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
              />
              {item.caption && (
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-kaala/80 to-transparent p-4 pt-10 text-left text-sm text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  {item.caption}
                </span>
              )}
            </button>
          </Reveal>
        ))}
      </div>
      <Dialog open={index !== null} onOpenChange={(o) => !o && setIndex(null)}>
        <DialogContent
          className="max-w-4xl gap-3 border-gold/40 bg-kaala/95 p-3 text-white sm:max-w-4xl"
          onCloseAutoFocus={(e) => {
            e.preventDefault();
            openerRef.current?.focus();
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
        >
          <DialogTitle className="sr-only">{current?.caption ?? current?.alt ?? "Photo"}</DialogTitle>
          {current && (
            <>
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
                <Image src={current.src} alt={current.alt} fill sizes="(min-width: 896px) 896px, 100vw" className="object-contain" />
              </div>
              <div className="flex items-center justify-between gap-4 px-1 pb-1">
                <button type="button" aria-label="Previous photo" onClick={() => step(-1)} className="rounded-full p-2 hover:bg-white/10">
                  <ChevronLeft className="size-6" />
                </button>
                <p className="text-center font-serif text-lg italic">{current.caption ?? current.alt}</p>
                <button type="button" aria-label="Next photo" onClick={() => step(1)} className="rounded-full p-2 hover:bg-white/10">
                  <ChevronRight className="size-6" />
                </button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
