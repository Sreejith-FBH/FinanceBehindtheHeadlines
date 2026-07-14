"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import LiveDecodeHero from "@/components/LiveDecodeHero";
import HorizontalCarousel from "@/components/HorizontalCarousel";
import SeriesTiles from "@/components/SeriesTiles";
import SectionBackground from "@/components/SectionBackground";
import { articles } from "@/data/articles";

export default function HomePage() {
  const sentinelRef = useRef<HTMLDivElement>(null);
  const loopingRef = useRef(false);

  const sortedByDate = [...articles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  // Recent Entries: the last 10 published pieces, browsable with arrows.
  const recentTen = sortedByDate.slice(0, 10);

  const libraryPreview = sortedByDate;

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
      {/* HOME — a full-screen landing moment */}
      <section id="home" className="snap-start">
        <LiveDecodeHero />
      </section>

      {/* RECENT — alternate tone, ledger dot-grid drifting behind the shelf */}
      <section
        id="recent"
        className="relative snap-start min-h-screen flex flex-col justify-center px-6 py-16 border-t border-brand-line bg-brand-navyLift overflow-hidden"
      >
        <SectionBackground variant="dots" />
        <div className="relative max-w-6xl mx-auto w-full">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="font-mono text-xs tag-eyebrow uppercase text-brand-gold mb-2">
                Latest Entries
              </p>
              <h2 className="font-display text-2xl text-brand-paper">Recent Entries</h2>
            </div>
            <Link
              href="/library"
              className="focus-brass font-mono text-xs uppercase tag-eyebrow text-brand-gold hover:underline whitespace-nowrap"
            >
              View full library →
            </Link>
          </div>
          <HorizontalCarousel articles={recentTen} />
        </div>
      </section>

      {/* LIBRARY — base tone, ruled lines panning like ledger pages */}
      <section
        id="library"
        className="relative snap-start min-h-screen flex flex-col justify-center px-6 py-16 border-t border-brand-line bg-brand-navy overflow-hidden"
      >
        <SectionBackground variant="lines" />
        <div className="relative max-w-6xl mx-auto w-full">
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
        </div>
      </section>

      {/* SERIES — alternate tone, drifting gold light */}
      <section
        id="series"
        className="relative snap-start min-h-screen flex flex-col justify-center px-6 py-16 border-t border-brand-line bg-brand-navyLift overflow-hidden"
      >
        <SectionBackground variant="blobs" />
        <div className="relative max-w-6xl mx-auto w-full">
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
        </div>
      </section>

      {/* ABOUT — base tone, calm and still */}
      <section
        id="about"
        className="relative snap-start min-h-screen flex flex-col justify-center px-6 py-16 border-t border-brand-line bg-brand-navy overflow-hidden"
      >
        <SectionBackground variant="still" />
        <div className="relative max-w-3xl mx-auto w-full">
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
        </div>
      </section>

      {/* Sentinel: when this scrolls into view, loop back to the hero */}
      <div ref={sentinelRef} aria-hidden className="h-2" />
    </>
  );
}
