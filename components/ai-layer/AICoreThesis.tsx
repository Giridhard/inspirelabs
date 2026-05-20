/**
 * AI Layer "CORE THESIS" + "PLATFORM LAYER" — strict replication of Figma 252:3995.
 *
 * Section: bg-white, px-[96px] py-[48px], gap-[48px] flex-col items-end justify-center
 *
 * 1. Quote block 252:3996 (gap-24 items-start):
 *    Open-quote icon 64x64 + text col (flex-1, gap-12, pr-24, rounded-16):
 *      Eyebrow "CORE THESIS" — gap-6 pip + mono 14 #656a77 uppercase
 *      Heading: Nunito ExtraBold 36/1.25 #10110d "AI should make the operating company faster, sharper, and more accountable."
 *
 * 2. Hairline
 *
 * 3. Bottom block 252:4009 (gap-23 flex-col):
 *    Header row 252:4010 (w-1248, gap-48 items-end):
 *      Left col (flex-1, gap-6): eyebrow "PLATFORM LAYER" + heading 36/1.25 #191f2e
 *      Right body (flex-1): Nunito 16/1.5 #656a77
 *    Hairline
 *    2-card row 252:4019 (gap-48 h-376, 2 equal flex-1):
 *      Each card (flex-col gap-24, rounded-16, self-stretch):
 *        Logo card (h-240, bg #f5f5f5, rounded-16, items-center justify-center, p-24)
 *        Text block (gap-4): title 24 ExtraBold #191f2e + body 16 Regular #656a77
 */

import Image from "next/image";
import { Quote } from "lucide-react";
import { existsSync } from "node:fs";
import path from "node:path";

const PLATFORMS = [
  {
    key: "rankdrive",
    name: "RankDrive",
    logo: "rankdrive-logo.png",
    logoW: 231,
    body: "Connects search intelligence to revenue. Monitors SEO, GEO, SGE, competitor movement, and search opportunities. Turns search signals into actionable intelligence for brands and teams.",
  },
  {
    key: "writegenius",
    name: "WriteGenius",
    logo: "writegenius-logo.png",
    logoW: 281,
    body: "Supports AI led content, campaign, and marketing workflow automation. Turns content operations into repeatable execution loops that scale across brands and markets.",
  },
];

export function AICoreThesis() {
  return (
    <section aria-labelledby="ai-thesis-heading" className="w-full bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-end justify-center gap-[48px] px-5 py-[48px] sm:px-8 lg:px-[96px]">
        {/* CORE THESIS quote block */}
        <div className="flex w-full items-start gap-[24px]">
          <Quote className="h-[64px] w-[64px] shrink-0 text-[#191f2e]" strokeWidth={1.5} />
          <div className="flex flex-1 flex-col items-start gap-[12px] rounded-[16px] pr-[24px]">
            <div className="flex items-center gap-[6px]">
              <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
              <span className="font-mono uppercase text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>
                CORE THESIS
              </span>
            </div>
            <h2
              id="ai-thesis-heading"
              className="w-full font-sans font-extrabold text-[#10110d]"
              style={{ fontSize: 36, lineHeight: 1.25, letterSpacing: "-0.01em" }}
            >
              AI should make the operating company faster, sharper, and more accountable.
            </h2>
          </div>
        </div>

        <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />

        {/* PLATFORM LAYER block */}
        <div className="flex w-full flex-col items-start gap-[23px]">
          <div className="flex w-full flex-col gap-[24px] lg:flex-row lg:items-end lg:gap-[48px]">
            <div className="flex flex-1 flex-col items-start gap-[6px]">
              <div className="flex items-center gap-[6px]">
                <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
                <span className="font-mono uppercase text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>
                  PLATFORM LAYER
                </span>
              </div>
              <h3
                className="w-full font-sans font-extrabold text-[#191f2e]"
                style={{ fontSize: 36, lineHeight: 1.25, letterSpacing: "-0.01em" }}
              >
                RankDrive and WriteGenius productize parts of the AI operating layer.
              </h3>
            </div>
            <p className="flex-1 font-sans text-[#656a77]" style={{ fontSize: 16, lineHeight: 1.5 }}>
              RankDrive and WriteGenius turn internal operating systems into products brands can use. RankDrive connects search visibility to revenue signals, while WriteGenius converts search intent into publish-ready content. Together, they productize the intelligence and automation layer behind how Inspirelabs monitors, builds, optimizes, and scales growth.
            </p>
          </div>

          <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />

          <div className="flex w-full flex-col items-start gap-[24px] lg:flex-row lg:gap-[48px]" style={{ minHeight: 376 }}>
            {PLATFORMS.map((p) => {
              const logoPath = path.join(process.cwd(), "public", "figma", p.logo);
              const hasLogo = existsSync(logoPath);
              return (
                <div key={p.key} className="flex w-full flex-col items-start gap-[24px] self-stretch rounded-[16px] lg:flex-1">
                  <div
                    className="flex h-[240px] w-full flex-col items-center justify-center rounded-[16px] p-[24px]"
                    style={{ backgroundColor: "#f5f5f5" }}
                  >
                    {hasLogo ? (
                      <div className="relative" style={{ height: 48, width: p.logoW }}>
                        <Image
                          src={`/figma/${p.logo}`}
                          alt={p.name}
                          fill
                          sizes={`${p.logoW}px`}
                          className="object-contain"
                        />
                      </div>
                    ) : (
                      <span className="font-sans text-[28px] font-extrabold text-[#10110d]">{p.name}</span>
                    )}
                  </div>
                  <div className="flex w-full flex-col items-start gap-[4px]">
                    <h4 className="w-full font-sans font-extrabold text-[#191f2e]" style={{ fontSize: 24, lineHeight: 1.5 }}>
                      {p.name}
                    </h4>
                    <p className="w-full font-sans text-[#656a77]" style={{ fontSize: 16, lineHeight: 1.5 }}>
                      {p.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
