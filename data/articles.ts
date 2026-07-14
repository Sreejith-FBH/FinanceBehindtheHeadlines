export type Framework = "Rise" | "Fall" | "Always Numbers";

export type Article = {
  slug: string;
  title: string;
  dek: string; // one-line subtitle
  framework: Framework;
  sectors: string[];
  series?: string; // e.g. "FMCG Six-Part"
  seriesPart?: number;
  date: string; // ISO
  linkedinUrl?: string;
  cover: string; // path under /public/covers
  // chart position: how far along the ledger line (0-100), and a relative
  // magnitude (-100 to 100) for how sharply it rises or falls
  chartPosition: number;
  chartMagnitude: number;
  body: string[]; // paragraphs — PLACEHOLDER copy until real drafts are added
};

// NOTE: These are placeholder entries using real titles/framework/sector
// context from prior conversations, but the body text below is generic
// placeholder copy — NOT the actual published analysis. Swap in real
// article text before this goes live anywhere public.
export const articles: Article[] = [
  {
    slug: "ksrtc-financial-crisis",
    title: "KSRTC: The Ledger Behind Kerala's Lifeline",
    dek: "How a state transport utility keeps running on numbers that shouldn't work.",
    framework: "Rise",
    sectors: ["PSU", "Transport", "Kerala"],
    date: "2025-11-03",
    cover: "/covers/placeholder-ksrtc.svg",
    chartPosition: 12,
    chartMagnitude: 55,
    body: [
      "This is placeholder body copy standing in for the real KSRTC article. Replace this paragraph with the actual published analysis before the site goes live.",
      "A second placeholder paragraph — enough text to preview card and reading-page layout and typography at realistic length.",
    ],
  },
  {
    slug: "rajesh-exports-gold-empire",
    title: "Rajesh Exports: Weighing a Gold Empire",
    dek: "Revenue in the hundred-billions, margins thinner than a gold leaf.",
    framework: "Always Numbers",
    sectors: ["Trading", "Gold", "Manufacturing"],
    date: "2025-11-17",
    cover: "/covers/placeholder-rajesh.svg",
    chartPosition: 30,
    chartMagnitude: 10,
    body: [
      "Placeholder body copy for the Rajesh Exports piece. Swap in the real newsletter text before publishing.",
      "Second placeholder paragraph for layout preview purposes only.",
    ],
  },
  {
    slug: "indigo-turnaround",
    title: "IndiGo's Turnaround: Flying on Thin Margins",
    dek: "How India's largest airline learned to profit where others crashed.",
    framework: "Rise",
    sectors: ["Aviation"],
    date: "2025-12-01",
    cover: "/covers/placeholder-indigo.svg",
    chartPosition: 48,
    chartMagnitude: 70,
    body: [
      "Placeholder body copy for the IndiGo turnaround piece — replace before publishing.",
      "Second placeholder paragraph for layout preview purposes only.",
    ],
  },
  {
    slug: "yes-bank-reconstruction",
    title: "Yes Bank: Reconstructing Trust",
    dek: "Inside the scheme that rebuilt a bank from a bad-loan collapse.",
    framework: "Fall",
    sectors: ["Banking"],
    date: "2025-12-15",
    cover: "/covers/placeholder-yesbank.svg",
    chartPosition: 60,
    chartMagnitude: -65,
    body: [
      "Placeholder body copy for the Yes Bank reconstruction piece — replace before publishing.",
      "Second placeholder paragraph for layout preview purposes only.",
    ],
  },
  {
    slug: "dhfl-audit-failure",
    title: "DHFL: When the Auditors Missed the Signs",
    dek: "A ₹34,000 crore fraud, and the audit trail that failed to catch it.",
    framework: "Fall",
    sectors: ["Banking", "NBFC"],
    date: "2026-01-05",
    cover: "/covers/placeholder-dhfl.svg",
    chartPosition: 72,
    chartMagnitude: -80,
    body: [
      "Placeholder body copy for the DHFL audit-failure piece — replace before publishing.",
      "Second placeholder paragraph for layout preview purposes only.",
    ],
  },
  {
    slug: "hul-fmcg-1-working-capital",
    title: "HUL and the Float: Negative Working Capital, Explained",
    dek: "Part 1 of 6 — how FMCG giants get suppliers to fund growth.",
    framework: "Always Numbers",
    sectors: ["FMCG"],
    series: "FMCG Six-Part",
    seriesPart: 1,
    date: "2026-02-02",
    cover: "/covers/placeholder-hul1.svg",
    chartPosition: 84,
    chartMagnitude: 20,
    body: [
      "Placeholder body copy for HUL FMCG series Part 1 — replace before publishing.",
      "Second placeholder paragraph for layout preview purposes only.",
    ],
  },
];

export const allFrameworks: Framework[] = ["Rise", "Fall", "Always Numbers"];

export const allSectors: string[] = Array.from(
  new Set(articles.flatMap((a) => a.sectors))
).sort();
