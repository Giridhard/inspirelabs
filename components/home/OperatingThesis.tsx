/**
 * OperatingThesis — strict replication of Figma 252:447.
 *
 * Section frame: bg white, px-[96px] py-[48px], flex flex-col gap-[48px] items-end justify-center
 *
 * Stats row 252:448 (gap-24, w-full, 4 equal flex columns gap-12):
 *   Each col: eyebrow (JetBrains Mono 14/1.5 #656a77 uppercase) + value row (gap-8 Nunito ExtraBold 20 leading-none)
 *   Value row uses #191f2e for number, #da7539 for accent word.
 *
 * Hairline 252:471 (full-width 0.5px line)
 *
 * Image + Thesis row 252:472 (gap-64 items-center w-full):
 *   Image 252:473: flex-1 h-[423px] OPACITY 0.64 ROUNDED-16, cover
 *   Text 252:474: flex-1 flex-col gap-24 items-start
 *     - Eyebrow 252:476: gap-6 (NOT 16) — pip 8x8 #da7539 + JetBrains 14 #656a77 (gray!) uppercase "THESIS"
 *     - Heading 252:480: Nunito ExtraBold 36/1.25 #10110d
 *     - Para 252:481: Nunito Regular 14/1.5 #656a77 (gray!)
 *     - Para 252:482: same
 *     - Mono footer 252:483: gap-10 items-center justify-end (right-aligned!)
 *         "/" JetBrains ExtraBold 14 #da7539 + text JetBrains Regular 14 #656a77 uppercase
 */

import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";

const STATS = [
  { label: "EST", value: "2013", accent: "Hyderabad" },
  { label: "Structure", value: "Operating Company" },
  { label: "Capital", value: "Bootstrapped" },
  { label: "Profit", value: "12 yrs", accent: "Consecutive" },
];

const PARAS = [
  "Inspirelabs owns and operates platforms that users visit, merchants activate, creators distribute through, and brands grow on. The operating company underneath those surfaces handles product, engineering, partner operations, search, content, analytics, rewards, and AI led workflows.",
  "That is the difference between selling a marketing dashboard and running the infrastructure where brand growth actually happens.",
];

export function OperatingThesis() {
  const imgPath = path.join(process.cwd(), "public", "figma", "op-thesis.png");
  const hasImg = existsSync(imgPath);

  return (
    <section
      aria-labelledby="thesis-heading"
      // Section frame 252:447: bg white, px-96 py-48, gap-48 between blocks, items-end (right-align overall stack)
      // Padding goes on the outer wrapper; inner uses container-like centering
      className="w-full bg-white"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-end justify-center gap-[48px] px-5 py-[48px] sm:px-8 lg:px-[96px]">
        {/* ───── STATS ROW 252:448 — gap-24, 4 equal cols ───── */}
        <div className="flex w-full flex-col gap-[24px] sm:flex-row sm:items-center">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="flex flex-1 flex-col items-start justify-center gap-[12px]"
            >
              <span
                className="font-mono uppercase text-[#656a77]"
                style={{ fontSize: 14, lineHeight: 1.5 }}
              >
                {s.label}
              </span>
              <div
                className="flex items-center gap-[8px] font-sans font-extrabold text-[#191f2e]"
                style={{ fontSize: 20, lineHeight: 1 }}
              >
                <span>{s.value}</span>
                {s.accent && <span className="text-[#da7539]">{s.accent}</span>}
              </div>
            </div>
          ))}
        </div>

        {/* ───── HAIRLINE 252:471 ───── */}
        <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />

        {/* ───── IMAGE + THESIS ROW 252:472 — gap-64 items-center ───── */}
        <div className="flex w-full flex-col items-center gap-[40px] lg:flex-row lg:gap-[64px]">
          {/* Image 252:473 — flex-1, h-423, opacity 0.64, rounded-16 */}
          <div
            className="relative h-[280px] w-full overflow-hidden rounded-[16px] lg:h-[423px] lg:flex-1"
            style={{ opacity: 0.64 }}
            aria-hidden="true"
          >
            {hasImg ? (
              <Image
                src="/figma/op-thesis.png"
                alt=""
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
                priority={false}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-canvas-soft text-[10px] uppercase tracking-[0.22em] text-ink-mute">
                /public/figma/op-thesis.png
              </div>
            )}
          </div>

          {/* Text 252:474 — flex-1, flex-col, gap-24 items-start */}
          <div className="flex w-full flex-col items-start gap-[24px] lg:flex-1">
            {/* Eyebrow 252:476 — gap-6 (NOT 16), gray text */}
            <div className="flex items-center gap-[6px]">
              <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
              <span
                className="font-mono uppercase text-[#656a77]"
                style={{ fontSize: 14, lineHeight: 1.5 }}
              >
                THESIS
              </span>
            </div>

            {/* Heading 252:480 — Nunito ExtraBold 36/1.25 #10110d */}
            <h2
              id="thesis-heading"
              className="w-full font-sans font-extrabold text-[#10110d]"
              style={{ fontSize: 36, lineHeight: 1.25, letterSpacing: "-0.01em" }}
            >
              Most martech companies sell tools. We run the surfaces.
            </h2>

            {/* Paragraphs 252:481, 252:482 — Nunito Regular 14/1.5 #656a77 */}
            {PARAS.map((p, i) => (
              <p
                key={i}
                className="w-full font-sans text-[#656a77]"
                style={{ fontSize: 14, lineHeight: 1.5 }}
              >
                {p}
              </p>
            ))}

            {/* Mono footer 252:483 — gap-10 items-center justify-end (RIGHT-aligned) */}
            <div className="flex w-full items-center justify-end gap-[10px]">
              <span
                className="font-mono uppercase text-[#da7539]"
                style={{ fontSize: 14, lineHeight: 1.5, fontWeight: 800 }}
              >
                /
              </span>
              <span
                className="font-mono uppercase text-[#656a77]"
                style={{ fontSize: 14, lineHeight: 1.5 }}
              >
                Tools are rented. Surfaces compound.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
