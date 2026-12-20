"use client";

import { useRef, useState, useEffect, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "reicon-react";

interface CarouselProps {
  items: ReactNode[];
}

export default function Carousel({ items }: CarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = (index: number) => {
    const container = scrollRef.current;
    if (!container) return;

    const safeIndex = Math.max(0, Math.min(index, items.length - 1));

    container.scrollTo({
      left: safeIndex * container.clientWidth,
      behavior: "smooth",
    });

    setActiveIndex(safeIndex);
  };

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let scrollTimeout: ReturnType<typeof setTimeout>;

    const handleScroll = () => {
      clearTimeout(scrollTimeout);

      scrollTimeout = setTimeout(() => {
        const index = Math.round(container.scrollLeft / container.clientWidth);

        setActiveIndex(Math.max(0, Math.min(index, items.length - 1)));
      }, 50);
    };

    container.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      container.removeEventListener("scroll", handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, [items.length]);

  const pageStart = Math.floor(activeIndex / 10) * 10;
  const visibleDots = Math.min(10, items.length - pageStart);

  if (!items.length) return null;

  return (
    <div className="w-full flex flex-col gap-5">
      {/* Carousel */}
      <div className="flex items-center gap-3 w-full">
        {/* Previous */}
        <button
          type="button"
          onClick={() => scrollToIndex(activeIndex - 1)}
          disabled={activeIndex === 0}
          className="hidden md:flex shrink-0 size-11 items-center justify-center rounded-full bg-surface2 border border-border-color2 disabled:opacity-30 hover:bg-surface transition-all"
        >
          <ArrowLeft size={20} />
        </button>

        {/* Slides */}
        <div
          ref={scrollRef}
          className="flex-1 min-w-0 flex overflow-x-auto snap-x snap-mandatory scroll-smooth scrollbar-hide"
        >
          {items.map((item, index) => (
            <div key={index} className="w-full shrink-0 snap-start">
              {item}
            </div>
          ))}
        </div>

        {/* Next */}
        <button
          type="button"
          onClick={() => scrollToIndex(activeIndex + 1)}
          disabled={activeIndex === items.length - 1}
          className="hidden md:flex shrink-0 size-11 items-center justify-center rounded-full bg-surface2 border border-border-color2 disabled:opacity-30 hover:bg-surface transition-all"
        >
          <ArrowRight size={20} />
        </button>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-center gap-2">
        {Array.from({ length: visibleDots }).map((_, index) => {
          const realIndex = pageStart + index;

          return (
            <button
              type="button"
              key={realIndex}
              onClick={() => scrollToIndex(realIndex)}
              aria-label={`Go to slide ${realIndex + 1}`}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeIndex === realIndex
                  ? "w-6 bg-white"
                  : "w-2 bg-border-color2 hover:bg-white/50"
              }`}
            />
          );
        })}
      </div>
    </div>
  );
}
