/**
 * "Each pillar feeds the next" section — strict replication of Figma 252:3808.
 *
 * Section: bg-white, px-[96px] py-[64px], gap-16 flex-col items-start justify-center
 *
 * Top row (gap-64 items-end pr-24 rounded-16):
 *   Left col (flex-1, gap-6): eyebrow "HOW IT COMPOUNDS" + heading "Each pillar feeds the next." 36/1.25 #10110d
 *   Right col (flex-1): body Nunito Regular 14/1.5 #656a77
 *
 * Image (aspect 1915/821, full-width, rounded-12)
 */

import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";
import { COMPOUNDS } from "@/data/growth-detail";

export function EachPillarFeeds() {
  const imgPath = path.join(process.cwd(), "public", "figma", COMPOUNDS.image);
  const hasImg = existsSync(imgPath);

  return (
    <section
      aria-labelledby="each-pillar-heading"
      className="w-full bg-white"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-center gap-[16px] px-5 py-[64px] sm:px-8 lg:px-[96px]">
        {/* Top row */}
        <div className="flex w-full flex-col gap-[24px] rounded-[16px] pr-0 lg:flex-row lg:items-end lg:gap-[64px] lg:pr-[24px]">
          <div className="flex flex-1 flex-col items-start gap-[6px]">
            <div className="flex w-full flex-col items-start">
              <div className="flex items-center gap-[6px]">
                <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
                <span
                  className="font-mono uppercase text-[#656a77]"
                  style={{ fontSize: 14, lineHeight: 1.5 }}
                >
                  {COMPOUNDS.eyebrow}
                </span>
              </div>
            </div>
            <h2
              id="each-pillar-heading"
              className="w-full font-sans font-extrabold text-[#10110d]"
              style={{ fontSize: 36, lineHeight: 1.25, letterSpacing: "-0.01em" }}
            >
              {COMPOUNDS.heading}
            </h2>
          </div>
          <p
            className="flex-1 font-sans text-[#656a77]"
            style={{ fontSize: 14, lineHeight: 1.5 }}
          >
            {COMPOUNDS.body}
          </p>
        </div>

        {/* Full-width image */}
        <div className="relative w-full overflow-hidden rounded-[12px]" style={{ aspectRatio: "1915/821" }}>
          {hasImg ? (
            <Image
              src={`/figma/${COMPOUNDS.image}`}
              alt="Each pillar feeds the next — the growth loop"
              fill
              sizes="(max-width: 1440px) 100vw, 1248px"
              className="object-cover"
              priority={false}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-canvas-soft text-[10px] uppercase tracking-[0.22em] text-ink-mute">
              /public/figma/{COMPOUNDS.image}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
