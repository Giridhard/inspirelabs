/**
 * /portfolio hero — strict replication of Figma 252:1118.
 *
 * Section: bg #faf5f1, px-[96px] py-[48px] (NOT 64!), flex gap-64 items-center
 *
 * Left container 252:1119 (flex-1, gap-16 items-start justify-center):
 *   Eyebrow row 252:1120: gap-16 (NOT 6 like sections!) — pip + "PORTFOLIO" JetBrains 14 #10110d INK (NOT gray!)
 *   Heading 252:1124 Nunito ExtraBold 48px/1.25 (NOT 36/1.14 like sections — bigger):
 *     "Multiple platforms." — #da7539
 *     " One operating company." — #10110d
 *   Body Nunito Regular 16/1.5 #191f2e
 *   Black pill button "Explore the ecosystem" — h-40 px-16 py-6 rounded-4 with 24px arrow
 *
 * Right image 252:1130: flex-1, h-360, no rounded
 */

import Image from "next/image";
import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";

function ArrowRight24() {
  return (
    <svg width="24" height="9" viewBox="0 0 24 9" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M0 4.5H22M22 4.5L18 0.5M22 4.5L18 8.5" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="square" />
    </svg>
  );
}

export function PortfolioDetailHero() {
  const imgPath = path.join(process.cwd(), "public", "figma", "portfolio-hero.png");
  const hasImg = existsSync(imgPath);

  return (
    <section
      aria-labelledby="portfolio-hero-heading"
      className="w-full pt-[96px]"
      style={{ backgroundColor: "#faf5f1" }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[40px] px-5 py-[48px] sm:px-8 lg:flex-row lg:gap-[64px] lg:px-[96px]">
        {/* Left col 252:1119 — flex-1, gap-16 items-start justify-center */}
        <div className="flex flex-1 flex-col items-start justify-center gap-[16px]">
          <div className="flex w-full items-center gap-[16px]">
            <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
            <span
              className="font-mono uppercase text-[#10110d]"
              style={{ fontSize: 14, lineHeight: 1.5 }}
            >
              PORTFOLIO
            </span>
          </div>

          <h1
            id="portfolio-hero-heading"
            className="w-full font-sans font-extrabold"
            style={{ fontSize: 48, lineHeight: 1.25, letterSpacing: "-0.02em" }}
          >
            <span className="text-[#da7539]">Multiple platforms.</span>
            <span className="text-[#10110d]"> One operating company.</span>
          </h1>

          <p
            className="w-full font-sans text-[#191f2e]"
            style={{ fontSize: 16, lineHeight: 1.5 }}
          >
            Inspirelabs builds and operates platforms across consumer demand, rewards, creator commerce, search intelligence, B2B software discovery, AI automation, and embedded finance. Each platform has a distinct role. Together, they create an operating system brands and businesses can grow on.
          </p>

          <Link
            href="#grabon"
            className="inline-flex h-[40px] items-center justify-center gap-[12px] rounded-[4px] bg-[#10110d] px-[16px] py-[6px] transition-colors duration-200 hover:bg-black"
          >
            <span style={{ fontSize: 16, lineHeight: 1.25 }} className="font-sans text-white">
              Explore the ecosystem
            </span>
            <ArrowRight24 />
          </Link>
        </div>

        {/* Right image 252:1130 — flex-1, h-360, no rounded */}
        <div className="relative w-full lg:flex-1" style={{ height: 360 }}>
          {hasImg ? (
            <Image
              src="/figma/portfolio-hero.png"
              alt="Inspirelabs portfolio overview"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-canvas-soft text-[10px] uppercase tracking-[0.22em] text-ink-mute">
              /public/figma/portfolio-hero.png
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
