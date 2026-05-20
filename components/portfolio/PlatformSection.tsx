/**
 * PlatformSection — strict replication of Figma 252:1203 and siblings.
 *
 * Section: bg #faf5f1, px-[96px] py-[64px], flex-col items-start
 *
 * Main row 252:1204 (gap-24 items-start) — 3 cols:
 *   1. SIDEBAR TOC 252:1205 (w-180, gap-16):
 *      Active platform: orange pip + JetBrains ExtraBold 14 #da7539 uppercase
 *      Other platforms: gray #656b77 pip + JetBrains Regular 14 #10110d uppercase
 *      Hairlines between items
 *   2. VERTICAL DIVIDER LINE
 *   3. MAIN CONTENT 252:1234 (w-1020, gap-24 rounded-16):
 *      Header (gap-12): eyebrow + heading 24/1.25 + body 14/1.5 #191f2e
 *      Hairline
 *      Image (h-438, full-width, object-cover object-bottom)
 *      Bottom row (gap-36, items-start, 2 cols + divider):
 *        Left (flex-1, gap-12): 5 bullets "/" orange + text mono #656a77, hairlines between
 *        Right (w-474, items-end justify-between):
 *          White "Role in ecosystem" card (p-24 rounded-8)
 *          URLs list (gap-8 items-end, Nunito Medium 16 #10110d + 24px arrow)
 */

import Image from "next/image";
import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";
import { Network } from "lucide-react";
import type { PlatformDetail } from "@/data/portfolio-detail";
import { PLATFORM_DETAILS } from "@/data/portfolio-detail";

function ArrowRight24() {
  return (
    <svg width="24" height="9" viewBox="0 0 24 9" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M0 4.5H22M22 4.5L18 0.5M22 4.5L18 8.5" stroke="#10110d" strokeWidth="1" strokeLinecap="square" />
    </svg>
  );
}

interface Props {
  platform: PlatformDetail;
}

export function PlatformSection({ platform }: Props) {
  const imgPath = path.join(process.cwd(), "public", "figma", platform.image);
  const hasImg = existsSync(imgPath);

  return (
    <section
      id={platform.id}
      aria-labelledby={`platform-${platform.id}-heading`}
      className="w-full"
      style={{ backgroundColor: "#faf5f1" }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start px-5 py-[64px] sm:px-8 lg:px-[96px]">
        {/* Main row 252:1204 — 3 cols */}
        <div className="flex w-full flex-col gap-[24px] lg:flex-row lg:items-start lg:gap-[24px]">
          {/* SIDEBAR TOC 252:1205 */}
          <aside
            aria-label={`Platform navigation — current: ${platform.brand}`}
            className="flex w-full flex-col items-start gap-[16px] lg:w-[180px] lg:shrink-0"
          >
            {PLATFORM_DETAILS.map((p, i) => {
              const isActive = p.id === platform.id;
              return (
                <div key={p.id} className="w-full">
                  <Link href={`#${p.id}`} className="flex w-full items-center gap-[8px] rounded-[8px]">
                    <span
                      className="block h-[8px] w-[8px] shrink-0"
                      style={{ backgroundColor: isActive ? "#da7539" : "#656b77" }}
                      aria-hidden="true"
                    />
                    <span
                      className="font-mono uppercase whitespace-nowrap"
                      style={{
                        fontSize: 14,
                        lineHeight: 1.5,
                        fontWeight: isActive ? 800 : 400,
                        color: isActive ? "#da7539" : "#10110d",
                      }}
                    >
                      {p.brand}
                    </span>
                  </Link>
                  {i < PLATFORM_DETAILS.length - 1 && (
                    <span aria-hidden="true" className="mt-[16px] block h-px w-full bg-[#e5e2dc]" />
                  )}
                </div>
              );
            })}
          </aside>

          {/* VERTICAL DIVIDER */}
          <span aria-hidden="true" className="hidden self-stretch w-px bg-[#e5e2dc] lg:block" />

          {/* MAIN CONTENT 252:1234 */}
          <div className="flex w-full flex-col items-start gap-[24px] rounded-[16px] lg:flex-1">
            {/* Header 252:1235 */}
            <div className="flex w-full flex-col items-start gap-[12px]">
              <div className="flex h-[21px] w-full items-center gap-[8px]">
                <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
                <span className="font-mono uppercase text-[#10110d]" style={{ fontSize: 14, lineHeight: 1.5 }}>
                  {platform.status}
                </span>
              </div>
              <h2
                id={`platform-${platform.id}-heading`}
                className="w-full font-sans font-extrabold text-[#191f2e]"
                style={{ fontSize: 24, lineHeight: 1.25, letterSpacing: "-0.005em" }}
              >
                {platform.title}
              </h2>
              <p className="w-full font-sans text-[#191f2e]" style={{ fontSize: 14, lineHeight: 1.5 }}>
                {platform.body}
              </p>
            </div>

            {/* Hairline */}
            <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />

            {/* Image — h-438, full-width */}
            <div className="relative w-full" style={{ height: 438 }}>
              {hasImg ? (
                <Image
                  src={`/figma/${platform.image}`}
                  alt={`${platform.brand} — ${platform.title}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1020px"
                  className="object-cover object-bottom"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-canvas-soft text-[10px] uppercase tracking-[0.22em] text-ink-mute">
                  /public/figma/{platform.image}
                </div>
              )}
            </div>

            {/* Bottom row 252:1243 */}
            <div className="flex w-full flex-col items-start gap-[36px] lg:flex-row">
              {/* Bullets */}
              <div className="flex flex-1 flex-col items-start gap-[12px]">
                {platform.bullets.map((b, i) => (
                  <div key={b} className="w-full">
                    <div className="flex w-full items-start gap-[8px]">
                      <span className="font-mono font-extrabold uppercase text-[#da7539]" style={{ fontSize: 14, lineHeight: 1.5 }}>
                        /
                      </span>
                      <span className="flex-1 font-mono uppercase text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>
                        {b}
                      </span>
                    </div>
                    {i < platform.bullets.length - 1 && (
                      <span aria-hidden="true" className="mt-[12px] block h-px w-full bg-[#e5e2dc]" />
                    )}
                  </div>
                ))}
              </div>

              {/* Vertical divider */}
              <span aria-hidden="true" className="hidden self-stretch w-px bg-[#e5e2dc] lg:block" />

              {/* Role card + URLs */}
              <div className="flex w-full flex-col items-end justify-between gap-[24px] lg:w-[474px] lg:shrink-0">
                {/* Role card — bg-white p-24 rounded-8 */}
                <div className="flex w-full items-start rounded-[8px] bg-white p-[24px]">
                  <div className="flex flex-1 flex-col items-start gap-[12px]">
                    <div className="flex w-full items-center justify-center gap-[12px]">
                      <Network className="h-[24px] w-[24px] shrink-0 text-[#191f2e]" strokeWidth={1.5} />
                      <span className="flex-1 font-sans font-extrabold text-[#191f2e]" style={{ fontSize: 16, lineHeight: 1.5 }}>
                        {platform.role.title}
                      </span>
                    </div>
                    <p className="w-full font-sans text-[#191f2e]" style={{ fontSize: 14, lineHeight: 1.5 }}>
                      {platform.role.body}
                    </p>
                  </div>
                </div>

                {/* URLs list */}
                <div className="flex flex-col items-end gap-[8px]">
                  {platform.urls.map((url) => (
                    <Link
                      key={url}
                      href={`https://${url}`}
                      className="flex items-center gap-[12px] text-[#10110d] transition-colors duration-200 hover:text-[#da7539]"
                    >
                      <span className="font-sans font-medium" style={{ fontSize: 16, lineHeight: 1.5 }}>
                        {url}
                      </span>
                      <ArrowRight24 />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
