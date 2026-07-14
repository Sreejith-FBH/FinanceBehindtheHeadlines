"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import ArticleCard from "@/components/ArticleCard";
import type { Article } from "@/data/articles";

export default function HorizontalCarousel({ articles }: { articles: Article[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateArrows = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateArrows();
    const el = trackRef.current;
    if (!el) return;
    el.addEventListener("scroll", updateArrows, { passive: true });
    window.addEventListener("resize", updateArrows);
    return () => {
      el.removeEventListener("scroll", updateArrows);
      window.removeEventListener("resize", updateArrows);
    };
  }, [updateArrows]);

  const scrollByCard = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector("[data-card]") as HTMLElement | null;
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="relative">
      {/* Side buttons */}
      <button
        aria-label="Scroll left"
        onClick={() => scrollByCard(-1)}
        disabled={!canScrollLeft}
        className={`focus-brass absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 h-11 w-11 rounded-full border border-brand-line bg-brand-navy/90 backdrop-blur flex items-center justify-center text-brand-gold transition-opacity ${
          canScrollLeft ? "opacity-100 hover:border-brand-gold/60" : "opacity-0 pointer-events-none"
        }`}
      >
        <span aria-hidden className="font-mono text-lg -mt-0.5">‹</span>
      </button>

      <button
        aria-label="Scroll right"
        onClick={() => scrollByCard(1)}
        disabled={!canScrollRight}
        className={`focus-brass absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 h-11 w-11 rounded-full border border-brand-line bg-brand-navy/90 backdrop-blur flex items-center justify-center text-brand-gold transition-opacity ${
          canScrollRight ? "opacity-100 hover:border-brand-gold/60" : "opacity-0 pointer-events-none"
        }`}
      >
        <span aria-hidden className="font-mono text-lg -mt-0.5">›</span>
      </button>

      {/* fade edges */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-brand-navy to-transparent z-[1]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-brand-navy to-transparent z-[1]" />

      <div
        ref={trackRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-px-6 pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {articles.map((a, i) => (
          <div
            key={a.slug}
            data-card
            className="snap-start shrink-0 w-[82%] xs:w-[70%] sm:w-[46%] lg:w-[31%]"
          >
            <ArticleCard article={a} index={i} />
          </div>
        ))}
      </div>
    </div>
  );
}
