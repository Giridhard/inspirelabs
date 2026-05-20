/**
 * Growth CTA section — strict replication of Figma 252:3819.
 *
 * Section: bg warm gradient linear-gradient(146.981deg, #fbf4ee → #f2eae4)
 *   px-[96px] py-[64px], h-536, flex gap-64 items-center
 *
 * Left col (flex-1, gap-12):
 *   Eyebrow "Get in touch" — gap-6 pip + mono 14 #656a77 uppercase
 *   Heading 48/1.14:
 *     "Bring the operating engine" — #da7539 (orange)
 *     " to your brand." — #191f2e (ink)
 *   Body Nunito Regular 16/1.5 #656a77
 *   Black pill "Get Started" h-40 (small variant)
 *
 * Right image (flex-1, h-full, rounded-12)
 */

import Image from "next/image";
import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";
import { GROWTH_CTA } from "@/data/growth-detail";

function ArrowRight24() {
  return (
    <svg width="24" height="9" viewBox="0 0 24 9" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M0 4.5H22M22 4.5L18 0.5M22 4.5L18 8.5" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="square" />
    </svg>
  );
}

export function GrowthCTA() {
  const imgPath = path.join(process.cwd(), "public", "figma", GROWTH_CTA.image);
  const hasImg = existsSync(imgPath);

  return (
    <section
      aria-labelledby="growth-cta-heading"
      className="w-full"
      style={{
        backgroundImage: "linear-gradient(146.981deg, rgb(251, 244, 238) 2.6045%, rgb(242, 234, 228) 88.671%)",
      }}
    >
      <div
        className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[40px] px-5 py-[64px] sm:px-8 lg:flex-row lg:gap-[64px] lg:px-[96px]"
        style={{ minHeight: 536 }}
      >
        {/* Left col */}
        <div className="flex w-full flex-col items-start gap-[12px] lg:flex-1">
          <div className="flex items-center gap-[6px]">
            <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
            <span
              className="font-mono uppercase text-[#656a77]"
              style={{ fontSize: 14, lineHeight: 1.5 }}
            >
              {GROWTH_CTA.eyebrow}
            </span>
          </div>
          <h2
            id="growth-cta-heading"
            className="w-full font-sans font-extrabold"
            style={{ fontSize: 48, lineHeight: 1.14, letterSpacing: "-0.015em" }}
          >
            <span className="text-[#da7539]">{GROWTH_CTA.headingAccent}</span>
            <span className="text-[#191f2e]">{GROWTH_CTA.headingRest}</span>
          </h2>
          <p
            className="w-full font-sans text-[#656a77]"
            style={{ fontSize: 16, lineHeight: 1.5 }}
          >
            {GROWTH_CTA.body}
          </p>
          <Link
            href={GROWTH_CTA.ctaHref}
            className="mt-[12px] inline-flex h-[40px] items-center justify-center gap-[12px] rounded-[4px] bg-[#10110d] px-[16px] py-[6px] transition-colors duration-200 hover:bg-black"
          >
            <span style={{ fontSize: 16, lineHeight: 1.25 }} className="font-sans text-white">
              {GROWTH_CTA.ctaLabel}
            </span>
            <ArrowRight24 />
          </Link>
        </div>

        {/* Right image — flex-1 h-full rounded-12 */}
        <div className="relative w-full overflow-hidden rounded-[12px] lg:flex-1 lg:self-stretch" style={{ minHeight: 360 }}>
          {hasImg ? (
            <Image
              src={`/figma/${GROWTH_CTA.image}`}
              alt="Bring the operating engine to your brand"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-canvas-soft text-[10px] uppercase tracking-[0.22em] text-ink-mute">
              /public/figma/{GROWTH_CTA.image}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
