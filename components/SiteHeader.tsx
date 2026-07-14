import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-brand-navy/85 border-b border-brand-line">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="focus-brass group">
          <span className="font-display text-xl md:text-2xl text-brand-paper tracking-tight">
            Finance <span className="text-brand-gold italic">Behind</span> the Headlines
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 font-mono text-xs tag-eyebrow uppercase text-brand-slate">
          <Link href="/library" className="hover:text-brand-gold transition-colors focus-brass">
            Library
          </Link>
          <Link href="/series" className="hover:text-brand-gold transition-colors focus-brass">
            Series
          </Link>
          <Link href="/about" className="hover:text-brand-gold transition-colors focus-brass">
            About
          </Link>
        </nav>
      </div>
    </header>
  );
}
