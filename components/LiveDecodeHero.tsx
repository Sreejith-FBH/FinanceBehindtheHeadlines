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
    <section className="relative max-w-5xl mx-auto px-6 pt-20 pb-16 overflow-hidden">
      <div className="absolute inset-0 bg-gold-glow pointer-events-none -z-10" />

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
              className="font-display text-3xl md:text-5xl leading-tight text-brand-paper/70 max-w-3xl"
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
              <h1 className="font-display text-3xl md:text-5xl leading-tight text-brand-paper/40">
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
              className="font-display text-3xl md:text-5xl leading-tight text-brand-paper max-w-3xl"
            >
              <span className="text-brand-gold text-glow">{pair.real}</span>
            </motion.h1>
          )}
        </AnimatePresence>
      </div>

      <p className="text-brand-slate max-w-xl mt-6 font-body">
        Finance Behind the Headlines — a running archive of the stories
        markets skim past, decoded down to the balance sheet.
      </p>
    </section>
  );
}
