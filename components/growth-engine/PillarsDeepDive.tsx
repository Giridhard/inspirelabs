/**
 * Pillar deep-dive section — strict replication of Figma 252:3423, 252:3494, 252:3565, 252:3636.
 *
 * Each pillar section: bg-white, px-[96px] py-[64px], flex-col gap-[16px] items-start
 *
 * Header block (gap-6): eyebrow "THE FOUR PILLARS" + heading "Four compounding layers of brand growth." 36/1.25
 * Hairline
 * Tab nav (gap-36): 4 pillar tabs — active orange ExtraBold, inactive gray pip + ink Regular
 * Hairline
 * Main row (gap-64 items-start, w-full, rounded-16):
 *   Left col (flex-1, gap-36):
 *     - Number "01" mono 14 ink
 *     - Title 24 ExtraBold #191f2e
 *     - Body 14 Regular #191f2e
 *     - "Show up where..." Nunito ExtraBold 16 #191f2e
 *     - Outcomes block: "Outcomes" mono header + 5 bullet rows with hairlines between
 *     - "Powered by" block: header + tag row with #orange + name
 *   Right image (flex-1 aspect 1/1 rounded-12)
 */

import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";
import { PILLARS, type PillarDeepDiveData } from "@/data/growth-detail";

function SinglePillar({ pillar }: { pillar: PillarDeepDiveData }) {
  const imgPath = path.join(process.cwd(), "public", "figma", pillar.image);
  const hasImg = existsSync(imgPath);

  return (
    <section
      id={`pillar-${pillar.slug}`}
      aria-labelledby={`pillar-${pillar.slug}-heading`}
      className="w-full bg-white"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[16px] px-5 py-[64px] sm:px-8 lg:px-[96px]">
        {/* Header — eyebrow + heading */}
        <div className="flex w-full flex-col items-start gap-[6px]">
          <div className="flex items-center gap-[6px]">
            <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
            <span
              className="font-mono uppercase text-[#656a77]"
              style={{ fontSize: 14, lineHeight: 1.5 }}
            >
              THE FOUR PILLARS
            </span>
          </div>
          <h2
            className="w-full font-sans font-extrabold text-[#10110d]"
            style={{ fontSize: 36, lineHeight: 1.25, letterSpacing: "-0.01em" }}
          >
            Four compounding layers of brand growth.
          </h2>
        </div>

        <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />

        {/* Tab nav — 4 pillars, active is current */}
        <div className="flex w-full flex-wrap items-start gap-[36px]">
          {PILLARS.map((p) => {
            const isActive = p.slug === pillar.slug;
            return (
              <a key={p.slug} href={`#pillar-${p.slug}`} className="flex items-center gap-[8px] rounded-[8px]">
                <span
                  className="block h-[8px] w-[8px]"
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
                  {p.title}
                </span>
              </a>
            );
          })}
        </div>

        <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />

        {/* Main row — gap-64, items-start, rounded-16 */}
        <div className="flex w-full flex-col items-start gap-[40px] rounded-[16px] lg:flex-row lg:gap-[64px]">
          {/* Left col — flex-1, gap-36 */}
          <div className="flex flex-1 flex-col items-start gap-[36px]">
            {/* Title block — gap-12 */}
            <div className="flex w-full flex-col items-start gap-[12px]">
              <div className="flex h-[21px] w-full items-center">
                <span
                  className="font-mono uppercase text-[#10110d]"
                  style={{ fontSize: 14, lineHeight: 1.5 }}
                >
                  {pillar.index}
                </span>
              </div>
              <h3
                id={`pillar-${pillar.slug}-heading`}
                className="w-full font-sans font-extrabold text-[#191f2e]"
                style={{ fontSize: 24, lineHeight: 1.25 }}
              >
                {pillar.title}
              </h3>
              <p
                className="w-full font-sans text-[#191f2e]"
                style={{ fontSize: 14, lineHeight: 1.5 }}
              >
                {pillar.body}
              </p>
            </div>

            {/* Outcomes block — gap-16 */}
            <div className="flex w-full flex-col items-start gap-[16px]">
              <p
                className="font-sans font-extrabold text-[#191f2e]"
                style={{ fontSize: 16, lineHeight: 1.25 }}
              >
                {pillar.outcomeHeading}
              </p>

              {/* Outcomes container — gap-24 */}
              <div className="flex w-full flex-col items-start gap-[24px]">
                <div className="flex w-full flex-col items-start gap-[24px]">
                  <div className="flex h-[21px] w-full items-center">
                    <span
                      className="font-mono uppercase text-[#10110d]"
                      style={{ fontSize: 14, lineHeight: 1.5 }}
                    >
                      Outcomes
                    </span>
                  </div>
                  <ul className="flex w-full flex-col items-start gap-[12px]">
                    {pillar.outcomes.map((o, i) => (
                      <li key={o} className="w-full">
                        <div className="flex w-full items-start gap-[4px]">
                          <span
                            className="font-mono font-extrabold uppercase text-[#da7539]"
                            style={{ fontSize: 14, lineHeight: 1.5 }}
                          >
                            /
                          </span>
                          <span
                            className="flex-1 font-mono uppercase text-[#656a77]"
                            style={{ fontSize: 14, lineHeight: 1.5 }}
                          >
                            {o}
                          </span>
                        </div>
                        {i < pillar.outcomes.length - 1 && (
                          <div className="mt-[12px] h-px w-full bg-[#e5e2dc]" aria-hidden="true" />
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Powered by — gap-16 */}
                <div className="flex w-full flex-col items-start gap-[16px]">
                  <div className="flex h-[21px] w-full items-center">
                    <span
                      className="font-mono uppercase text-[#10110d]"
                      style={{ fontSize: 14, lineHeight: 1.5 }}
                    >
                      Powered by
                    </span>
                  </div>
                  <div className="flex flex-wrap items-start gap-[16px]">
                    {pillar.poweredBy.map((p) => (
                      <span key={p} className="flex items-start gap-[4px]">
                        <span
                          className="font-mono font-extrabold uppercase text-[#da7539]"
                          style={{ fontSize: 14, lineHeight: 1.5 }}
                        >
                          #
                        </span>
                        <span
                          className="font-mono uppercase text-[#656a77]"
                          style={{ fontSize: 14, lineHeight: 1.5 }}
                        >
                          {p}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right image — flex-1, aspect-square, rounded-12 */}
          <div className="relative w-full overflow-hidden rounded-[12px] lg:flex-1" style={{ aspectRatio: "1/1" }}>
            {hasImg ? (
              <Image
                src={`/figma/${pillar.image}`}
                alt={`${pillar.title} pillar visualised`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority={false}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-canvas-soft text-[10px] uppercase tracking-[0.22em] text-ink-mute">
                /public/figma/{pillar.image}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function PillarsDeepDive() {
  return (
    <>
      {PILLARS.map((p) => (
        <SinglePillar key={p.slug} pillar={p} />
      ))}
    </>
  );
}
