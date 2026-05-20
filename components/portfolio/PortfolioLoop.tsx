/**
 * PortfolioLoop — strict replication of Figma 252:1733.
 *
 * Section: bg WHITE (not faf5f1), px-[96px] py-[64px], flex gap-48 items-CENTER
 *   Image 252:1734 LEFT (flex-1, h-360, NO rounded corners)
 *   Text 252:1735 RIGHT (flex-1, gap-24 items-start pr-24 rounded-16):
 *     Eyebrow "SYSTEM MAP" — gap-6 (NOT 16), pip + JetBrains 14 #656a77 (GRAY!)
 *     Heading: Nunito ExtraBold 36/1.25 #10110d — "Different entry points. One compounding loop."
 *       (ALL INK BLACK — no orange split!)
 *     Body: Nunito Regular 14/1.5 #656a77
 */

import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";

export function PortfolioLoop() {
  const imgPath = path.join(process.cwd(), "public", "figma", "portfolio-loop.png");
  const hasImg = existsSync(imgPath);

  return (
    <section
      aria-labelledby="portfolio-loop-heading"
      className="w-full bg-white"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[40px] px-5 py-[64px] sm:px-8 lg:flex-row lg:gap-[48px] lg:px-[96px]">
        {/* Image LEFT — flex-1, h-360, no rounded */}
        <div className="relative w-full lg:flex-1" style={{ height: 360 }}>
          {hasImg ? (
            <Image
              src="/figma/portfolio-loop.png"
              alt="One compounding loop — system map across the portfolio"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-canvas-soft text-[10px] uppercase tracking-[0.22em] text-ink-mute">
              /public/figma/portfolio-loop.png · 252:1734
            </div>
          )}
        </div>

        {/* Text RIGHT — flex-1, gap-24, pr-24, rounded-16 */}
        <div className="flex w-full flex-col items-start gap-[24px] rounded-[16px] lg:flex-1 lg:pr-[24px]">
          {/* Eyebrow — gap-6 */}
          <div className="flex items-center gap-[6px]">
            <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
            <span
              className="font-mono uppercase text-[#656a77]"
              style={{ fontSize: 14, lineHeight: 1.5 }}
            >
              SYSTEM MAP
            </span>
          </div>

          {/* Heading — ALL INK BLACK, NO ORANGE SPLIT */}
          <h2
            id="portfolio-loop-heading"
            className="w-full font-sans font-extrabold text-[#10110d]"
            style={{ fontSize: 36, lineHeight: 1.25, letterSpacing: "-0.01em" }}
          >
            Different entry points. One compounding loop.
          </h2>

          {/* Body — 14px gray, NOT 16 ink */}
          <p
            className="w-full font-sans text-[#656a77]"
            style={{ fontSize: 14, lineHeight: 1.5 }}
          >
            Customers enter Inspirelabs through many moments: a deal search, a cashback journey, a creator recommendation, a software decision, a search insight, or a finance need. Each interaction strengthens the next, creating more intent, better execution, stronger engagement, and a portfolio that keeps compounding over time.
          </p>
        </div>
      </div>
    </section>
  );
}
