/**
 * /culture — "Useful beats loud." — Figma 252:1920.
 *
 * Section: bg-white, px-[96px] py-[64px], gap-16 flex-col items-start
 * Header (w-1248, gap-6 items-start justify-end):
 *   Eyebrow "Loream Lipsum Dollar" gap-6 (placeholder text — keep "OPERATING BELIEFS" to match real intent)
 *   H2 36/1.25 "Useful beats loud."
 *   Body 16/1.5 #191f2e
 * Hairline
 * Cards block (flex-col items-start):
 *   Row 1 (h-179 w-1248): 3 flex-1 cards p-36 rounded-16 with vertical hairlines
 *     - Build in-house (icon: Monitor)
 *     - Own the outcome (icon: BarChart3)
 *     - Ship, learn, improve (icon: BookOpen)
 *   Hairline
 *   Row 2 (h-179 w-1248): 3 flex-1 cards p-36 rounded-16 with vertical hairlines
 *     - Use AI as leverage (icon: Sparkles)
 *     - Compound over noise (icon: Bookmark)
 *     - Stay close to the customer (icon: HeadphonesIcon)
 * Each card: gap-8 col items-start, icon-row gap-10 items-center 24x24 + title 24 ExtraBold, body 14 #656a77
 */

import { Monitor, BarChart3, BookOpen, Sparkles, Bookmark, Headphones } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Item {
  icon: LucideIcon;
  title: string;
  body: string;
}

const ROW_1: Item[] = [
  {
    icon: Monitor,
    title: "Build in-house",
    body: "We build the core systems ourselves because the product is the moat. We do not rely on a stack of outsourced tools to define how the company works.",
  },
  {
    icon: BarChart3,
    title: "Own the outcome",
    body: "Good work is not activity. Good work changes a metric, improves a product, strengthens a partner, reduces friction, or creates a better user experience.",
  },
  {
    icon: BookOpen,
    title: "Ship, learn, improve",
    body: "The operating rhythm is simple: read the signal, build the system, scale what works, govern the standard.",
  },
];

const ROW_2: Item[] = [
  {
    icon: Sparkles,
    title: "Use AI as leverage",
    body: "AI is not a slogan. It is a way to automate repeatable work, improve decision speed, and give operators more time for judgment.",
  },
  {
    icon: Bookmark,
    title: "Compound over noise",
    body: "We prefer work that earns interest: search authority, user trust, merchant relationships, creator networks, operating playbooks, and platform infrastructure.",
  },
  {
    icon: Headphones,
    title: "Stay close to the customer",
    body: "Brands, merchants, users, partners, and creators all shape the system. The best ideas come from staying close to the work.",
  },
];

function Card({ item }: { item: Item }) {
  const Icon = item.icon;
  return (
    <div className="flex flex-1 flex-col items-start gap-[8px] self-stretch rounded-[16px] p-[36px]">
      <div className="flex w-full items-center justify-center gap-[10px]">
        <Icon className="h-[24px] w-[24px] shrink-0 text-[#191f2e]" strokeWidth={1.5} />
        <h3 className="flex-1 font-sans font-extrabold text-[#191f2e]" style={{ fontSize: 24, lineHeight: 1.5 }}>
          {item.title}
        </h3>
      </div>
      <p className="w-full font-sans text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>
        {item.body}
      </p>
    </div>
  );
}

function VLine() {
  return <span aria-hidden="true" className="hidden self-stretch w-px bg-[#e5e2dc] lg:block" />;
}

export function CultureUsefulBeatsLoud() {
  return (
    <section
      aria-labelledby="culture-useful-heading"
      className="w-full bg-white"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[16px] px-5 py-[64px] sm:px-8 lg:px-[96px]">
        {/* Header */}
        <div className="flex w-full flex-col items-start justify-end gap-[6px]">
          <div className="flex w-full flex-col items-start gap-[6px]">
            <div className="flex items-center gap-[6px]">
              <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
              <span className="font-mono uppercase text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>
                OPERATING BELIEFS
              </span>
            </div>
            <h2
              id="culture-useful-heading"
              className="w-full font-sans font-extrabold text-[#191f2e]"
              style={{ fontSize: 36, lineHeight: 1.25, letterSpacing: "-0.01em" }}
            >
              Useful beats loud.
            </h2>
          </div>
          <p className="w-full font-sans text-[#191f2e]" style={{ fontSize: 16, lineHeight: 1.5 }}>
            The company was built on a simple operating belief: if the work is useful, it compounds. That belief shows up in how we build platforms, how we run partnerships, how we use AI, how we review performance, and how we hire.
          </p>
        </div>

        <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />

        {/* Cards block */}
        <div className="flex w-full flex-col items-start">
          <div className="flex w-full flex-col items-stretch lg:flex-row lg:items-stretch" style={{ minHeight: 179 }}>
            {ROW_1.map((it, i) => (
              <div key={it.title} className="contents lg:flex lg:flex-1 lg:items-stretch">
                <Card item={it} />
                {i < ROW_1.length - 1 && <VLine />}
              </div>
            ))}
          </div>
          <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />
          <div className="flex w-full flex-col items-stretch lg:flex-row lg:items-stretch" style={{ minHeight: 179 }}>
            {ROW_2.map((it, i) => (
              <div key={it.title} className="contents lg:flex lg:flex-1 lg:items-stretch">
                <Card item={it} />
                {i < ROW_2.length - 1 && <VLine />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
