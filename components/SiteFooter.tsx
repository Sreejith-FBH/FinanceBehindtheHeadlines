export default function SiteFooter() {
  return (
    <footer className="border-t border-brand-line mt-24">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-display italic text-brand-paper/80 text-sm">
          Beyond the news. Into the numbers.
        </p>
        <div className="font-mono text-xs text-brand-slate flex gap-6">
          <a
            href="https://www.linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-brand-gold transition-colors focus-brass"
          >
            LinkedIn
          </a>
          <span>© {new Date().getFullYear()} CA Sreejith</span>
        </div>
      </div>
    </footer>
  );
}
