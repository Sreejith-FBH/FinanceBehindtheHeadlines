import { articles } from "@/data/articles";
import { notFound } from "next/navigation";
import Link from "next/link";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = articles.find((a) => a.slug === params.slug);
  if (!article) return notFound();

  const frameworkMark =
    article.framework === "Rise" ? "↑" : article.framework === "Fall" ? "↓" : "—";

  return (
    <article className="max-w-2xl mx-auto px-6 py-16">
      <div className="flex items-center gap-2 mb-4 font-mono text-[10px] uppercase tag-eyebrow">
        <span className="text-brand-gold">
          {frameworkMark} {article.framework}
        </span>
        <span className="text-brand-slate">·</span>
        <span className="text-brand-slate">{article.sectors.join(", ")}</span>
      </div>

      <h1 className="font-display text-3xl md:text-4xl text-brand-paper mb-3 leading-tight">
        {article.title}
      </h1>
      <p className="text-brand-slate mb-8 font-body">{article.dek}</p>

      <div className="aspect-[16/9] bg-brand-navyLift border border-brand-line rounded-lg mb-10 flex items-center justify-center">
        <span className="font-mono text-[10px] text-brand-slate uppercase tag-eyebrow">
          Cover image
        </span>
      </div>

      <div className="prose-invert space-y-5 text-brand-paper/90 font-body leading-relaxed">
        {article.body.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      <div className="mt-12 pt-6 border-t border-brand-line flex items-center justify-between flex-wrap gap-4">
        <Link
          href="/library"
          className="focus-brass font-mono text-xs uppercase tag-eyebrow text-brand-slate hover:text-brand-gold transition-colors"
        >
          ← Back to Library
        </Link>
        {article.linkedinUrl && (
          <a
            href={article.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-brass font-mono text-xs uppercase tag-eyebrow text-brand-gold hover:underline"
          >
            Read on LinkedIn →
          </a>
        )}
      </div>
    </article>
  );
}
