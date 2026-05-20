/**
 * AI Layer Agentic Workflows — strict replication of Figma 252:4196.
 *
 * Section: px-[96px] py-[64px], gap-24 flex-col items-start
 *
 * Header row 252:4197 (w-1248, gap-48 items-end):
 *   Left col (flex-1, gap-6): eyebrow "AGENTIC WORKFLOWS" + heading "AI native, not AI washed." 36/1.25 #191f2e
 *   Right body (flex-1): Nunito 16/1.5 #656a77
 *
 * Hairline
 *
 * Cards container 252:4205 (flex-col items-start):
 *   Row 1 252:4206 (w-1248, items-start): 3 equal flex-1 cards + vertical hairlines between
 *   Hairline
 *   Row 2 252:4231 (w-1248, items-start): 2 fixed w-416 cards + vertical hairline
 *
 * Each card: p-24, rounded-16, gap-6 flex-col items-start
 *   Icon row (gap-10 items-center): 24x24 icon + title 24 ExtraBold #191f2e
 *   Body 16 Regular #656a77
 */

import { Workflow, UserCheck, Layers, Activity, RefreshCcw } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface Principle {
  icon: LucideIcon;
  title: string;
  body: string;
}

const ROW_1: Principle[] = [
  {
    icon: Workflow,
    title: "Commercially grounded",
    body: "Every AI workflow is tied to a commercial outcome. If it does not improve discovery, campaigns, reporting, forecasting, or execution, it does not ship.",
  },
  {
    icon: UserCheck,
    title: "Human accountable",
    body: "AI assists decisions. Humans own them. Every automated workflow has a human checkpoint, a review layer, and accountability for the output.",
  },
  {
    icon: Layers,
    title: "Workflow first",
    body: "AI is embedded in workflows, not bolted onto interfaces. The value is in automating the process, not in adding a chat window.",
  },
];

const ROW_2: Principle[] = [
  {
    icon: Activity,
    title: "Signal connected",
    body: "AI workflows are connected to live data: search signals, campaign performance, merchant activity, competitor movement, and user behavior.",
  },
  {
    icon: RefreshCcw,
    title: "Built to compound",
    body: "Each execution loop generates data that improves the next cycle. The system gets sharper with use, not just bigger.",
  },
];

function Card({ p, fixed }: { p: Principle; fixed?: boolean }) {
  const Icon = p.icon;
  return (
    <div className={`flex flex-col items-start rounded-[16px] p-[24px] ${fixed ? "lg:w-[416px] lg:shrink-0" : "flex-1"}`}>
      <div className="flex w-full flex-col items-start gap-[6px]">
        <div className="flex w-full items-center justify-center gap-[10px]">
          <Icon className="h-[24px] w-[24px] shrink-0 text-[#191f2e]" strokeWidth={1.5} />
          <h3 className="flex-1 font-sans font-extrabold text-[#191f2e]" style={{ fontSize: 24, lineHeight: 1.5 }}>
            {p.title}
          </h3>
        </div>
        <p className="w-full font-sans text-[#656a77]" style={{ fontSize: 16, lineHeight: 1.5 }}>
          {p.body}
        </p>
      </div>
    </div>
  );
}

function VLine() {
  return <span aria-hidden="true" className="hidden self-stretch w-px bg-[#e5e2dc] lg:block" />;
}

export function AIPrinciples() {
  return (
    <section aria-labelledby="ai-principles-heading" className="w-full">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[24px] px-5 py-[64px] sm:px-8 lg:px-[96px]">
        {/* Header row */}
        <div className="flex w-full flex-col gap-[24px] lg:flex-row lg:items-end lg:gap-[48px]">
          <div className="flex flex-1 flex-col items-start gap-[6px]">
            <div className="flex items-center gap-[6px]">
              <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
              <span className="font-mono uppercase text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>
                AGENTIC WORKFLOWS
              </span>
            </div>
            <h2
              id="ai-principles-heading"
              className="w-full font-sans font-extrabold text-[#191f2e]"
              style={{ fontSize: 36, lineHeight: 1.25, letterSpacing: "-0.01em" }}
            >
              AI native, not AI washed.
            </h2>
          </div>
          <p className="flex-1 font-sans text-[#656a77]" style={{ fontSize: 16, lineHeight: 1.5 }}>
            AI is already part of how Inspirelabs operates. It helps teams monitor market signals, structure execution, reduce manual follow-ups, and move from input to action faster. The standard is simple: if a workflow does not improve discovery, campaigns, reporting, forecasting, or decision quality, it does not ship.
          </p>
        </div>

        <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />

        <div className="flex w-full flex-col items-start">
          {/* Row 1 — 3 equal */}
          <div className="grid w-full grid-cols-1 items-stretch md:grid-cols-3 lg:flex lg:flex-row lg:items-start">
            {ROW_1.map((p, i) => (
              <div key={p.title} className="contents lg:flex lg:flex-1 lg:items-stretch">
                <Card p={p} />
                {i < ROW_1.length - 1 && <VLine />}
              </div>
            ))}
          </div>

          <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />

          {/* Row 2 — 2 fixed w-416 */}
          <div className="grid w-full grid-cols-1 items-stretch md:grid-cols-2 lg:flex lg:flex-row lg:items-start">
            {ROW_2.map((p, i) => (
              <div key={p.title} className="contents lg:flex lg:items-stretch">
                <Card p={p} fixed />
                {i < ROW_2.length - 1 && <VLine />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
