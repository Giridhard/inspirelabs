/**
 * /about — "Founder led. Operator built." — Figma 252:3230.
 *
 * Section: bg #f9f2ec, px-[96px] py-[64px], items-start
 * Row (gap-64 items-start w-full):
 *   Left image (w-400, self-stretch, rounded-12, image 252:3232 = about-founder.png)
 *   Right (flex-1, gap-36, items-start):
 *     Eyebrow "FOUNDER NOTE" gap-6
 *     Block (gap-24): heading 48/1.14 "Founder led. Operator built." ("Founder" orange)
 *       + body Nunito Regular 16/1.5 #656a77
 *       + bullet list (Nunito Regular 24/1.5 #191f2e): Founder, Inspirelabs / 3X Entrepreneur / Harvard and ISB Alumnus / Ex Microsoft, Infosys, eBay
 *     Signature block (gap-6): "Ashok Reddy" 24 ExtraBold #191f2e + mono title 14 #656a77
 *     Black pill "Read the Founder Letter" h-40 px-16 py-6
 */

import Image from "next/image";
import Link from "next/link";
import { existsSync } from "node:fs";
import path from "node:path";

const BIO = [
  "Founder, Inspirelabs",
  "3X Entrepreneur",
  "Harvard and ISB Alumnus",
  "Ex Microsoft, Infosys, eBay",
];

function ArrowRight24() {
  return (
    <svg width="24" height="9" viewBox="0 0 24 9" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M0 4.5H22M22 4.5L18 0.5M22 4.5L18 8.5" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="square" />
    </svg>
  );
}

export function AboutFounder() {
  const imgPath = path.join(process.cwd(), "public", "figma", "about-founder.png");
  const hasImg = existsSync(imgPath);

  return (
    <section
      aria-labelledby="about-founder-heading"
      className="w-full"
      style={{ backgroundColor: "#f9f2ec" }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start px-5 py-[64px] sm:px-8 lg:px-[96px]">
        <div className="flex w-full flex-col items-start gap-[40px] lg:flex-row lg:gap-[64px]">
          {/* Left image — w-400, self-stretch, rounded-12 */}
          <div className="relative w-full overflow-hidden rounded-[12px] lg:w-[400px] lg:shrink-0 lg:self-stretch" style={{ minHeight: 480 }}>
            {hasImg ? (
              <Image src="/figma/about-founder.png" alt="Ashok Reddy — Founder & CEO" fill sizes="(max-width: 1024px) 100vw, 400px" className="object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-canvas-soft text-[10px] uppercase tracking-[0.22em] text-ink-mute">
                /public/figma/about-founder.png · 252:3232
              </div>
            )}
          </div>

          {/* Right — flex-1, gap-36 */}
          <div className="flex flex-1 flex-col items-start gap-[36px]">
            <div className="flex items-center gap-[6px]">
              <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
              <span className="font-mono uppercase text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>FOUNDER NOTE</span>
            </div>

            <div className="flex w-full flex-col items-start gap-[24px]">
              <h2 id="about-founder-heading" className="w-full font-sans font-extrabold" style={{ fontSize: 48, lineHeight: 1.14, letterSpacing: "-0.015em" }}>
                <span className="text-[#da7539]">Founder</span>
                <span className="text-[#191f2e]"> led. Operator built.</span>
              </h2>
              <p className="w-full font-sans text-[#656a77]" style={{ fontSize: 16, lineHeight: 1.5 }}>
                Ashok Reddy leads the company vision, platform architecture, and AI native operating model at Inspirelabs. His focus is on building useful platforms, strengthening the operating company, and preparing Inspirelabs for its next institutional chapter.
              </p>
              <div className="w-full font-sans text-[#191f2e]" style={{ fontSize: 24, lineHeight: 1.5 }}>
                {BIO.map((b) => (
                  <p key={b} className="font-normal">{b}</p>
                ))}
              </div>
            </div>

            <div className="flex w-full flex-col items-start gap-[6px]">
              <p className="w-full font-sans font-extrabold text-[#191f2e]" style={{ fontSize: 24, lineHeight: 1.5 }}>Ashok Reddy</p>
              <p className="font-mono uppercase text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>Founder &amp; CEO, Inspirelabs Solutions Ltd.</p>
            </div>

            <Link
              href="/founder-letter"
              className="inline-flex h-[40px] items-center justify-center gap-[12px] rounded-[4px] bg-[#10110d] px-[16px] py-[6px] transition-colors duration-200 hover:bg-black"
            >
              <span style={{ fontSize: 16, lineHeight: 1.25 }} className="font-sans text-white">Read the Founder Letter</span>
              <ArrowRight24 />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
