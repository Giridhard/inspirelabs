/**
 * GrowthEngine — strict replication of Figma 252:800.
 *
 * Section 252:800: bg #faf5f1 (NOT canvas #FAF7F2 — pinker), px-[96px] py-[64px], flex-col gap-[24px] items-start
 *
 * Header row 252:801 (gap-64 items-end !!):
 *   Left col 252:802 (flex-1, gap-12 items-start justify-end):
 *     - Eyebrow gap-6 (pip + "GROWTH ENGINE" JetBrains 14 #656a77)
 *     - Heading 252:806 Nunito ExtraBold 36/1.14 mixed colors:
 *         "A four pillar " — #da7539
 *         "engine that compounds awareness into revenue." — #191f2e
 *   Right col 252:807 (flex-1, gap-12 items-start justify-end):
 *     - Body Nunito Regular 16/1.5 #656a77
 *     - Black pill button "Explore Growth Engine" h-40 px-16 py-6 rounded-4
 *
 * Hairline (full width)
 *
 * Hero image 252:813: aspect 1248/515, rounded-12, full width
 *
 * Pillar row 252:815 (gap-24 items-start w-full, 4 cells with vertical hairlines):
 *   Each cell 252:816 (flex-1, h-280, rounded-6):
 *     Inner: flex-col h-full items-start justify-between
 *     - Top block (gap-24): "PILLAR · 0N" mono + title block (gap-12)
 *       - Title Nunito ExtraBold 24px — first pillar (Awareness) is #da7539, others #191f2e
 *       - Body Nunito Regular 14 #656a77
 *     - Bottom block (gap-4): "Powered by" mono + brand row mono with #da7539 brands separated by "+" in #656a77
 */

import Image from "next/image";
import Link from "next/link";

interface Pillar {
  index: string;
  title: string;
  titleAccent: boolean;
  body: string;
  poweredBy: string[];
}

const PILLARS: Pillar[] = [
  {
    index: "01",
    title: "Awareness",
    titleAccent: true,
    body: "Getting a brand noticed through owned consumer surfaces, content distribution, search presence, and partner channels that place brands where audiences already spend attention.",
    poweredBy: ["GrabOn", "GrabShare"],
  },
  {
    index: "02",
    title: "Discovery",
    titleAccent: false,
    body: "Helping users find the right brand at the right moment through search intelligence, deal discovery, software comparison, and intent driven placement across platforms.",
    poweredBy: ["RankDrive", "WriteGenius"],
  },
  {
    index: "03",
    title: "Engagement",
    titleAccent: false,
    body: "Keeping users active through rewards, cashback, creator led commerce, personalised offers, and repeat interaction loops that build habits around brand touchpoints.",
    poweredBy: ["GrabShare", "GrabCash"],
  },
  {
    index: "04",
    title: "Acquisition",
    titleAccent: false,
    body: "Converting attention into transactions through high intent surfaces, affiliate commerce, coupon driven conversion, embedded finance, and performance measurable at the transaction level.",
    poweredBy: ["GrabOn", "GrabShare"],
  },
];

function ArrowRight24() {
  return (
    <svg width="24" height="9" viewBox="0 0 24 9" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M0 4.5H22M22 4.5L18 0.5M22 4.5L18 8.5" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="square" />
    </svg>
  );
}

function VLine() {
  return <span aria-hidden="true" className="hidden self-stretch w-px bg-[#e5e2dc] lg:block" />;
}

export function GrowthEngine() {
  return (
    <section
      aria-labelledby="growth-heading"
      className="w-full"
      style={{ backgroundColor: "#faf5f1" }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[24px] px-5 py-[64px] sm:px-8 lg:px-[96px]">
        {/* ───── HEADER 252:801 — gap-64 items-end ───── */}
        <div className="flex w-full flex-col gap-[40px] lg:flex-row lg:items-end lg:gap-[64px]">
          {/* Left col 252:802 */}
          <div className="flex flex-1 flex-col items-start justify-end gap-[12px]">
            <div className="flex items-center gap-[6px]">
              <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
              <span
                className="font-mono uppercase text-[#656a77]"
                style={{ fontSize: 14, lineHeight: 1.5 }}
              >
                GROWTH ENGINE
              </span>
            </div>
            <h2
              id="growth-heading"
              className="font-sans font-extrabold"
              style={{ fontSize: 36, lineHeight: 1.14, letterSpacing: "-0.01em" }}
            >
              <span className="text-[#da7539]">A four pillar </span>
              <span className="text-[#191f2e]">engine that compounds awareness into revenue.</span>
            </h2>
          </div>

          {/* Right col 252:807 */}
          <div className="flex flex-1 flex-col items-start justify-end gap-[12px]">
            <p
              className="font-sans text-[#656a77]"
              style={{ fontSize: 16, lineHeight: 1.5 }}
            >
              A brand grows by being seen, found, engaged, and converted. Inspirelabs operates across this full funnel through owned platforms, partner distribution, rewards, search intelligence, creator commerce, and AI led execution.
            </p>
            {/* Button — exact Figma spec */}
            <Link
              href="/growth-engine"
              className="inline-flex h-[40px] items-center justify-center gap-[12px] rounded-[4px] bg-[#10110d] px-[16px] py-[6px] transition-colors duration-200 hover:bg-black"
            >
              <span
                style={{ fontSize: 16, lineHeight: 1.25 }}
                className="font-sans text-white"
              >
                Explore Growth Engine
              </span>
              <ArrowRight24 />
            </Link>
          </div>
        </div>

        {/* ───── HAIRLINE 252:812 ───── */}
        <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />

        {/* ───── HERO IMAGE 252:813 — aspect 1248/515, rounded-12 ───── */}
        <div className="relative w-full overflow-hidden rounded-[12px]" style={{ aspectRatio: "1248/515" }}>
          <Image
            src="/figma/growth-engine.png"
            alt="The Inspirelabs growth funnel — owned platforms feeding partner distribution, rewards, and AI execution"
            fill
            sizes="(max-width: 1440px) 100vw, 1248px"
            className="object-cover"
            priority={false}
          />
        </div>

        {/* ───── PILLAR ROW 252:814 ───── */}
        <div className="flex w-full flex-col items-start">
          <div className="grid w-full grid-cols-1 items-stretch gap-[24px] sm:grid-cols-2 lg:flex lg:flex-row lg:items-start lg:gap-[24px]">
            {PILLARS.map((p, i) => (
              <div key={p.index} className="contents lg:flex lg:flex-1 lg:items-stretch">
                <div className="flex flex-1 flex-col items-start justify-between rounded-[6px]" style={{ height: 280 }}>
                  {/* Top block 252:818 — gap-24 */}
                  <div className="flex w-full flex-col items-start gap-[24px]">
                    <span
                      className="font-mono uppercase text-[#656a77]"
                      style={{ fontSize: 14, lineHeight: 1.5 }}
                    >
                      PILLAR · {p.index}
                    </span>
                    <div className="flex w-full flex-col items-start gap-[12px]">
                      <h3
                        className="w-full font-sans font-extrabold"
                        style={{ fontSize: 24, lineHeight: 1.25, color: p.titleAccent ? "#da7539" : "#191f2e" }}
                      >
                        {p.title}
                      </h3>
                      <p
                        className="w-full font-sans text-[#656a77]"
                        style={{ fontSize: 14, lineHeight: 1.5 }}
                      >
                        {p.body}
                      </p>
                    </div>
                  </div>

                  {/* Bottom block 252:823 — gap-4 */}
                  <div className="flex w-full flex-col items-start gap-[4px]">
                    <span
                      className="font-mono uppercase text-[#656a77]"
                      style={{ fontSize: 14, lineHeight: 1.5 }}
                    >
                      Powered by
                    </span>
                    <div className="flex items-start gap-[6px]">
                      {p.poweredBy.map((brand, idx) => (
                        <span key={brand} className="flex items-start gap-[6px]">
                          <span
                            className="font-mono uppercase text-[#da7539]"
                            style={{ fontSize: 14, lineHeight: 1.5 }}
                          >
                            {brand}
                          </span>
                          {idx < p.poweredBy.length - 1 && (
                            <span
                              className="font-mono uppercase text-[#656a77]"
                              style={{ fontSize: 14, lineHeight: 1.5 }}
                            >
                              +
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                {i < PILLARS.length - 1 && <VLine />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
