import SeriesTiles from "@/components/SeriesTiles";

export default function SeriesPage() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-14">
      <p className="font-mono text-xs tag-eyebrow uppercase text-brand-gold mb-3">
        Series
      </p>
      <h1 className="font-display text-4xl text-brand-paper mb-2">
        Stories told in parts.
      </h1>
      <p className="text-brand-slate font-body mb-10">
        Tap a series to see every part filed under it.
      </p>

      <SeriesTiles />
    </section>
  );
}
