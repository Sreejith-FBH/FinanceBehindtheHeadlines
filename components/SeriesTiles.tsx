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
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mb-8">
        {seriesNames.map((name) => {
          const parts = seriesMap.get(name)!;
          const isActive = activeSeries === name;
          return (
            <button
              key={name}
              onClick={() => setActiveSeries(isActive ? null : name)}
              aria-pressed={isActive}
              className={`focus-brass text-left rounded-lg border p-5 transition-colors ${
                isActive
                  ? "border-brand-gold bg-brand-gold/10"
                  : "border-brand-line bg-brand-navyLift hover:border-brand-gold/40"
              }`}
            >
              <p className="font-mono text-[10px] uppercase tag-eyebrow text-brand-gold mb-2">
                {parts.length} {parts.length === 1 ? "part" : "parts"}
              </p>
              <p className="font-display text-lg text-brand-paper leading-snug">
                {name}
              </p>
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
