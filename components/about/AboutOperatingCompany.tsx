/**
 * /about — "Built as an operating company, not a collection of products" — Figma 252:3128.
 *
 * Section: bg-white, px-[96px] py-[64px], items-start justify-center
 * Row (gap-64 items-center w-full):
 *   Left image (flex-1, h-424, rounded-12, image 252:3130)
 *   Right text (flex-1, gap-24, items-start, pr-24, rounded-16):
 *     Eyebrow "THE FOUR PILLARS" gap-6 pip + mono 14 #656a77
 *     Heading: Nunito ExtraBold 36/1.25 #10110d
 *     Body: Nunito Regular 14/1.5 #656a77
 */

import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";

export function AboutOperatingCompany() {
  const imgPath = path.join(process.cwd(), "public", "figma", "about-thesis-image.png");
  const hasImg = existsSync(imgPath);

  return (
    <section aria-labelledby="about-operating-heading" className="w-full bg-white">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-center px-5 py-[64px] sm:px-8 lg:px-[96px]">
        <div className="flex w-full flex-col items-center gap-[40px] lg:flex-row lg:gap-[64px]">
          <div className="relative w-full overflow-hidden rounded-[12px] lg:flex-1" style={{ height: 424 }}>
            {hasImg ? (
              <Image src="/figma/about-thesis-image.png" alt="Built as an operating company" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-canvas-soft text-[10px] uppercase tracking-[0.22em] text-ink-mute">
                /public/figma/about-thesis-image.png · 252:3130
              </div>
            )}
          </div>
          <div className="flex w-full flex-col items-start gap-[24px] rounded-[16px] lg:flex-1 lg:pr-[24px]">
            <div className="flex items-center gap-[6px]">
              <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
              <span className="font-mono uppercase text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>THE FOUR PILLARS</span>
            </div>
            <h2 id="about-operating-heading" className="w-full font-sans font-extrabold text-[#10110d]" style={{ fontSize: 36, lineHeight: 1.25, letterSpacing: "-0.01em" }}>
              Built as an operating company, not a collection of products.
            </h2>
            <p className="w-full font-sans text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>
              Inspirelabs started with a clear bias toward building useful consumer and merchant platforms. Over time, that work expanded from deals and discovery into rewards, creator commerce, search intelligence, AI led workflows, and new finance led opportunities. The company remains bootstrapped, profitable, and built from Hyderabad. Its operating model is simple: build the platform, run the surface, own the outcome, and keep improving.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
