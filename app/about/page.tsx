export default function AboutPage() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-16">
      <p className="font-mono text-xs tag-eyebrow uppercase text-brand-gold mb-3">
        About
      </p>
      <h1 className="font-display text-4xl text-brand-paper mb-8">CA Sreejith</h1>
      <div className="prose-invert space-y-5 text-brand-paper/90 font-body leading-relaxed">
        <p>
          {/* Placeholder — replace with your real bio copy */}
          I&rsquo;m a CA Finalist with three years of articleship across statutory
          audit, GST, direct tax, and ROC compliance — spanning India and the
          GCC. Finance Behind the Headlines is where that training meets a
          simple belief: every business story, however loud the headline, is
          decided by numbers most people never read.
        </p>
        <p>
          I write to build a library, not a following — depth over fame,
          sector by sector, one ledger entry at a time.
        </p>
      </div>
    </section>
  );
}
