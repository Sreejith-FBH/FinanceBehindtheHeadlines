"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import type { Article } from "@/data/articles";

const frameworkMark: Record<Article["framework"], string> = {
  Rise: "↑",
  Fall: "↓",
  "Always Numbers": "—",
};

export default function ArticleCard({ article, index }: { article: Article; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.06, ease: "easeOut" }}
      layout
    >
      <Link
        href={`/articles/${article.slug}`}
        className="focus-brass group block rounded-lg border border-brand-line bg-brand-navyLift overflow-hidden hover:border-brand-gold/50 transition-colors h-full"
      >
        <div className="aspect-[4/3] bg-brand-navy border-b border-brand-line flex items-center justify-center">
          <span className="font-mono text-[10px] text-brand-slate uppercase tag-eyebrow">
            Cover
          </span>
        </div>
        <div className="p-5">
          <div className="flex items-center gap-2 mb-2 font-mono text-[10px] uppercase tag-eyebrow">
            <span className="text-brand-gold">
              {frameworkMark[article.framework]} {article.framework}
            </span>
            <span className="text-brand-slate">·</span>
            <span className="text-brand-slate">{article.sectors.join(", ")}</span>
          </div>
          <h3 className="font-display text-lg text-brand-paper leading-snug group-hover:text-brand-gold transition-colors">
            {article.title}
          </h3>
          <p className="text-sm text-brand-slate mt-2 leading-relaxed">{article.dek}</p>
          {article.series && (
            <p className="mt-3 font-mono text-[10px] text-brand-goldDim uppercase tag-eyebrow">
              {article.series} · Part {article.seriesPart}
            </p>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
