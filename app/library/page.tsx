"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ArticleCard from "@/components/ArticleCard";
import FilterBar from "@/components/FilterBar";
import { articles, allFrameworks, allSectors, type Framework } from "@/data/articles";

export default function LibraryPage() {
  const [activeFramework, setActiveFramework] = useState<Framework | null>(null);
  const [activeSectors, setActiveSectors] = useState<string[]>([]);

  const filtered = useMemo(() => {
    return articles.filter((a) => {
      const frameworkMatch = !activeFramework || a.framework === activeFramework;
      const sectorMatch =
        activeSectors.length === 0 ||
        activeSectors.every((s) => a.sectors.includes(s));
      return frameworkMatch && sectorMatch;
    });
  }, [activeFramework, activeSectors]);

  return (
    <section className="max-w-6xl mx-auto px-6 py-14">
      <p className="font-mono text-xs tag-eyebrow uppercase text-brand-gold mb-3">
        The Library
      </p>
      <h1 className="font-display text-4xl text-brand-paper mb-8">
        Every entry, filed by story and sector.
      </h1>

      <FilterBar
        allFrameworks={allFrameworks}
        allSectors={allSectors}
        activeFramework={activeFramework}
        activeSectors={activeSectors}
        onToggleFramework={(f) =>
          setActiveFramework((curr) => (curr === f ? null : f))
        }
        onToggleSector={(s) =>
          setActiveSectors((curr) =>
            curr.includes(s) ? curr.filter((x) => x !== s) : [...curr, s]
          )
        }
        onClear={() => {
          setActiveFramework(null);
          setActiveSectors([]);
        }}
      />

      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((a, i) => (
            <motion.div
              key={a.slug}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <ArticleCard article={a} index={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="font-mono text-sm text-brand-slate mt-10">
          No entries match that combination yet. Clear a filter to see more.
        </p>
      )}
    </section>
  );
}
