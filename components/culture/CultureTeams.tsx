/**
 * /culture — "Operating teams built around platforms and outcomes." — Figma 252:1989.
 *
 * Section: bg #f8f6ef, px-[96px] py-[64px], gap-24 flex-col items-start
 * Header (w-1248): eyebrow "TEAMS" + H2 36/1.25 + body 16/1.5 Light #656a77
 * Hairline
 * Full-width image (aspect 1915/821, rounded-12) — culture-team-strip.png · 252:1998
 * Teams row (gap-24, h-226, w-1248): 4 flex-1 cards with vertical hairlines
 *   Each card (gap-24 col items-start, rounded-16):
 *     - mono number 14 "01"…"04"
 *     - title 24 ExtraBold #191f2e
 *     - body 14 #656a77
 *   Teams: Founder's Office, Agentic AI and Decision Systems, Product / Tech / Growth / Merchant Ops, Content / Design / Brand
 */

import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";

interface Team {
  num: string;
  title: string;
  body: string;
}

const TEAMS: Team[] = [
  {
    num: "01",
    title: "Founder's Office",
    body: "Drives strategic initiatives across growth, GTM, product, partnerships, new bets, and cross functional execution, with AI automation embedded.",
  },
  {
    num: "02",
    title: "Agentic AI and Decision Systems",
    body: "Builds agentic workflows that automate research, SEO intelligence, campaign planning, content operations, performance reporting, forecasting, and execution orchestration.",
  },
  {
    num: "03",
    title: "Product, Tech, Growth, and Merchant Ops",
    body: "Runs consumer platforms, partner integrations, campaign delivery, merchant growth operations, SEO systems, and AI assisted product experimentation.",
  },
  {
    num: "04",
    title: "Content, Design, and Brand",
    body: "Translates platform strategy into user experiences, campaign assets, editorial systems, and brand surfaces that scale.",
  },
];

function VLine() {
  return <span aria-hidden="true" className="hidden self-stretch w-px bg-[#e5e2dc] lg:block" />;
}

export function CultureTeams() {
  const imgPath = path.join(process.cwd(), "public", "figma", "culture-team-strip.png");
  const hasImg = existsSync(imgPath);

  return (
    <section
      aria-labelledby="culture-teams-heading"
      className="w-full"
      style={{ backgroundColor: "#f8f6ef" }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[24px] px-5 py-[64px] sm:px-8 lg:px-[96px]">
        {/* Header */}
        <div className="flex w-full flex-col items-start justify-end gap-[6px]">
          <div className="flex w-full flex-col items-start gap-[6px]">
            <div className="flex items-center gap-[6px]">
              <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
              <span className="font-mono uppercase text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>
                TEAMS
              </span>
            </div>
            <h2
              id="culture-teams-heading"
              className="w-full font-sans font-extrabold text-[#191f2e]"
              style={{ fontSize: 36, lineHeight: 1.25, letterSpacing: "-0.01em" }}
            >
              Operating teams built around platforms and outcomes.
            </h2>
          </div>
          <p className="w-full font-sans font-light text-[#656a77]" style={{ fontSize: 16, lineHeight: 1.5 }}>
            The company was built on a simple operating belief: if the work is useful, it compounds. That belief shows up in how we build platforms, how we run partnerships, how we use AI, how we review performance, and how we hire.
          </p>
        </div>

        <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />

        {/* Full-width image — aspect 1915/821 ≈ 2.333 */}
        <div className="relative w-full overflow-hidden rounded-[12px]" style={{ aspectRatio: "1915 / 821" }}>
          {hasImg ? (
            <Image
              src="/figma/culture-team-strip.png"
              alt="Operating teams at Inspirelabs"
              fill
              sizes="(max-width: 1440px) 100vw, 1248px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-canvas-soft text-[10px] uppercase tracking-[0.22em] text-ink-mute">
              /public/figma/culture-team-strip.png · 252:1998
            </div>
          )}
        </div>

        {/* Teams row */}
        <div className="flex w-full flex-col items-stretch gap-[24px] lg:flex-row lg:items-stretch" style={{ minHeight: 226 }}>
          {TEAMS.map((t, i) => (
            <div key={t.title} className="contents lg:flex lg:flex-1 lg:items-stretch">
              <div className="flex flex-1 flex-col items-start gap-[24px] self-stretch rounded-[16px]">
                <p className="font-mono uppercase text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>
                  {t.num}
                </p>
                <div className="flex w-full flex-col items-start gap-[4px]">
                  <h3 className="w-full font-sans font-extrabold text-[#191f2e]" style={{ fontSize: 24, lineHeight: 1.5 }}>
                    {t.title}
                  </h3>
                  <p className="w-full font-sans text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>
                    {t.body}
                  </p>
                </div>
              </div>
              {i < TEAMS.length - 1 && <VLine />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
