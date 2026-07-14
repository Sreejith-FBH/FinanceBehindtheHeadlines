// Ambient, on-brand backgrounds for each full-screen section. Each variant
// is a distinct, restrained motif so a section is recognizable by its
// atmosphere alone as you scroll through it — ledger dots for the day's
// entries, panning rule-lines for the library shelf, drifting gold light
// for series, and stillness for the about section.
export default function SectionBackground({
  variant,
}: {
  variant: "dots" | "lines" | "blobs" | "still";
}) {
  return (
    <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
      {variant === "dots" && <div className="absolute inset-0 bg-dot-drift opacity-30" />}

      {variant === "lines" && <div className="absolute inset-0 bg-line-pan opacity-25" />}

      {variant === "blobs" && (
        <>
          <div className="absolute -top-24 -left-24 h-[28rem] w-[28rem] rounded-full bg-brand-gold/10 blur-3xl animate-blob-drift-1" />
          <div className="absolute bottom-0 right-0 h-[24rem] w-[24rem] rounded-full bg-brand-goldBright/10 blur-3xl animate-blob-drift-2" />
        </>
      )}

      {variant === "still" && (
        <div className="absolute inset-0 bg-navy-vignette opacity-70" />
      )}
    </div>
  );
}
