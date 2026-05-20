/**
 * PortfolioCTA — strict replication of Figma 252:1741.
 *
 * Section: bg linear-gradient 146.981deg #fbf4ee → #f2eae4 (warm gradient)
 *   px-[96px] py-[64px], h-536
 *   flex gap-64 items-center
 *
 * Left col 252:1743 (flex-1, gap-12 items-start):
 *   Eyebrow "Start the conversation" — gap-6, pip + mono 14 #656a77 uppercase
 *   Heading 252:1747 — Nunito ExtraBold 48/1.14:
 *     "Build the next layer " — #da7539 (ORANGE — the FIRST half!)
 *     "of Growth with us" — #191f2e (INK — second half)
 *   Body — Nunito Regular 16/1.5 #656a77
 *   Black pill "Get Started" — h-40 px-16 py-6 (SMALL variant)
 *
 * Right image 252:1753 — flex-1, h-full (fills section), no rounded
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

export function PortfolioCTA() {
  const imgPath = path.join(process.cwd(), "public", "figma", "founder.png");
  const hasImg = existsSync(imgPath);

  return (
    <section
      aria-labelledby="portfolio-cta-heading"
      className="w-full"
      style={{
        backgroundImage: "linear-gradient(146.981deg, rgb(251, 244, 238) 2.6045%, rgb(242, 234, 228) 88.671%)",
      }}
    >
      <div
        className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[40px] px-5 py-[64px] sm:px-8 lg:flex-row lg:gap-[64px] lg:px-[96px]"
        style={{ minHeight: 536 }}
      >
        {/* Left col — flex-1, gap-12, items-start */}
        <div className="flex w-full flex-col items-start gap-[12px] lg:flex-1">
          {/* Eyebrow — gap-6 */}
          <div className="flex items-center gap-[6px]">
            <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
            <span
              className="font-mono uppercase text-[#656a77]"
              style={{ fontSize: 14, lineHeight: 1.5 }}
            >
              Start the conversation
            </span>
          </div>

          {/* Heading — orange FIRST half, ink second half */}
          <h2
            id="portfolio-cta-heading"
            className="w-full font-sans font-extrabold"
            style={{ fontSize: 48, lineHeight: 1.14, letterSpacing: "-0.015em" }}
          >
            <span className="text-[#da7539]">Build the next layer </span>
            <span className="text-[#191f2e]">of Growth with us</span>
          </h2>

          {/* Body — 16px gray */}
          <p
            className="w-full font-sans text-[#656a77]"
            style={{ fontSize: 16, lineHeight: 1.5 }}
          >
            Whether you are a brand, partner, or builder, the portfolio is designed around one idea: useful platforms, connected by one operating system.
          </p>

          {/* Black pill "Get Started" — SMALL h-40 variant */}
          <Link
            href="/contact"
            className="mt-[12px] inline-flex h-[40px] items-center justify-center gap-[12px] rounded-[4px] bg-[#10110d] px-[16px] py-[6px] transition-colors duration-200 hover:bg-black"
          >
            <span style={{ fontSize: 16, lineHeight: 1.25 }} className="font-sans text-white">
              Get Started
            </span>
            <ArrowRight24 />
          </Link>
        </div>

        {/* Right image — flex-1, h-full */}
        <div className="relative w-full lg:flex-1 lg:self-stretch" style={{ minHeight: 360 }}>
          {hasImg ? (
            <Image
              src="/figma/founder.png"
              alt="Build the next layer of Growth with us — Inspirelabs partnership"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-canvas-soft text-[10px] uppercase tracking-[0.22em] text-ink-mute">
              /public/figma/founder.png · 252:1753
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
