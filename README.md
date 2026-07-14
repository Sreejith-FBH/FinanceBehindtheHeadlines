# Finance Behind the Headlines — Site

Your private "masterpiece shelf": a permanent, owned archive of your FBH
articles, built with Next.js + Tailwind + Framer Motion. Deploys free to
Vercel on a `.vercel.app` subdomain — ready to move to a real domain later
with zero structural changes.

## Concept recap

- **Ledger-line hero** on the homepage: your articles plotted as points on a
  chart-style line that draws itself in on load. Rise stories arc up, Fall
  stories dip down, Always Numbers stories sit near the baseline.
- **Two-layer tagging**: every article carries a `framework` (Rise / Fall /
  Always Numbers) and one or more `sectors` (FMCG, Banking, Aviation, etc.).
  The Library page filters on both, combined with AND logic.
- **Series grouping** for multi-part work like the HUL/FMCG six-parter.
- Every article footer has a quiet "Read on LinkedIn →" link — the site is
  the archive, LinkedIn stays the distribution/engagement engine.

## ⚠️ Before this goes anywhere public

**All 6 articles in `data/articles.ts` are placeholders.** Titles,
frameworks, and sectors reflect your real published work, but the `body`
paragraphs are generic filler text — not your actual analysis. Swap in the
real article text before sharing this link with anyone.

## Adding or editing an article

Open `data/articles.ts` and add a new object to the `articles` array:

```ts
{
  slug: "your-article-slug",       // used in the URL: /articles/your-article-slug
  title: "Article Title",
  dek: "One-line subtitle.",
  framework: "Rise",                // "Rise" | "Fall" | "Always Numbers"
  sectors: ["Banking", "GCC"],       // as many as genuinely apply
  series: "FMCG Six-Part",           // optional — omit if standalone
  seriesPart: 1,                     // optional — required if series is set
  date: "2026-03-01",
  linkedinUrl: "https://linkedin.com/...", // optional
  cover: "/covers/your-cover.svg",   // drop the image file in /public/covers
  chartPosition: 90,                 // 0-100, where it sits left-to-right on the hero line
  chartMagnitude: 60,                // -100 to 100, how high/low it sits (Rise positive, Fall negative)
  body: [
    "First paragraph.",
    "Second paragraph.",
  ],
},
```

No rebuild step needed beyond a normal `npm run build` / redeploy — new
sector tags you introduce here automatically show up as filter buttons on
the Library page.

## Local development

```bash
npm install
npm run dev
```

Visit http://localhost:3000

## Deploying to Vercel (free, no custom domain needed yet)

1. Push this folder to a GitHub repo (private is fine).
2. Go to vercel.com → New Project → import the repo.
3. Framework preset: Next.js (auto-detected). No config changes needed.
4. Deploy. You'll get a `your-project-name.vercel.app` URL.
5. When you're ready for a real domain later, add it under
   Project → Settings → Domains — nothing else about the site changes.

## Structure

```
app/
  page.tsx              Home (ledger-line hero + recent entries)
  library/page.tsx       Full filterable article grid
  series/page.tsx         Multi-part series grouped view
  about/page.tsx           Bio
  articles/[slug]/page.tsx  Individual article page
components/
  LedgerLineHero.tsx      The signature animated chart
  ArticleCard.tsx          Article preview card
  FilterBar.tsx             Framework + sector filter buttons
  SiteHeader.tsx / SiteFooter.tsx
data/
  articles.ts               All article content + tag data — edit this file
public/covers/               Drop cover images here (referenced by `cover` field)
```
