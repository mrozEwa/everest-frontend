"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { NewsItem } from "@/lib/contentful";
import { youtubeThumb, formatDatePL } from "@/lib/youtube";

export default function NewsSlider({ items }: { items: NewsItem[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    setSnaps(emblaApi.scrollSnapList());
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    let paused = false;
    const root = emblaApi.rootNode();
    const pause = () => (paused = true);
    const resume = () => (paused = false);
    root.addEventListener("pointerenter", pause);
    root.addEventListener("pointerleave", resume);
    const id = window.setInterval(() => {
      if (!paused) emblaApi.scrollNext();
    }, 4000);
    return () => {
      window.clearInterval(id);
      root.removeEventListener("pointerenter", pause);
      root.removeEventListener("pointerleave", resume);
    };
  }, [emblaApi]);

  if (items.length === 0) return null;

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {items.map((item) => {
            const thumb = item.image ?? youtubeThumb(item.videoUrl);
            return (
              <div
                key={item.id}
                className="min-w-0 flex-[0_0_100%] px-3 sm:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
              >
                <Link
                  href={`/aktualnosci/${item.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-xl2 bg-white dark:bg-slate-900 shadow-lg ring-1 ring-brand-100 dark:ring-slate-800"
                >
                  <div className="relative aspect-[16/10] bg-brand-100 dark:bg-slate-800">
                    {thumb && (
                      <Image
                        src={thumb}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <time className="text-sm text-brand-500 dark:text-brand-400">
                      {formatDatePL(item.date)}
                    </time>
                    <h3 className="mt-2 line-clamp-2 font-heading text-lg font-bold text-brand-900 dark:text-slate-100">
                      {item.title}
                    </h3>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700 dark:text-brand-300">
                      Czytaj więcej
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        onClick={scrollPrev}
        aria-label="Poprzednie"
        className="absolute -left-2 top-[28%] grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-brand-700 dark:text-brand-300 shadow-md ring-1 ring-brand-100 dark:ring-slate-800 transition hover:bg-white dark:hover:bg-slate-900 lg:-left-5"
      >
        <ChevronLeft className="size-6" />
      </button>
      <button
        type="button"
        onClick={scrollNext}
        aria-label="Następne"
        className="absolute -right-2 top-[28%] grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-brand-700 dark:text-brand-300 shadow-md ring-1 ring-brand-100 dark:ring-slate-800 transition hover:bg-white dark:hover:bg-slate-900 lg:-right-5"
      >
        <ChevronRight className="size-6" />
      </button>

      <div className="mt-6 flex justify-center gap-2">
        {snaps.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Slajd ${i + 1}`}
            onClick={() => scrollTo(i)}
            className={cn(
              "h-2.5 rounded-full transition-all",
              i === selected ? "w-6 bg-brand-600" : "w-2.5 bg-brand-200"
            )}
          />
        ))}
      </div>
    </div>
  );
}
