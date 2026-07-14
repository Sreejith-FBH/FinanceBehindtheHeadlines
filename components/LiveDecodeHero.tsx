"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

// NOTE: placeholder headline pairs — swap in real lines pulled from your
// actual published pieces before this goes live (e.g. IndiGo, Yes Bank).
const PAIRS = [
  {
    tags: ["REVENUE", "MARGIN"],
    mainstream: "Airline posts record annual profit.",
    real: "4% margin, built on fuel spreads no one else survived.",
  },
  {
    tags: ["NPA", "RECON"],
    mainstream: "Bank rescued in dramatic overnight deal.",
    real: "The reconstruction scheme that rewrote who bears the loss.",
  },
  {
    tags: ["FLOAT", "WC"],
    mainstream: "FMCG giant reports steady quarterly growth.",
    real: "Funded almost entirely by money it hasn't paid suppliers yet.",
  },
];

// Large, faint glyphs drifting in the background — the "animated image"
// for a finance page: ticker marks rather than a photograph.
const TICKER_GLYPHS = [
  { symbol: "₹", left: "8%", top: "20%", size: "6rem", duration: 10, delay: 0 },
  { symbol: "%", left: "84%", top: "24%", size: "4rem", duration: 12, delay: 1.2 },
  { symbol: "↑", left: "20%", top: "74%", size: "4.5rem", duration: 9, delay: 0.6 },
  { symbol: "↓", left: "72%", top: "70%", size: "5rem", duration: 11, delay: 2 },
  { symbol: "—", left: "46%", top: "14%", size: "3.5rem", duration: 8, delay: 1.6 },
];

const CYCLE_MS = 6000;
const SCAN_MS = 1400;

export default function LiveDecodeHero() {
  const reduceMotion = useReducedMotion();
  const [pairIndex, setPairIndex] = useState(0);
  const [phase, setPhase] = useState<"mainstream" | "scanning" | "revealed">(
    reduceMotion ? "revealed" : "mainstream"
  );

  useEffect(() => {
    if (reduceMotion) return;

    const toScan = setTimeout(() => setPhase("scanning"), 1600);
    const toReveal = setTimeout(() => setPhase("revealed"), 1600 + SCAN_MS);
    const toNext = setTimeout(() => {
      setPairIndex((i) => (i + 1) % PAIRS.length);
      setPhase("mainstream");
    }, CYCLE_MS);

    return () => {
      clearTimeout(toScan);
      clearTimeout(toReveal);
      clearTimeout(toNext);
    };
  }, [pairIndex, reduceMotion]);

  const pair = PAIRS[pairIndex];

  return (
    <section className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Animated background — the full screen is the landing moment */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-navy-vignette" />
        <div className="absolute inset-0 bg-gold-glow" />
        <div className="absolute inset-0 bg-dot-drift opacity-20" />
        {TICKER_GLYPHS.map((g, i) => (
          <motion.span
            key={i}
            className="absolute font-display italic text-brand-gold/10 select-none"
            style={{ left: g.left, top: g.top, fontSize: g.size }}
            animate={reduceMotion ? undefined : { y: [0, -22, 0] }}
            transition={{
              duration: g.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: g.delay,
            }}
          >
            {g.symbol}
          </motion.span>
        ))}
      </div>

      <div className="relative max-w-5xl mx-auto px-6 w-full">
        <p className="font-mono text-xs tag-eyebrow uppercase text-brand-gold mb-6">
          Beyond the news. Into the numbers.
        </p>

        <div className="relative min-h-[9rem] md:min-h-[7rem] flex items-center">
          <AnimatePresence mode="wait">
            {phase === "mainstream" && (
              <motion.h1
                key={`mainstream-${pairIndex}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, filter: "blur(4px)" }}
                transition={{ duration: 0.4 }}
                className="font-display text-3xl md:text-6xl leading-tight text-brand-paper/70 max-w-3xl"
              >
                {pair.mainstream}
              </motion.h1>
            )}

            {phase === "scanning" && (
              <motion.div
                key={`scanning-${pairIndex}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="relative max-w-3xl"
              >
                <h1 className="font-display text-3xl md:text-6xl leading-tight text-brand-paper/40">
                  {pair.mainstream}
                </h1>
                {/* scan line sweep */}
                <motion.div
                  className="absolute top-0 left-0 h-full w-24 bg-gradient-to-r from-transparent via-brand-goldBright/40 to-transparent"
                  initial={{ x: "-10%" }}
                  animate={{ x: "110%" }}
                  transition={{ duration: SCAN_MS / 1000, ease: "linear" }}
                />
                {/* analysis tags */}
                <div className="flex gap-3 mt-4">
                  {pair.tags.map((t, i) => (
                    <motion.span
                      key={t}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + i * 0.18, duration: 0.3 }}
                      className="font-mono text-[10px] tag-eyebrow uppercase px-2 py-1 border border-brand-gold/40 text-brand-gold rounded"
                    >
                      [{t}]
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            )}

            {phase === "revealed" && (
              <motion.h1
                key={`revealed-${pairIndex}`}
                initial={{ opacity: 0, filter: "blur(6px)" }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="font-display text-3xl md:text-6xl leading-tight text-brand-paper max-w-3xl"
              >
                <span className="text-brand-gold text-glow">{pair.real}</span>
              </motion.h1>
            )}
          </AnimatePresence>
        </div>

        <p className="text-brand-slate max-w-xl mt-6 font-body text-lg">
          Finance Behind the Headlines — a running archive of the stories
          markets skim past, decoded down to the balance sheet.
        </p>
      </div>

      {/* Scroll cue */}
      <a
        href="#recent"
        aria-label="Scroll to recent entries"
        className="focus-brass absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-brand-slate hover:text-brand-gold transition-colors animate-bob"
      >
        <span className="font-mono text-[10px] uppercase tag-eyebrow">Scroll</span>
        <span aria-hidden className="text-lg leading-none">
          ↓
        </span>
      </a>
    </section>
  );
}
