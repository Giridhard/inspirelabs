/**
 * DetailPageHero — shared strict-replicated hero for /growth-engine, /ai-layer, /about, /culture, /contact.
 * Pattern matches Figma 252:3411 / 252:3982 / 252:3113 / 252:1904 / 252:2198.
 *
 * Section: bg #f8f6ef, px-[96px] py-[48px], gap-64
 *   items-start OR items-center (per page)
 * Left col 252:xxxx: w-[592px], gap-[24px] items-start justify-center
 *   Eyebrow row: gap-[16px] — 8x8 #da7539 pip + JetBrains 14 #10110d uppercase
 *   Heading: Nunito ExtraBold 48px / line-height 1.14, mixed colors per page
 *   Body: Nunito Regular 16/1.5 #191f2e (one or two paragraphs)
 *   Button: Black pill — h-[48px] px-[24px] py-[12px] rounded-[4px], Nunito Medium 18 white + 24px arrow
 *     (Contact uses smaller h-[40px] variant)
 *
 * Right col image 252:xxxx: flex-1, h-[360px], rounded-[12px], object-cover
 */

import Image from "next/image";
import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";

interface HeadingPart {
  text: string;
  accent?: boolean;
}

interface Props {
  eyebrow: string;
  /** Heading text split into colored parts. Each segment can be marked `accent` to render orange. */
  heading: HeadingPart[];
  paragraphs: string[];
  cta: { label: string; href: string };
  /** Use the smaller 40px button (only Contact uses this in Figma). */
  ctaSmall?: boolean;
  /** Image filename inside /public/figma/. */
  image: string;
  imageFigmaNode?: string;
  imageAlt?: string;
  /** Row alignment — GrowthEngine + AILayer use 'center', About/Culture/Contact use 'start'. */
  align?: "center" | "start";
}

function ArrowRight24({ light = true }: { light?: boolean }) {
  return (
    <svg width="24" height="9" viewBox="0 0 24 9" fill="none" aria-hidden="true" className="shrink-0">
      <path
        d="M0 4.5H22M22 4.5L18 0.5M22 4.5L18 8.5"
        stroke={light ? "#FFFFFF" : "#10110d"}
        strokeWidth="1"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function DetailPageHero({
  eyebrow,
  heading,
  paragraphs,
  cta,
  ctaSmall = false,
  image,
  imageFigmaNode,
  imageAlt,
  align = "center",
}: Props) {
  const imgPath = path.join(process.cwd(), "public", "figma", image);
  const hasImg = existsSync(imgPath);

  return (
    <section
      aria-labelledby="detail-hero-heading"
      className="w-full pt-[96px]"
      style={{ backgroundColor: "#f8f6ef" }}
    >
      <div
        className={`mx-auto flex w-full max-w-[1440px] flex-col gap-[40px] px-5 py-[48px] sm:px-8 lg:flex-row lg:gap-[64px] lg:px-[96px] ${
          align === "center" ? "lg:items-center" : "lg:items-start"
        }`}
      >
        {/* Left col 252:xxxx — w-592, gap-24, items-start, justify-center */}
        <div className="flex w-full flex-col items-start justify-center gap-[24px] lg:w-[592px] lg:shrink-0">
          {/* Eyebrow row — gap-16 */}
          <div className="flex w-full items-center gap-[16px]">
            <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
            <span
              className="font-mono uppercase text-[#10110d]"
              style={{ fontSize: 14, lineHeight: 1.5 }}
            >
              {eyebrow}
            </span>
          </div>

          {/* Heading — Nunito ExtraBold 48/1.14, flex wrap with gap-x-16 for word breaks */}
          <h1
            id="detail-hero-heading"
            className="w-full font-sans font-extrabold"
            style={{ fontSize: 48, lineHeight: 1.14, letterSpacing: "-0.015em" }}
          >
            {heading.map((part, i) => (
              <span key={i} style={{ color: part.accent ? "#da7539" : "#191f2e" }}>
                {part.text}
              </span>
            ))}
          </h1>

          {/* Body — Nunito Regular 16/1.5 #191f2e, one or multiple paragraphs */}
          {paragraphs.map((p, i) => (
            <p
              key={i}
              className="w-full font-sans text-[#191f2e]"
              style={{ fontSize: 16, lineHeight: 1.5 }}
            >
              {p}
            </p>
          ))}

          {/* Button — Black pill, h-48 (or h-40 for Contact) */}
          <Link
            href={cta.href}
            className={`inline-flex items-center justify-center gap-[12px] rounded-[4px] bg-[#10110d] transition-colors duration-200 hover:bg-black ${
              ctaSmall ? "h-[40px] px-[16px] py-[6px]" : "h-[48px] px-[24px] py-[12px]"
            }`}
          >
            <span
              className="font-sans font-medium text-white"
              style={{
                fontSize: ctaSmall ? 16 : 18,
                lineHeight: 1.25,
              }}
            >
              {cta.label}
            </span>
            <ArrowRight24 light />
          </Link>
        </div>

        {/* Right image — flex-1, h-360, rounded-12 */}
        <div
          className="relative w-full overflow-hidden rounded-[12px] lg:flex-1"
          style={{ height: 360 }}
        >
          {hasImg ? (
            <Image
              src={`/figma/${image}`}
              alt={imageAlt ?? ""}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority={false}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-canvas-soft text-[10px] uppercase tracking-[0.22em] text-ink-mute">
              /public/figma/{image}
              {imageFigmaNode && <span className="ml-2 text-accent">· {imageFigmaNode}</span>}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
