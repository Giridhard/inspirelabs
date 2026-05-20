/**
 * Hero — strict replication of Figma 252:366.
 *
 * Frame: 1440 × 549, padding 48px top + 96px left/right
 * Two columns 592 × 453, gap 64px (auto from grid)
 *
 * Left container 252:367:
 *   flex flex-col gap-[16px] items-start
 *   - Eyebrow row gap-[16px]: 8×8 #da7539 pip + JetBrains 14/1.5 #10110d uppercase
 *   - Heading flex-wrap gap-x-[16px] gap-y-0: Nunito ExtraBold 48/1.14
 *       words: AI(#da7539) driven(#10110d) 360°(#10110d) performance(#10110d) marketing(#10110d) system(#10110d) "for Brands"(#da7539)
 *   - Description: Nunito Regular 16/1.5 #191f2e, full width
 *   - Button row gap-[16px]: Primary bg #10110d rounded-4 px-16 py-6 h-40 / Underline border-b-0.5 black gap-12 h-40
 *
 * Right container 252:386 → inner 252:387 (460 × 453, inset 66px each side of 592 col):
 *   - Top row 460×53: eyebrow left, "SHIPPING" badge right
 *   - Stack of 4 cards 460×72 each, gap 8
 *     Card: bg white rounded-6 drop-shadow-[0_0_32px_rgba(0,0,0,0.06)] padding 24
 *     items-center justify-between: logo left | eyebrow + diag-arrow right
 *   - "Next?" trailing card with dashed border
 */

import Link from "next/link";
import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";
import { Button } from "@/components/ui/Button";

interface HeroCard {
  id: string;
  brand: string;
  tag: string;
  href: string;
}

const HERO_CARDS: HeroCard[] = [
  { id: "grabon", brand: "GrabOn", tag: "FLAGSHIP · 200M / MO", href: "https://www.grabon.in" },
  { id: "grabcash", brand: "GrabCash", tag: "AFFILIATE · ACTIVE", href: "https://www.grabcash.in" },
  { id: "grabshare", brand: "GrabShare", tag: "CREATOR COMMERCE", href: "https://www.grabshare.com" },
  { id: "rankdrive", brand: "RankDrive", tag: "SEARCH-REVENUE INTEL", href: "https://www.rankdrive.com" },
];

function DiagArrow() {
  // 8.485x8.485 vector rotated -45 in Figma — render directly as ↗
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M2.5 9.5L9.5 2.5M9.5 2.5H4M9.5 2.5V8"
        stroke="#10110d"
        strokeWidth="1"
        strokeLinecap="square"
      />
    </svg>
  );
}

/**
 * Hero portfolio cards use real Figma SVG/PNG logos at hero-card sizes.
 * Hero card height 72px → logo target height ~28-31px (matches Figma's smaller logo variants).
 */
const HERO_LOGOS: Record<string, { src: string; width: number; height: number }> = {
  GrabOn: { src: "/figma/grabon-logo.svg", width: 91, height: 31 },
  GrabCash: { src: "/figma/grabcash-logo.svg", width: 107, height: 24 },
  GrabShare: { src: "/figma/grabshare-logo.svg", width: 162, height: 24 },
  RankDrive: { src: "/figma/rankdrive-logo.png", width: 135, height: 28 },
};

function BrandLogo({ brand }: { brand: string }) {
  const logo = HERO_LOGOS[brand];
  if (!logo) return <span className="font-sans text-[22px] font-extrabold leading-none text-[#10110d]">{brand}</span>;

  // SSR check: if asset missing, render styled wordmark instead of broken image
  const fileExists = existsSync(path.join(process.cwd(), "public", logo.src.replace(/^\//, "")));
  if (!fileExists) {
    return (
      <span className="font-sans text-[22px] font-extrabold leading-none text-[#10110d]">
        {brand}
      </span>
    );
  }

  return (
    <Image
      src={logo.src}
      alt={brand}
      width={logo.width}
      height={logo.height}
      className="block"
      style={{ height: logo.height, width: "auto" }}
      priority
    />
  );
}

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      // pt-[144px] = nav 96 + hero top padding 48
      className="pt-[144px] pb-[48px]"
    >
      <div className="container-frame">
        {/* Two-column 592 × 592 with 64 gap. Below lg, single column. */}
        <div className="grid grid-cols-1 gap-[64px] lg:grid-cols-2">
          {/* ───── LEFT CONTAINER 252:367 ───── */}
          <div className="flex flex-col items-start gap-[16px]">
            {/* Eyebrow row 252:368 */}
            <div className="eyebrow-row">
              <span className="eyebrow-pip" aria-hidden="true" />
              <span className="eyebrow-text">AI FIRST MARTECH | PARENT COMPANY</span>
            </div>

            {/* Heading 252:371 — flex-wrap with gap-x-16, gap-y-0
                Nunito ExtraBold 48 / line-height 1.14 */}
            <h1
              id="hero-heading"
              className="flex flex-wrap items-start text-[48px] font-extrabold leading-[1.14] tracking-[-0.015em]"
              style={{ gap: "0 16px" }}
            >
              <span className="text-accent">AI</span>
              <span className="text-ink">driven</span>
              <span className="text-ink">360°</span>
              <span className="text-ink">performance</span>
              <span className="text-ink">marketing</span>
              <span className="text-ink">system</span>
              <span className="text-accent">for Brands</span>
            </h1>

            {/* Description 252:379 — Nunito Regular 16/1.5 #191f2e */}
            <p className="text-[16px] leading-[1.5] text-ink-soft">
              Inspirelabs Solutions Ltd. is the parent company behind the GrabOn ecosystem, a bootstrapped, profitable, AI native GTM and marketing platform built to help brands acquire, engage, convert, and retain customers at scale.
            </p>

            {/* Button row 252:380 — gap 16, items-start */}
            <div className="flex items-start gap-[16px]">
              <Button href="/contact" variant="primary" withArrow>
                Partner with Us
              </Button>
              <Button href="/about" variant="underline" withArrow>
                Learn More
              </Button>
            </div>
          </div>

          {/* ───── RIGHT CONTAINER 252:386 ───── */}
          {/* Figma inner frame 252:387 sits at x=66 with width 460 inside the 592 col.
              On desktop we mimic that with mx-auto + max-w-[460px]; on smaller widths it spans full. */}
          <aside aria-label="Portfolio status" className="lg:ml-[66px] lg:max-w-[460px] w-full">
            {/* Top row 252:388 — 460×53, padding 16 16 0 16 */}
            <div className="flex h-[53px] items-center justify-between px-[16px] pt-[16px]">
              <div className="eyebrow-row">
                <span className="eyebrow-pip" aria-hidden="true" />
                <span className="eyebrow-text">PORTFOLIO · LIVE</span>
              </div>
              <div className="eyebrow-row">
                <span className="eyebrow-pip" aria-hidden="true" />
                <span className="eyebrow-text">SHIPPING</span>
              </div>
            </div>

            {/* Card stack — 4 × 72 + 3 × 8 gap + next card */}
            <ul className="mt-0 flex flex-col gap-[8px]">
              {HERO_CARDS.map((c) => (
                <li key={c.id}>
                  <Link
                    href={c.href}
                    className="flex h-[72px] items-center justify-between rounded-[6px] bg-white px-[24px] transition-shadow duration-200 hover:shadow-[0_0_40px_rgba(0,0,0,0.08)]"
                    style={{
                      boxShadow: "0px 0px 32px rgba(0, 0, 0, 0.06)",
                    }}
                  >
                    <BrandLogo brand={c.brand} />
                    <span className="flex items-center gap-[16px]">
                      <span className="eyebrow-text eyebrow-text-mute">{c.tag}</span>
                      <DiagArrow />
                    </span>
                  </Link>
                </li>
              ))}
              {/* Next? dashed trailing slot */}
              <li>
                <div className="flex h-[72px] items-center justify-between rounded-[6px] border border-dashed border-ink-mute/40 px-[24px]">
                  <span className="font-sans text-[22px] font-extrabold leading-none text-ink-mute">Next?</span>
                  <span className="eyebrow-text eyebrow-text-mute">2026 · QUIET ON PURPOSE</span>
                </div>
              </li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
