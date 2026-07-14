"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { articles, type Article } from "@/data/articles";

function buildSeriesMap() {
  const map = new Map<string, Article[]>();
  for (const a of articles) {
    if (!a.series) continue;
    const list = map.get(a.series) ?? [];
    list.push(a);
    map.set(a.series, list);
  }
  return map;
}

export default function SeriesTiles() {
  const seriesMap = buildSeriesMap();
  const seriesNames = Array.from(seriesMap.keys());
  const [activeSeries, setActiveSeries] = useState<string | null>(
    seriesNames[0] ?? null
  );

  if (seriesNames.length === 0) {
    return <p className="text-brand-slate font-body">No multi-part series yet.</p>;
  }

  const activeParts = activeSeries
    ? [...(seriesMap.get(activeSeries) ?? [])].sort(
        (a, b) => (a.seriesPart ?? 0) - (b.seriesPart ?? 0)
      )
    : [];

  return (
    <div>
      {/* Tiles share the article cards' 16:9 cover ratio for a consistent shelf */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {seriesNames.map((name) => {
          const parts = seriesMap.get(name)!;
          const isActive = activeSeries === name;
          return (
            <button
              key={name}
              onClick={() => setActiveSeries(isActive ? null : name)}
              aria-pressed={isActive}
              className={`focus-brass group text-left rounded-lg border overflow-hidden transition-colors ${
                isActive
                  ? "border-brand-gold"
                  : "border-brand-line hover:border-brand-gold/50"
              }`}
            >
              <div
                className={`aspect-video flex flex-col items-center justify-center gap-3 px-6 text-center border-b border-brand-line transition-colors ${
                  isActive ? "bg-brand-gold/10" : "bg-brand-navyLift2"
                }`}
              >
                <p className="font-mono text-[10px] uppercase tag-eyebrow text-brand-gold">
                  {parts.length} {parts.length === 1 ? "part" : "parts"}
                </p>
                <p className="font-display text-lg text-brand-paper leading-snug group-hover:text-brand-gold transition-colors">
                  {name}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        {activeSeries && (
          <motion.div
            key={activeSeries}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3 }}
            className="border border-brand-line rounded-lg p-6 bg-brand-navyLift"
          >
            <h3 className="font-display text-xl text-brand-paper mb-4">
              {activeSeries}
            </h3>
            <ol className="space-y-2">
              {activeParts.map((p) => (
                <li key={p.slug} className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-brand-gold w-6">
                    {String(p.seriesPart).padStart(2, "0")}
                  </span>
                  <Link
                    href={`/articles/${p.slug}`}
                    className="focus-brass text-brand-paper hover:text-brand-gold transition-colors font-body"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ol>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
