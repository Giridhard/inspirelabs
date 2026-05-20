/**
 * /culture — "Built in Hyderabad. Built for scale." — Figma 252:2023.
 *
 * Section: bg-white, px-[96px] py-[64px], gap-24 flex-col items-start justify-center
 * Header row (gap-64 items-start, rounded-16, pr-24, w-full):
 *   Left flex-1: eyebrow "SYSTEM MAP" + H2 36/1.25 "Built in Hyderabad. Built for scale."
 *   Right flex-1: body 14/1.5 #656a77
 * Hairline
 * Image strip (gap-24, items-center, w-full): 3 flex-1 columns
 *   col 1: image (self-stretch h-full, rounded-12) — culture-hyderabad-1.png · 252:2033
 *   col 2: image (h-320, rounded-12) — culture-hyderabad-2.png · 252:2034  ← center is shorter
 *   col 3: image (self-stretch h-full, rounded-12) — culture-hyderabad-3.png · 252:2035
 */

import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";

function Pic({ src, alt, h }: { src: string; alt: string; h?: number }) {
  const imgPath = path.join(process.cwd(), "public", "figma", src);
  const has = existsSync(imgPath);
  return (
    <div
      className="relative flex-1 overflow-hidden rounded-[12px]"
      style={h ? { height: h } : { alignSelf: "stretch" }}
    >
      {has ? (
        <Image
          src={`/figma/${src}`}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 33vw"
          className="object-cover"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-canvas-soft text-[10px] uppercase tracking-[0.22em] text-ink-mute">
          /public/figma/{src}
        </div>
      )}
    </div>
  );
}

export function CultureHyderabad() {
  return (
    <section
      aria-labelledby="culture-hyderabad-heading"
      className="w-full bg-white"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-center gap-[24px] px-5 py-[64px] sm:px-8 lg:px-[96px]">
        {/* Header */}
        <div className="flex w-full flex-col items-start gap-[24px] rounded-[16px] lg:flex-row lg:items-start lg:gap-[64px] lg:pr-[24px]">
          <div className="flex flex-1 flex-col items-start gap-[6px]">
            <div className="flex items-center gap-[6px]">
              <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
              <span className="font-mono uppercase text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>
                SYSTEM MAP
              </span>
            </div>
            <h2
              id="culture-hyderabad-heading"
              className="w-full font-sans font-extrabold text-[#10110d]"
              style={{ fontSize: 36, lineHeight: 1.25, letterSpacing: "-0.01em" }}
            >
              Built in Hyderabad. Built for scale.
            </h2>
          </div>
          <p className="flex-1 font-sans text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>
            Hyderabad is the operating base for Inspirelabs. The company combines product, engineering, growth, merchant operations, search, content, design, analytics, and AI workflows in one operating rhythm.
          </p>
        </div>

        <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />

        {/* 3-image strip — center column h-320, outer columns stretch to match */}
        <div className="grid w-full grid-cols-1 items-stretch gap-[24px] md:grid-cols-3 lg:flex lg:items-center" style={{ minHeight: 320 }}>
          <Pic src="culture-hyderabad-1.png" alt="Inspirelabs Hyderabad — team at work" />
          <Pic src="culture-hyderabad-2.png" alt="Inspirelabs Hyderabad — office" h={320} />
          <Pic src="culture-hyderabad-3.png" alt="Inspirelabs Hyderabad — operating room" />
        </div>
      </div>
    </section>
  );
}
