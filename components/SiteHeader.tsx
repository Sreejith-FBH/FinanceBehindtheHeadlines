"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const NAV_ITEMS = [
  { id: "home", label: "Home", href: "/" },
  { id: "recent", label: "Recent", href: "/#recent" },
  { id: "library", label: "Library", href: "/library" },
  { id: "series", label: "Series", href: "/series" },
  { id: "about", label: "About", href: "/about" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeId, setActiveId] = useState("home");

  // On the homepage, watch each full-screen section and highlight whichever
  // one currently owns the middle of the viewport.
  useEffect(() => {
    if (!isHome) return;

    const ids = ["home", "recent", "library", "series", "about"];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [isHome]);

  const isItemActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (isHome) return activeId === item.id;
    if (item.id === "home" || item.id === "recent") return false;
    return pathname.startsWith(item.href);
  };

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-brand-navy/85 border-b border-brand-line">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="focus-brass group flex flex-col leading-none gap-1.5">
          <span className="font-display text-xl md:text-2xl text-brand-paper tracking-tight">
            Finance <span className="text-brand-gold italic">Behind</span> the Headlines
          </span>
          <span className="font-mono text-[10px] tag-eyebrow uppercase text-brand-slate">
            By Sreejith
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-8 font-mono text-xs tag-eyebrow uppercase">
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item);
            return (
              <Link
                key={item.id}
                href={item.href}
                aria-current={active ? "true" : undefined}
                className={`focus-brass relative pb-1 transition-colors ${
                  active
                    ? "text-brand-gold"
                    : "text-brand-slate hover:text-brand-gold"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-[17px] left-0 right-0 h-[2px] bg-brand-gold transition-opacity ${
                    active ? "opacity-100" : "opacity-0"
                  }`}
                  aria-hidden
                />
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
