/**
 * OperatingStandard — strict replication of Figma 252:917.
 *
 * Section 252:917: bg #faf5f1, px-[96px] py-[64px], gap-[24px] flex-col items-start
 *
 * Header row 252:918 (gap-64 items-end):
 *   Left col flex-1, gap-12 items-start
 *     Eyebrow (gap-6, pip + "OPERATING STANDARD" mono 14 #656a77)
 *     Heading 252:924 Nunito ExtraBold 36/1.14:
 *       "Built in-house. " — #da7539
 *       "Run end to end. Measured against outcomes." — #191f2e
 *   Right col flex-1: body Nunito Regular 16/1.5 #656a77
 *
 * Hairline
 *
 * Hero image 252:927: aspect 1915/821 FULL-BLEED (no rounded corners)
 *
 * 4-pillar grid 252:928 — 2 rows of 2 cells, vertical hairlines between cells, horizontal hairline between rows:
 *   Each cell: flex-1, h-[134px], p-[24px], rounded-[6px]
 *     Title Nunito ExtraBold 20px — ONLY "Built in-house" is #da7539, others #191f2e
 *     Body Nunito Regular 16/1.5 #656a77
 */

import Image from "next/image";

interface Cell {
  title: string;
  accent: boolean;
  body: string;
}

const CELLS: Cell[] = [
  {
    title: "Built in-house",
    accent: true,
    body: "Product, engineering, content, search, analytics, and AI are all internal teams building for the long term, not contracted for short cycles.",
  },
  {
    title: "Full funnel",
    accent: false,
    body: "From awareness to conversion, Inspirelabs operates platforms across the entire brand growth journey, not isolated touchpoints.",
  },
  {
    title: "Owned demand",
    accent: false,
    body: "Platforms generate their own traffic and user engagement. Brands access real demand, not rented impressions.",
  },
  {
    title: "Compounding",
    accent: false,
    body: "Every surface, partnership, and data loop feeds back into the system, making the whole stronger over time.",
  },
];

function CellBlock({ cell }: { cell: Cell }) {
  return (
    <div className="flex h-[134px] flex-1 items-start rounded-[6px] p-[24px]">
      <div className="flex w-full flex-col items-start gap-[8px]">
        <h3
          className="w-full font-sans font-extrabold"
          style={{ fontSize: 20, lineHeight: 1.5, color: cell.accent ? "#da7539" : "#191f2e" }}
        >
          {cell.title}
        </h3>
        <p
          className="w-full font-sans text-[#656a77]"
          style={{ fontSize: 16, lineHeight: 1.5 }}
        >
          {cell.body}
        </p>
      </div>
    </div>
  );
}

function VLine() {
  return <span aria-hidden="true" className="hidden self-stretch w-px bg-[#e5e2dc] lg:block" />;
}

export function OperatingStandard() {
  const [a, b, c, d] = CELLS;
  return (
    <section
      aria-labelledby="standard-heading"
      className="w-full"
      style={{ backgroundColor: "#faf5f1" }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[24px] px-5 py-[64px] sm:px-8 lg:px-[96px]">
        {/* ───── HEADER 252:918 — gap-64 items-end ───── */}
        <div className="flex w-full flex-col gap-[40px] lg:flex-row lg:items-end lg:gap-[64px]">
          <div className="flex flex-1 flex-col items-start gap-[12px]">
            <div className="flex items-center gap-[6px]">
              <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
              <span
                className="font-mono uppercase text-[#656a77]"
                style={{ fontSize: 14, lineHeight: 1.5 }}
              >
                OPERATING STANDARD
              </span>
            </div>
            <h2
              id="standard-heading"
              className="w-full font-sans font-extrabold"
              style={{ fontSize: 36, lineHeight: 1.14, letterSpacing: "-0.01em" }}
            >
              <span className="text-[#da7539]">Built in-house. </span>
              <span className="text-[#191f2e]">Run end to end. Measured against outcomes.</span>
            </h2>
          </div>
          <p
            className="flex-1 font-sans text-[#656a77]"
            style={{ fontSize: 16, lineHeight: 1.5 }}
          >
            Inspirelabs does not outsource its core. Product, engineering, content, search, analytics, partnerships, and AI workflows are built and operated in-house. Every surface, every integration, and every automation is owned end to end.
          </p>
        </div>

        {/* ───── HAIRLINE 252:926 ───── */}
        <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />

        {/* ───── HERO IMAGE 252:927 — aspect 1915/821, FULL-BLEED ───── */}
        <div className="relative w-full overflow-hidden" style={{ aspectRatio: "1915/821" }}>
          <Image
            src="/figma/operating-standard.png"
            alt="Inspirelabs operating company — team running platforms end to end"
            fill
            sizes="(max-width: 1440px) 100vw, 1248px"
            className="object-cover"
            priority={false}
          />
        </div>

        {/* ───── 4-PILLAR GRID 252:928 — 2 rows × 2 cells with hairlines ───── */}
        <div className="flex w-full flex-col items-start">
          {/* Row 1 — Built in-house | Full funnel */}
          <div className="flex w-full flex-col items-stretch lg:flex-row lg:items-center">
            <CellBlock cell={a} />
            <VLine />
            <CellBlock cell={b} />
          </div>
          {/* Horizontal hairline between rows */}
          <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />
          {/* Row 2 — Owned demand | Compounding */}
          <div className="flex w-full flex-col items-stretch lg:flex-row lg:items-start">
            <CellBlock cell={c} />
            <VLine />
            <CellBlock cell={d} />
          </div>
        </div>
      </div>
    </section>
  );
}
