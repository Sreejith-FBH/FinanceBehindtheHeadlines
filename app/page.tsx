"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import LiveDecodeHero from "@/components/LiveDecodeHero";
import ArticleCard from "@/components/ArticleCard";
import HorizontalCarousel from "@/components/HorizontalCarousel";
import SeriesTiles from "@/components/SeriesTiles";
import { articles } from "@/data/articles";

export default function HomePage() {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const loopingRef = useRef(false);

  const recent = [...articles]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  const libraryPreview = [...articles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  // When the very end of the home page comes into view, loop back to the
  // hero section — so the page reads as a continuous, looping scroll.
  useEffect(() => {
    const el = sentinelRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !loopingRef.current) {
          loopingRef.current = true;
          window.setTimeout(() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }, 500);
        } else if (!entry.isIntersecting) {
          loopingRef.current = false;
        }
      },
      { threshold: 0.9 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section id="home" className="snap-start">
        <LiveDecodeHero />
      </section>

      <section
        id="recent"
        className="snap-start min-h-screen flex flex-col justify-center max-w-6xl mx-auto px-6 py-16 border-t border-brand-line"
      >
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-2xl text-brand-paper">Recent Entries</h2>
          <Link
            href="/library"
            className="focus-brass font-mono text-xs uppercase tag-eyebrow text-brand-gold hover:underline"
          >
            View full library →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {recent.map((a, i) => (
            <ArticleCard key={a.slug} article={a} index={i} />
          ))}
        </div>
      </section>

      <section
        id="library"
        className="snap-start min-h-screen flex flex-col justify-center max-w-6xl mx-auto px-6 py-16 border-t border-brand-line"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-xs tag-eyebrow uppercase text-brand-gold mb-2">
              The Library
            </p>
            <h2 className="font-display text-2xl text-brand-paper">
              Every entry, filed and ready.
            </h2>
          </div>
          <Link
            href="/library"
            className="focus-brass font-mono text-xs uppercase tag-eyebrow text-brand-gold hover:underline whitespace-nowrap"
          >
            View more for detailed browsing →
          </Link>
        </div>
        <HorizontalCarousel articles={libraryPreview} />
      </section>

      <section
        id="series"
        className="snap-start min-h-screen flex flex-col justify-center max-w-6xl mx-auto px-6 py-16 border-t border-brand-line"
      >
        <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-xs tag-eyebrow uppercase text-brand-gold mb-2">
              Series
            </p>
            <h2 className="font-display text-2xl text-brand-paper">
              Stories told in parts.
            </h2>
          </div>
          <Link
            href="/series"
            className="focus-brass font-mono text-xs uppercase tag-eyebrow text-brand-gold hover:underline whitespace-nowrap"
          >
            View all series →
          </Link>
        </div>
        <SeriesTiles />
      </section>

      <section
        id="about"
        className="snap-start min-h-screen flex flex-col justify-center max-w-3xl mx-auto px-6 py-16 border-t border-brand-line"
      >
        <p className="font-mono text-xs tag-eyebrow uppercase text-brand-gold mb-3">
          About
        </p>
        <h2 className="font-display text-3xl text-brand-paper mb-6">CA Sreejith</h2>
        <div className="space-y-5 text-brand-paper/90 font-body leading-relaxed">
          <p>
            I&rsquo;m a CA Finalist with three years of articleship across
            statutory audit, GST, direct tax, and ROC compliance — spanning
            India and the GCC. Finance Behind the Headlines is where that
            training meets a simple belief: every business story, however
            loud the headline, is decided by numbers most people never read.
          </p>
        </div>
        <div className="flex items-center gap-6 mt-8">
          <Link
            href="/about"
            className="focus-brass font-mono text-xs uppercase tag-eyebrow text-brand-gold hover:underline"
          >
            Read full bio →
          </Link>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="focus-brass font-mono text-xs uppercase tag-eyebrow text-brand-slate hover:text-brand-gold transition-colors"
          >
            ↑ Back to home
          </button>
        </div>
      </section>

      {/* Sentinel: when this scrolls into view, loop back to the hero */}
      <div ref={sentinelRef} aria-hidden className="h-2" />
    </>
  );
}
