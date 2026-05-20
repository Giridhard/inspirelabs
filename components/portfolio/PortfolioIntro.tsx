/**
 * /portfolio intro — strict replication of Figma 252:1131.
 *
 * Section: bg white, px-[96px] py-[64px], gap-24 flex-col items-start
 *
 * Header row 252:1132 (gap-24 items-end pr-24 rounded-16):
 *   Left col flex-1 gap-6: eyebrow (gap-6 pip + "BUSINESS NUMBERS" mono 14 #656a77)
 *     + heading 252:1137 Nunito ExtraBold 36/1.25 #10110d "The portfolio is designed as a system."
 *   Right col flex-1: body Nunito Regular 14/1.5 #656a77
 *
 * Hairline
 *
 * Capability grid 252:1140:
 *   Row 1 252:1141 (h-132): 4 equal flex-1 cells with vertical hairlines between
 *   Each cell p-24, gap-6 flex-col:
 *     - Icon row gap-12 items-center: 24x24 icon + title Nunito ExtraBold 24/1.5 #191f2e
 *     - Body Nunito Regular 14/1.5 #656a77
 *   Hairline + Hairline (252:1176, 252:1177 — double line)
 *   Row 2 252:1178 (h-132): 3 cells of FIXED w-312 with vertical hairlines
 */

import { TrendingUp, Gift, Share2, BarChart3, Search, Cpu, Maximize2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Capability {
  icon: LucideIcon;
  title: string;
  body: string;
}

const ROW_1: Capability[] = [
  { icon: TrendingUp, title: "Demand", body: "Attract high-intent users through commerce discovery and coupon search." },
  { icon: Gift, title: "Rewards", body: "Convert transactions into repeat behavior with cashback and loyalty loops." },
  { icon: Share2, title: "Distribution", body: "Extend reach through creator-led commerce and affiliate partnerships." },
  { icon: BarChart3, title: "Intelligence", body: "Connect search visibility to measurable revenue outcomes." },
];

const ROW_2: Capability[] = [
  { icon: Search, title: "B2B Discovery", body: "Help businesses discover and compare the right software tools." },
  { icon: Cpu, title: "Automation", body: "Automate content and GTM workflows with AI-powered execution." },
  { icon: Maximize2, title: "Expansion", body: "Embed credit discovery into commerce intent for financial growth." },
];

function Cell({ cap }: { cap: Capability }) {
  const Icon = cap.icon;
  return (
    <div className="flex h-full w-full flex-col items-start p-[24px]">
      <div className="flex w-full flex-col items-start gap-[6px]">
        <div className="flex w-full items-center gap-[12px]">
          <Icon className="h-[24px] w-[24px] shrink-0 text-[#191f2e]" strokeWidth={1.5} />
          <span
            className="font-sans font-extrabold text-[#191f2e]"
            style={{ fontSize: 24, lineHeight: 1.5 }}
          >
            {cap.title}
          </span>
        </div>
        <p
          className="w-full font-sans text-[#656a77]"
          style={{ fontSize: 14, lineHeight: 1.5 }}
        >
          {cap.body}
        </p>
      </div>
    </div>
  );
}

function VLine() {
  return <span aria-hidden="true" className="hidden self-stretch w-px bg-[#e5e2dc] lg:block" />;
}

export function PortfolioIntro() {
  return (
    <section
      aria-labelledby="portfolio-intro-heading"
      className="w-full bg-white"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-center gap-[24px] px-5 py-[64px] sm:px-8 lg:px-[96px]">
        {/* Header row 252:1132 — gap-24 items-end pr-24 rounded-16 */}
        <div className="flex w-full flex-col gap-[24px] rounded-[16px] pr-0 lg:flex-row lg:items-end lg:gap-[24px] lg:pr-[24px]">
          <div className="flex flex-1 flex-col items-start gap-[6px]">
            <div className="flex items-center gap-[6px]">
              <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
              <span
                className="font-mono uppercase text-[#656a77]"
                style={{ fontSize: 14, lineHeight: 1.5 }}
              >
                BUSINESS NUMBERS
              </span>
            </div>
            <h2
              id="portfolio-intro-heading"
              className="w-full font-sans font-extrabold text-[#10110d]"
              style={{ fontSize: 36, lineHeight: 1.25, letterSpacing: "-0.01em" }}
            >
              The portfolio is designed as a system.
            </h2>
          </div>
          <p
            className="flex-1 font-sans text-[#656a77]"
            style={{ fontSize: 14, lineHeight: 1.5 }}
          >
            Inspirelabs is not structured around disconnected product bets. The portfolio is designed around a simple operating logic: attract demand, convert it through trusted journeys, improve engagement through rewards and sharing, capture software decision intent, and automate the work that keeps growth moving.
          </p>
        </div>

        {/* Hairline 252:1139 */}
        <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />

        {/* Capability grid 252:1140 */}
        <div className="flex w-full flex-col items-start">
          {/* Row 1 252:1141 — h-132, 4 cells */}
          <div className="grid w-full grid-cols-1 items-stretch sm:grid-cols-2 lg:flex lg:h-[132px] lg:flex-row lg:items-center">
            {ROW_1.map((c, i) => (
              <div key={c.title} className="contents lg:flex lg:flex-1 lg:items-stretch">
                <div className="flex-1">
                  <Cell cap={c} />
                </div>
                {i < ROW_1.length - 1 && <VLine />}
              </div>
            ))}
          </div>

          {/* Double hairline 252:1176 + 252:1177 */}
          <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />
          <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />

          {/* Row 2 252:1178 — h-132, 3 cells of FIXED 312px */}
          <div className="grid w-full grid-cols-1 items-stretch sm:grid-cols-2 lg:flex lg:h-[132px] lg:flex-row lg:items-center">
            {ROW_2.map((c, i) => (
              <div key={c.title} className="contents lg:flex lg:items-stretch">
                <div className="lg:w-[312px]">
                  <Cell cap={c} />
                </div>
                {i < ROW_2.length - 1 && <VLine />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
