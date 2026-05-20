/**
 * /about — "In an industry of middlemen, we are the operator." — Figma 252:3175.
 *
 * Section: bg-white, px-[96px] py-[64px], gap-16 flex-col items-start
 * Header (w-1248, gap-6 items-start justify-end): eyebrow + heading + body
 * Hairline
 * Cards (flex-col items-start w-full):
 *   Row 1 (h-159, items-start, w-full): 3 equal flex-1 cards with vertical hairlines between
 *   Hairline + Hairline (double)
 *   Row 2 (h-159, items-start, w-full): 2 fixed w-416 cards with vertical hairline between
 *
 * Each card: p-24, self-stretch, gap-12 flex-col items-start
 *   Icon row (gap-12 items-center): 24x24 icon + title 24 ExtraBold #191f2e
 *   Body 14/1.5 #656a77
 */

import { HandHeart, Award, Users, Sparkles, Network } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Item {
  icon: LucideIcon;
  title: string;
  body: string;
}

const ROW_1: Item[] = [
  { icon: HandHeart, title: "Built in-house", body: "Product, engineering, content, search, analytics, and AI are all internal teams building for the long term, not contracted for short cycles." },
  { icon: Award, title: "Full funnel", body: "From awareness to conversion, Inspirelabs operates platforms across the entire brand growth journey, not isolated touchpoints." },
  { icon: Users, title: "Owned demand", body: "Platforms generate their own traffic and user engagement. Brands access real demand, not rented impressions." },
];

const ROW_2: Item[] = [
  { icon: Sparkles, title: "AI native execution", body: "AI is embedded into content, search, campaigns, reporting, and decision systems as the execution backbone, not as a feature label." },
  { icon: Network, title: "Compounding", body: "Every surface, partnership, and data loop feeds back into the system, making the whole stronger over time." },
];

function Card({ item, fixed }: { item: Item; fixed?: boolean }) {
  const Icon = item.icon;
  return (
    <div className={`flex flex-col items-start gap-[12px] self-stretch p-[24px] ${fixed ? "lg:w-[416px] lg:shrink-0" : "flex-1"}`}>
      <div className="flex w-full items-center gap-[12px]">
        <Icon className="h-[24px] w-[24px] shrink-0 text-[#191f2e]" strokeWidth={1.5} />
        <h3 className="font-sans font-extrabold text-[#191f2e]" style={{ fontSize: 24, lineHeight: 1.5 }}>{item.title}</h3>
      </div>
      <p className="w-full font-sans text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>{item.body}</p>
    </div>
  );
}

function VLine() {
  return <span aria-hidden="true" className="hidden self-stretch w-px bg-[#e5e2dc] lg:block" />;
}

export function AboutOperatingSnapshot() {
  return (
    <section aria-labelledby="about-snapshot-heading" className="w-full bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[16px] px-5 py-[64px] sm:px-8 lg:px-[96px]">
        <div className="flex w-full flex-col items-start justify-end gap-[6px]">
          <div className="flex w-full flex-col items-start gap-[6px]">
            <div className="flex items-center gap-[6px]">
              <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
              <span className="font-mono uppercase text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>OPERATING SNAPSHOT</span>
            </div>
            <h2 id="about-snapshot-heading" className="w-full font-sans font-extrabold text-[#191f2e]" style={{ fontSize: 36, lineHeight: 1.25, letterSpacing: "-0.01em" }}>
              In an industry of middlemen, we are the operator.
            </h2>
          </div>
          <p className="w-full font-sans text-[#656a77]" style={{ fontSize: 16, lineHeight: 1.5 }}>
            Most companies in this space resell access, aggregate third party tools, or sit between brands and outcomes without owning anything. Inspirelabs is different. It builds the platforms, runs the surfaces, owns the demand, and measures the results. That is the operating standard.
          </p>
        </div>

        <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />

        <div className="flex w-full flex-col items-start">
          <div className="grid w-full grid-cols-1 items-stretch md:grid-cols-3 lg:flex lg:flex-row lg:items-start" style={{ minHeight: 159 }}>
            {ROW_1.map((it, i) => (
              <div key={it.title} className="contents lg:flex lg:flex-1 lg:items-stretch">
                <Card item={it} />
                {i < ROW_1.length - 1 && <VLine />}
              </div>
            ))}
          </div>
          <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />
          <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />
          <div className="grid w-full grid-cols-1 items-stretch md:grid-cols-2 lg:flex lg:flex-row lg:items-start" style={{ minHeight: 159 }}>
            {ROW_2.map((it, i) => (
              <div key={it.title} className="contents lg:flex lg:items-stretch">
                <Card item={it} fixed />
                {i < ROW_2.length - 1 && <VLine />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
