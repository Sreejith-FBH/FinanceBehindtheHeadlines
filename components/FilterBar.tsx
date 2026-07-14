"use client";

import type { Framework } from "@/data/articles";

export default function FilterBar({
  allFrameworks,
  allSectors,
  activeFramework,
  activeSectors,
  onToggleFramework,
  onToggleSector,
  onClear,
}: {
  allFrameworks: Framework[];
  allSectors: string[];
  activeFramework: Framework | null;
  activeSectors: string[];
  onToggleFramework: (f: Framework) => void;
  onToggleSector: (s: string) => void;
  onClear: () => void;
}) {
  const hasFilters = activeFramework !== null || activeSectors.length > 0;

  return (
    <div className="mb-10 space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[10px] uppercase tag-eyebrow text-brand-slate mr-2">
          Framework
        </span>
        {allFrameworks.map((f) => (
          <button
            key={f}
            onClick={() => onToggleFramework(f)}
            className={`focus-brass font-mono text-xs uppercase tag-eyebrow px-3 py-1.5 rounded-full border transition-colors ${
              activeFramework === f
                ? "border-brand-gold text-brand-gold bg-brand-gold/10"
                : "border-brand-line text-brand-slate hover:border-brand-gold/40"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-[10px] uppercase tag-eyebrow text-brand-slate mr-2">
          Sector
        </span>
        {allSectors.map((s) => (
          <button
            key={s}
            onClick={() => onToggleSector(s)}
            className={`focus-brass font-mono text-xs uppercase tag-eyebrow px-3 py-1.5 rounded-full border transition-colors ${
              activeSectors.includes(s)
                ? "border-brand-gold text-brand-gold bg-brand-gold/10"
                : "border-brand-line text-brand-slate hover:border-brand-gold/40"
            }`}
          >
            {s}
          </button>
        ))}
        {hasFilters && (
          <button
            onClick={onClear}
            className="focus-brass font-mono text-xs uppercase tag-eyebrow px-3 py-1.5 text-brand-slate hover:text-brand-gold hover:underline ml-2"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
