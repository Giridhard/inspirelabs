/**
 * PortfolioGrid — strict replication of Figma 252:486.
 *
 * Section frame: 1440 × 2102, padding 96px horizontal (handled by container).
 *
 * Header row 252:487 (1248 × 117, gap-64 items-END !!! — body aligns to BOTTOM of heading):
 *   Left col 252:488: flex-1, flex-col gap-[6px] items-start
 *     - Eyebrow row 252:489: gap-[6px] (pip 8x8 + JetBrains 14/1.5 #656a77 "PORTFOLIO")
 *     - Heading 252:492: Nunito ExtraBold 36/1.25 #191f2e
 *   Right col 252:493: flex-1, Nunito Regular 16/1.5 #656a77
 *
 * Featured GrabOn card 252:494 (1248 × 315):
 *   bg-white, BORDER-TOP-2 #da7539, rounded-16, padding-36, drop-shadow 0 0 32 rgba(0,0,0,0.06)
 *   flex flex-col gap-24 items-start
 *   - Row 1: justify-between items-center
 *     Left: "01" mono + gap-12 + eyebrow row (pip + status)
 *     Right: "www.grabon.in" Nunito Medium 16 #10110d + arrow vector
 *   - Row 2: flex-col gap-16 — GrabOn SVG logo 106x36 + body text 14 #656a77
 *   Hairline
 *   - Stats row 252:518: 4 cols gap-48
 *
 * Other cards (252:548 onward) — same structure but smaller, in 2-col grid.
 * Trailing "Next?" card — dashed border style.
 */

import Image from "next/image";
import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";

const FEATURED = {
  index: "01",
  status: "FLAGSHIP · LIVE SINCE 2013",
  url: "www.grabon.in",
  body: "India's most-trusted destination for verified deals. More than six million shoppers come to GrabOn every month to find offers from 3,800+ brands across travel, fashion, food, electronics, recharges, and OTT. Twelve years of authority compounded into one commerce-intent network, and the product people come back to.",
  stats: [
    { label: "SHOPPERS / MO", value: "6", accent: "M+" },
    { label: "BRANDS", value: "3,800", accent: "+" },
    { label: "SAVINGS UNLOCKED", value: "₹2,700", accent: "Cr+" },
    { label: "LIVE SINCE", value: "2013" },
  ],
};

const SECONDARY_CARDS = [
  {
    id: "grabcash",
    index: "02",
    status: "SHIPPING NOW",
    brand: "GrabCash",
    url: "www.grabcash.in",
    body: "Affiliate income, without the influencer industry. Students, homemakers, and everyday creators share verified deals with their network, and earn a real cut when their network shops. No upfront cost. No inventory. No follower threshold.",
    meta: [
      { label: "CATEGORY", value: "Performance affiliate" },
      { label: "ATTRIBUTION", value: "Server-side" },
    ],
  },
  {
    id: "grabshare",
    index: "03",
    status: "CREATOR LAYER",
    brand: "GrabShare",
    url: "www.grabshare.com",
    body: "A creator-led storefront where verified voices curate the products they actually use, brands attribute revenue cleanly, and audiences buy with the trust that turned the creator into one. Social commerce, built for the way Indians actually buy.",
    meta: [
      { label: "CATEGORY", value: "Creator commerce" },
      { label: "MODEL", value: "Revenue-share" },
    ],
  },
  {
    id: "rankdrive",
    index: "04",
    status: "INTELLIGENCE",
    brand: "RankDrive",
    url: "www.rankdrive.com",
    body: "Keywords mapped to rupees. The search-revenue operating layer for growth teams, daily ML-prioritised actions, GEO citations, AI-overview presence. Built by the team that runs SEO across 6M+ monthly visitors, then productised for everyone else.",
    meta: [
      { label: "CATEGORY", value: "Revenue, not rankings" },
      { label: "BUILT FOR", value: "Search at scale" },
    ],
  },
  {
    id: "alternatives",
    index: "05",
    status: "ALTERNATIVES.CO",
    brand: "Alternatives.co",
    url: "www.alternatives.co",
    body: "Where software leaders find software. 1,100+ verified product profiles, 574,000 monthly buyers, free to list, free to evaluate. Vendors pay only when qualified intent reaches them. The discovery layer for every modern B2B software decision.",
    meta: [
      { label: "SOFTWARE PROFILES", value: "1,100+" },
      { label: "BUYERS / MO", value: "574 K" },
    ],
  },
  {
    id: "writegenius",
    index: "06",
    status: "AI AUTOMATION",
    brand: "WriteGenius",
    url: "www.writegenius.ai",
    body: "Search intent, turned into publish-ready content. WriteGenius helps brands plan, create, and optimize SEO-led content at speed, using AI-assisted workflows built for volume, consistency, and discovery growth.",
    meta: [
      { label: "CATEGORY", value: "AI automation" },
      { label: "BUILT FOR", value: "Content creation at scale" },
    ],
  },
  {
    id: "grabcredit",
    index: "07",
    status: "FUTURE BET",
    brand: "GrabCredit",
    url: "www.grabcredit.ai",
    body: "",
    meta: [
      { label: "SHIPPING", value: "2027" },
      { label: "STATUS", value: "Founder-led build" },
    ],
  },
];

/** 24px right-arrow vector — matches Figma Vector 4 (24×0 with stroke caps). */
function ArrowRight24() {
  return (
    <svg width="24" height="9" viewBox="0 0 24 9" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M0 4.5H22M22 4.5L18 0.5M22 4.5L18 8.5" stroke="#10110d" strokeWidth="1" strokeLinecap="square" />
    </svg>
  );
}

/**
 * Real brand logos exported directly from Figma file KO0JBqJeRs26jLspSln2Ft.
 * GrabCash/GrabShare are vector SVGs. RankDrive/Alternatives/WriteGenius are rasterised PNGs in Figma.
 * GrabCredit has no logo in Figma — uses the brand wordmark in Nunito ExtraBold.
 */
const LOGOS: Record<string, { src: string; width: number; height: number } | null> = {
  GrabCash: { src: "/figma/grabcash-logo.svg", width: 142, height: 32 },
  GrabShare: { src: "/figma/grabshare-logo.svg", width: 216, height: 32 },
  RankDrive: { src: "/figma/rankdrive-logo.png", width: 173, height: 36 },
  "Alternatives.co": { src: "/figma/alternatives-logo.png", width: 232, height: 34 },
  WriteGenius: { src: "/figma/writegenius-logo.png", width: 210, height: 36 },
  GrabCredit: null, // text only in Figma
};

function BrandLogo({ brand }: { brand: string }) {
  const logo = LOGOS[brand];
  // SSR-check the asset; if missing, fall back to text wordmark
  const fileExists =
    logo &&
    existsSync(path.join(process.cwd(), "public", logo.src.replace(/^\//, "")));

  if (logo && fileExists) {
    return (
      <Image
        src={logo.src}
        alt={brand}
        width={logo.width}
        height={logo.height}
        className="block"
        style={{ height: logo.height, width: "auto" }}
        priority={false}
      />
    );
  }
  // GrabCredit or missing-asset fallback — Nunito ExtraBold wordmark
  return (
    <span
      className="font-sans font-extrabold leading-none tracking-tight text-[#10110d]"
      style={{ fontSize: 28 }}
    >
      {brand}
    </span>
  );
}

export function PortfolioGrid() {
  return (
    <section
      aria-labelledby="portfolio-grid-heading"
      className="bg-canvas"
    >
      <div className="container-frame" style={{ paddingTop: 64, paddingBottom: 64 }}>
        {/* ─────  HEADER ROW 252:487 — items-end !!  ───── */}
        <div className="flex flex-col gap-[40px] lg:flex-row lg:items-end lg:gap-[64px]">
          {/* Left col 252:488 */}
          <div className="flex flex-1 flex-col items-start gap-[6px]">
            {/* Eyebrow 252:489 — gap-6 */}
            <div className="flex items-center gap-[6px]">
              <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
              <span
                className="font-mono uppercase text-[#656a77]"
                style={{ fontSize: 14, lineHeight: 1.5 }}
              >
                PORTFOLIO
              </span>
            </div>
            {/* Heading 252:492 — Nunito ExtraBold 36/1.25 #191f2e */}
            <h2
              id="portfolio-grid-heading"
              className="font-sans font-extrabold text-[#191f2e]"
              style={{ fontSize: 36, lineHeight: 1.25, letterSpacing: "-0.01em" }}
            >
              Seven platforms, one operating company.
            </h2>
          </div>
          {/* Right col 252:493 — Nunito Regular 16/1.5 #656a77 */}
          <p
            className="flex-1 font-sans text-[#656a77]"
            style={{ fontSize: 16, lineHeight: 1.5 }}
          >
            Each platform plays a clear role in the Inspirelabs ecosystem. Together, they connect demand, rewards, sharing, search intelligence, B2B software discovery, AI automation, and embedded finance into one operating system for brand and business growth.
          </p>
        </div>

        {/* ───── FEATURED GRABON CARD 252:494 ───── */}
        <article
          id="grabon"
          className="mt-[24px] flex flex-col items-start gap-[24px] rounded-[16px] bg-white p-[36px]"
          style={{
            borderTop: "2px solid #da7539",
            boxShadow: "0px 0px 32px rgba(0, 0, 0, 0.06)",
          }}
        >
          {/* Row 1 + 2 wrapper */}
          <div className="flex w-full flex-col items-start gap-[24px]">
            {/* Row 1 252:496: justify-between items-center */}
            <header className="flex w-full items-center justify-between">
              {/* Left: 01 + eyebrow status */}
              <div className="flex items-center gap-[12px]">
                <span
                  className="font-mono uppercase text-[#656a77]"
                  style={{ fontSize: 14, lineHeight: 1.5 }}
                >
                  {FEATURED.index}
                </span>
                <div className="flex items-center gap-[6px]">
                  <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
                  <span
                    className="font-mono uppercase text-[#656a77]"
                    style={{ fontSize: 14, lineHeight: 1.5 }}
                  >
                    {FEATURED.status}
                  </span>
                </div>
              </div>
              {/* Right: url + arrow */}
              <Link
                href={`https://${FEATURED.url}`}
                className="flex items-center gap-[12px] text-[#10110d] transition-colors duration-200 hover:text-[#da7539]"
              >
                <span
                  className="font-sans font-medium"
                  style={{ fontSize: 16, lineHeight: 1.5 }}
                >
                  {FEATURED.url}
                </span>
                <ArrowRight24 />
              </Link>
            </header>

            {/* Row 2 252:505: flex-col gap-16 */}
            <div className="flex w-full flex-col items-start gap-[16px]">
              <Image
                src="/figma/grabon-logo.svg"
                alt="GrabOn"
                width={106}
                height={36}
                className="block h-[36px] w-[106px]"
                priority={false}
              />
              <p
                className="w-full font-sans text-[#656a77]"
                style={{ fontSize: 14, lineHeight: 1.5 }}
              >
                {FEATURED.body}
              </p>
            </div>
          </div>

          {/* Hairline 252:517 */}
          <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />

          {/* Stats row 252:518 — gap-48, 4 equal flex cols */}
          <div className="flex w-full flex-col gap-[24px] sm:flex-row sm:items-center sm:gap-[48px]">
            {FEATURED.stats.map((s) => (
              <div
                key={s.label}
                className="flex flex-1 flex-col items-start justify-center gap-[12px]"
              >
                <span
                  className="font-mono uppercase text-[#656a77]"
                  style={{ fontSize: 14, lineHeight: 1.5 }}
                >
                  {s.label}
                </span>
                <div
                  className="flex items-center gap-[6px] font-sans font-extrabold text-[#191f2e]"
                  style={{ fontSize: 20, lineHeight: 1 }}
                >
                  <span>{s.value}</span>
                  {s.accent && <span className="text-[#da7539]">{s.accent}</span>}
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* ───── 2x3 GRID OF SECONDARY CARDS ───── */}
        <div className="mt-[16px] grid grid-cols-1 gap-[16px] lg:grid-cols-2">
          {SECONDARY_CARDS.map((c) => (
            <article
              key={c.id}
              id={c.id}
              className="flex flex-col items-start gap-[16px] rounded-[16px] bg-white p-[36px]"
              style={{ boxShadow: "0px 0px 32px rgba(0, 0, 0, 0.06)" }}
            >
              {/* Header row */}
              <header className="flex w-full items-center justify-between">
                <div className="flex items-center gap-[12px]">
                  <span
                    className="font-mono uppercase text-[#656a77]"
                    style={{ fontSize: 14, lineHeight: 1.5 }}
                  >
                    {c.index}
                  </span>
                </div>
                <div className="flex items-center gap-[6px]">
                  <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
                  <span
                    className="font-mono uppercase text-[#656a77]"
                    style={{ fontSize: 14, lineHeight: 1.5 }}
                  >
                    {c.status}
                  </span>
                </div>
              </header>

              {/* Brand logo — real Figma asset */}
              <BrandLogo brand={c.brand} />

              {c.body && (
                <p
                  className="w-full font-sans text-[#656a77]"
                  style={{ fontSize: 14, lineHeight: 1.5 }}
                >
                  {c.body}
                </p>
              )}

              {/* Meta row */}
              <div className="mt-auto grid w-full grid-cols-2 gap-x-[16px] gap-y-[12px]">
                {c.meta.map((m) => (
                  <div key={m.label} className="flex flex-col gap-[8px]">
                    <span
                      className="font-mono uppercase text-[#656a77]"
                      style={{ fontSize: 14, lineHeight: 1.5 }}
                    >
                      {m.label}
                    </span>
                    <span
                      className="font-sans font-extrabold text-[#191f2e]"
                      style={{ fontSize: 16, lineHeight: 1.25 }}
                    >
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* URL link */}
              <Link
                href={`https://${c.url}`}
                className="flex items-center gap-[12px] text-[#10110d] transition-colors duration-200 hover:text-[#da7539]"
              >
                <span
                  className="font-sans font-medium"
                  style={{ fontSize: 16, lineHeight: 1.5 }}
                >
                  {c.url}
                </span>
                <ArrowRight24 />
              </Link>
            </article>
          ))}
        </div>

        {/* ───── NEXT? TRAILING CARD ───── */}
        <article
          className="mt-[16px] flex flex-col items-start gap-[16px] rounded-[16px] border border-dashed border-[#656a77]/40 p-[36px]"
        >
          <header className="flex w-full items-center justify-between">
            <div className="flex items-center gap-[12px]">
              <span
                className="font-mono uppercase text-[#656a77]"
                style={{ fontSize: 14, lineHeight: 1.5 }}
              >
                ? / NEXT · 2026
              </span>
            </div>
            <span
              className="font-sans font-medium text-[#656a77]"
              style={{ fontSize: 16, lineHeight: 1.5 }}
            >
              Quiet on purpose
            </span>
          </header>
          <p
            className="w-full font-sans text-[#656a77]"
            style={{ fontSize: 14, lineHeight: 1.5 }}
          >
            The portfolio keeps expanding. Inspirelabs continues to build new platforms that help brands grow, reach customers, deepen engagement, and unlock new revenue layers. Every new build strengthens the same ecosystem of demand, rewards, intelligence, automation, and merchant growth.
          </p>
          <div className="mt-[8px] grid w-full grid-cols-2 gap-x-[16px] gap-y-[12px] sm:grid-cols-4">
            <div className="flex flex-col gap-[8px]">
              <span className="font-mono uppercase text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>SHIPPING</span>
              <span className="font-sans font-extrabold text-[#191f2e]" style={{ fontSize: 16, lineHeight: 1.25 }}>2026</span>
            </div>
            <div className="flex flex-col gap-[8px]">
              <span className="font-mono uppercase text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>STATUS</span>
              <span className="font-sans font-extrabold text-[#191f2e]" style={{ fontSize: 16, lineHeight: 1.25 }}>Founder-led build</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
