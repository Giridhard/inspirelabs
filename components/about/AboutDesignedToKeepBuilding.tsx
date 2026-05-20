/**
 * /about — "Designed to keep building." — Figma 252:3139.
 *
 * Section: bg #f9f2ec, px-[96px] py-[64px], gap-24 flex-col items-start
 * Header row (gap-64 items-end w-1248):
 *   Left col flex-1: eyebrow "IDENTITY" + 36/1.25 heading "Designed to keep building."
 *   Right col flex-1: body 16/1.5 #656a77
 * Hairline
 * Full-width image (aspect 1915/821, rounded-12) — about-grid-image.png · 252:3148
 * Cards block (flex-col items-start w-full):
 *   Row 1: 2 cards p-24 rounded-16 with vertical hairline
 *     - Active focus (orange #da7539 title)
 *     - Established platform (ink title)
 *   Hairline
 *   Row 2: 2 cards p-24 rounded-16 with vertical hairline
 *     - Supporting system
 *     - Future bet
 * Each card: gap-4 flex-col items-start, title 24 ExtraBold + body 14 #656a77
 */

import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";

interface CardItem {
  title: string;
  body: string;
  accent?: boolean;
}

const ROW_1: CardItem[] = [
  {
    title: "Active focus",
    body: "Platforms and initiatives where investment, execution, and strategic attention are concentrated right now. These are the areas being built, scaled, or repositioned for the next phase.",
    accent: true,
  },
  {
    title: "Established platform",
    body: "Live platforms generating consistent revenue, user engagement, and merchant activity. These are the proven foundations of the operating company.",
  },
];

const ROW_2: CardItem[] = [
  {
    title: "Supporting system",
    body: "Internal tools, infrastructure, and operational systems that enable other platforms to function, scale, and improve. They are not customer facing, but they are essential.",
  },
  {
    title: "Future bet",
    body: "Planned or early stage initiatives held open by design. These represent areas where the company sees long term potential and is preparing to activate when the timing is right.",
  },
];

function Card({ item }: { item: CardItem }) {
  return (
    <div className="flex flex-1 flex-col items-start gap-[4px] rounded-[16px] p-[24px]">
      <p
        className={`w-full font-sans font-extrabold ${item.accent ? "text-[#da7539]" : "text-[#191f2e]"}`}
        style={{ fontSize: 24, lineHeight: 1.5 }}
      >
        {item.title}
      </p>
      <p className="w-full font-sans text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>
        {item.body}
      </p>
    </div>
  );
}

function VLine() {
  return <span aria-hidden="true" className="hidden self-stretch w-px bg-[#e5e2dc] lg:block" />;
}

export function AboutDesignedToKeepBuilding() {
  const imgPath = path.join(process.cwd(), "public", "figma", "about-grid-image.png");
  const hasImg = existsSync(imgPath);

  return (
    <section
      aria-labelledby="about-identity-heading"
      className="w-full"
      style={{ backgroundColor: "#f9f2ec" }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[24px] px-5 py-[64px] sm:px-8 lg:px-[96px]">
        {/* Header row */}
        <div className="flex w-full flex-col items-start gap-[24px] lg:flex-row lg:items-end lg:gap-[64px]">
          <div className="flex flex-1 flex-col items-start gap-[6px]">
            <div className="flex items-center gap-[6px]">
              <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
              <span className="font-mono uppercase text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>
                IDENTITY
              </span>
            </div>
            <h2
              id="about-identity-heading"
              className="w-full font-sans font-extrabold text-[#191f2e]"
              style={{ fontSize: 36, lineHeight: 1.25, letterSpacing: "-0.01em" }}
            >
              Designed to keep building.
            </h2>
          </div>
          <p
            className="flex-1 font-sans text-[#656a77]"
            style={{ fontSize: 16, lineHeight: 1.5 }}
          >
            The Inspirelabs grid reflects how we operate: not as a single product company, but as a portfolio engine built to stay active, adaptive, and ready for what comes next. Each cell has a role. Some represent established platforms generating revenue and scale. Others represent active focus areas where investment and execution are concentrated. Some are supporting systems that enable the rest. And some are future bets, held open by design, waiting for the right moment to activate.
          </p>
        </div>

        <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />

        {/* Full-width image — aspect 1915/821 ≈ 2.333 */}
        <div className="relative w-full overflow-hidden rounded-[12px]" style={{ aspectRatio: "1915 / 821" }}>
          {hasImg ? (
            <Image
              src="/figma/about-grid-image.png"
              alt="Inspirelabs operating grid — active focus, established platforms, supporting systems, future bets"
              fill
              sizes="(max-width: 1440px) 100vw, 1248px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-canvas-soft text-[10px] uppercase tracking-[0.22em] text-ink-mute">
              /public/figma/about-grid-image.png · 252:3148
            </div>
          )}
        </div>

        {/* Cards block */}
        <div className="flex w-full flex-col items-start">
          <div className="flex w-full flex-col items-stretch lg:flex-row lg:items-center">
            {ROW_1.map((it, i) => (
              <div key={it.title} className="contents lg:flex lg:flex-1 lg:items-stretch">
                <Card item={it} />
                {i < ROW_1.length - 1 && <VLine />}
              </div>
            ))}
          </div>
          <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />
          <div className="flex w-full flex-col items-stretch lg:flex-row lg:items-center">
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
