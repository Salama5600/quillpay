"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { StarRating } from "@/components/ui/star-rating";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/types/testimonial";

export type TestimonialsSliderProps = {
  items: Testimonial[];
};

export function TestimonialsSlider({ items }: TestimonialsSliderProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: false,
    breakpoints: {
      "(min-width: 768px)": { active: false },
    },
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div>
      <div className="overflow-hidden md:overflow-visible" ref={emblaRef}>
        <div className="flex gap-5 md:grid md:grid-cols-3 md:gap-4 lg:gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="min-w-0 flex-[0_0_88%] sm:flex-[0_0_72%] md:flex-none"
            >
              <Card
                interactive
                className="flex h-full flex-col justify-between p-5 sm:p-6 lg:p-7"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <StarRating
                      rating={item.rating}
                      size="sm"
                      label={`${item.name} rated Quillpay ${item.rating} out of 5 stars`}
                    />
                    <Badge variant="mint">{item.resultChip}</Badge>
                  </div>

                  <blockquote className="text-ink mt-4 text-[16px] leading-[26px] md:text-[15px] md:leading-[24px] lg:text-[17px] lg:leading-[27px]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="border-line mt-6 flex items-center gap-3.5 border-t pt-5">
                  <img
                    src={item.avatar.src}
                    alt={item.avatar.alt}
                    width={56}
                    height={56}
                    loading="lazy"
                    decoding="async"
                    className="h-14 w-14 shrink-0 rounded-full object-cover ring-2 ring-surface"
                  />
                  <div className="min-w-0">
                    <p className="font-heading text-ink truncate text-sm font-bold">
                      {item.name}
                    </p>
                    <p className="text-muted text-xs leading-5">
                      {item.role}, {item.location}
                    </p>
                  </div>
                </figcaption>
              </Card>
            </div>
          ))}
        </div>
      </div>

      {/* Pagination dots visible only on mobile slider */}
      <div
        className="mt-5 flex items-center justify-center gap-2 md:hidden"
        role="tablist"
        aria-label="Testimonial slides"
      >
        {items.map((item, idx) => {
          const active = idx === selectedIndex;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-label={`View testimonial from ${item.name}`}
              onClick={() => emblaApi?.scrollTo(idx)}
              className={cn(
                "h-2.5 cursor-pointer rounded-full transition-all focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none",
                active ? "bg-brand w-6" : "bg-line w-2.5"
              )}
            />
          );
        })}
      </div>
    </div>
  );
}
