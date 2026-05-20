/**
 * AI Layer "Six execution loops" — strict replication of Figma 252:4034.
 *
 * Section: bg #faf5f1, px-[96px] py-[64px], gap-24 flex-col items-start
 *
 * Header (w-1248, gap-6, items-start justify-end):
 *   Eyebrow "AGENTIC WORKFLOWS" + heading "Six execution loops that run across the company." 36/1.25 #191f2e
 *   Body Nunito 16/1.5 #656a77
 *
 * Hairline
 *
 * Image (h-500, full-width, rounded-12, image 252:4043)
 *
 * Grid (gap-24, 2 rows of h-274):
 *   Row 1 (w-1248, gap-24, items-start): 3 cells of w-384 + vertical hairlines between
 *   Hairline
 *   Row 2 (w-1248, gap-24, items-start): 3 cells of w-384 + vertical hairlines
 *
 * Each cell (w-384, gap-24, items-start):
 *   Number "0N" mono 14 #656b77
 *   Title 24 ExtraBold #191f2e
 *   Bullets list (gap-8): "/" orange + text mono 14 #656a77 + hairlines between
 */

import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";

interface Loop {
  index: string;
  title: string;
  bullets: string[];
}

const LOOPS: Loop[] = [
  {
    index: "01",
    title: "Research automation",
    bullets: ["Market scans", "Merchant research", "Category briefs", "Competitor snapshots", "Campaign inputs"],
  },
  {
    index: "02",
    title: "Campaign planning",
    bullets: ["Market scans", "Merchant research", "Category briefs", "Competitor snapshots", "Campaign inputs"],
  },
  {
    index: "03",
    title: "Content operations",
    bullets: ["Market scans", "Merchant research", "Category briefs", "Competitor snapshots", "Campaign inputs"],
  },
  {
    index: "04",
    title: "Campaign execution",
    bullets: ["Market scans", "Merchant research", "Category briefs", "Competitor snapshots", "Campaign inputs"],
  },
  {
    index: "05",
    title: "Reporting and forecasting",
    bullets: ["Market scans", "Merchant research", "Category briefs", "Competitor snapshots", "Campaign inputs"],
  },
  {
    index: "06",
    title: "Decision support",
    bullets: ["Market scans", "Merchant research", "Category briefs", "Competitor snapshots", "Campaign inputs"],
  },
];

function Cell({ loop }: { loop: Loop }) {
  return (
    <div className="flex w-full flex-col items-start gap-[24px] self-stretch lg:w-[384px] lg:shrink-0">
      <p className="font-mono uppercase text-[#656b77]" style={{ fontSize: 14, lineHeight: 1.5 }}>
        {loop.index}
      </p>
      <div className="flex w-full flex-col items-start">
        <p className="w-full font-sans font-extrabold text-[#191f2e]" style={{ fontSize: 24, lineHeight: 1.5 }}>
          {loop.title}
        </p>
      </div>
      <ul className="flex w-full flex-col items-start gap-[8px]">
        {loop.bullets.map((b, i) => (
          <li key={i} className="w-full">
            <div className="flex w-full items-center gap-[6px]">
              <span className="font-mono font-extrabold uppercase text-[#da7539]" style={{ fontSize: 14, lineHeight: 1.5 }}>/</span>
              <span className="font-mono uppercase text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>{b}</span>
            </div>
            {i < loop.bullets.length - 1 && <div className="mt-[8px] h-px w-full bg-[#e5e2dc]" aria-hidden="true" />}
          </li>
        ))}
      </ul>
    </div>
  );
}

function VLine() {
  return <span aria-hidden="true" className="hidden self-stretch w-px bg-[#e5e2dc] lg:block" />;
}

export function AILoopsGrid() {
  const row1 = LOOPS.slice(0, 3);
  const row2 = LOOPS.slice(3, 6);
  const imgPath = path.join(process.cwd(), "public", "figma", "ai-loops-viz.png");
  const hasImg = existsSync(imgPath);

  return (
    <section aria-labelledby="ai-loops-heading" className="w-full" style={{ backgroundColor: "#faf5f1" }}>
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[24px] px-5 py-[64px] sm:px-8 lg:px-[96px]">
        <div className="flex w-full flex-col items-start justify-end gap-[6px]">
          <div className="flex w-full flex-col items-start gap-[6px]">
            <div className="flex items-center gap-[6px]">
              <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
              <span className="font-mono uppercase text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>AGENTIC WORKFLOWS</span>
            </div>
            <h2 id="ai-loops-heading" className="w-full font-sans font-extrabold text-[#191f2e]" style={{ fontSize: 36, lineHeight: 1.25, letterSpacing: "-0.01em" }}>
              Six execution loops that run across the company.
            </h2>
          </div>
          <p className="w-full font-sans text-[#656a77]" style={{ fontSize: 16, lineHeight: 1.5 }}>
            This is the operating layer behind our teams today: AI-assisted workflows that reduce manual coordination, surface what needs attention, and help execution move faster across high-frequency work.
          </p>
        </div>

        <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />

        <div className="relative w-full overflow-hidden rounded-[12px]" style={{ height: 500 }}>
          {hasImg ? (
            <Image src="/figma/ai-loops-viz.png" alt="Six execution loops running across the company" fill sizes="(max-width: 1440px) 100vw, 1248px" className="object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-white text-[10px] uppercase tracking-[0.22em] text-ink-mute">
              /public/figma/ai-loops-viz.png · 252:4043
            </div>
          )}
        </div>

        <div className="flex w-full flex-col items-start gap-[24px]">
          <div className="grid w-full grid-cols-1 items-stretch gap-[24px] md:grid-cols-3 lg:flex lg:flex-row lg:items-start">
            {row1.map((l, i) => (
              <div key={l.index} className="contents lg:flex lg:items-stretch">
                <Cell loop={l} />
                {i < row1.length - 1 && <VLine />}
              </div>
            ))}
          </div>
          <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />
          <div className="grid w-full grid-cols-1 items-stretch gap-[24px] md:grid-cols-3 lg:flex lg:flex-row lg:items-start">
            {row2.map((l, i) => (
              <div key={l.index} className="contents lg:flex lg:items-stretch">
                <Cell loop={l} />
                {i < row2.length - 1 && <VLine />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
