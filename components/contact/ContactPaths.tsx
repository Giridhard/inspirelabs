/**
 * /contact — "Reach the right team directly." — Figma 252:2210.
 *
 * Section: bg-white, px-[96px] py-[64px], gap-24 flex-col items-start
 * Header row (gap-64 items-end, w-1248):
 *   Left flex-1: eyebrow "CONTACT PATHS" + H2 36/1.25 "Reach (orange) the right team directly."
 *   Right flex-1: body 16/1.5 #656a77
 * Hairline
 * Cards block (flex-col items-start w-full):
 *   Row 1 (w-1248): 3 flex-1 cards h-280 p-36 rounded-16 with vertical hairlines
 *     - 01 STRATEGIC CONVERSATIONS · pip #da7539 · CTA "Get Started"
 *     - 02 PARTNERSHIPS · pip #191f2e · CTA "Discuss a partnership"
 *     - 03 CAREERS · pip #aaadb4 · CTA "Explore careers"
 *   Hairline
 *   Row 2 (w-1248): 2 fixed w-416 cards h-280 p-36 rounded-16 with vertical hairline
 *     - 04 PRESS · pip #aaadb4 · CTA "Contact press team"
 *     - 05 INVESTOR BRIEFING — REMOVED PER SPEC (investors deprioritized)
 *
 * Each card top: row justify-between (pip+eyebrow left, ## right) + 20 ExtraBold body
 * Each card bottom: CTA row gap-12 items-center — 16 Medium #10110d + arrow 24
 */

import Link from "next/link";

interface Path {
  num: string;
  eyebrow: string;
  pipColor: string;
  body: string;
  cta: string;
  href: string;
}

const ROW_1: Path[] = [
  {
    num: "01",
    eyebrow: "STRATEGIC CONVERSATIONS",
    pipColor: "#da7539",
    body: "For institutional, partnership, and senior strategic conversations.",
    cta: "Get Started",
    href: "mailto:hello@inspirelabs.co?subject=Strategic%20Conversation",
  },
  {
    num: "02",
    eyebrow: "PARTNERSHIPS",
    pipColor: "#191f2e",
    body: "For brands, merchants, platforms, and ecosystem partners interested in working with Inspirelabs.",
    cta: "Discuss a partnership",
    href: "mailto:hello@inspirelabs.co?subject=Partnership%20Inquiry",
  },
  {
    num: "03",
    eyebrow: "CAREERS",
    pipColor: "#aaadb4",
    body: "For builders across product, engineering, growth, design, content, merchant operations, and AI systems.",
    cta: "Explore careers",
    href: "mailto:careers@inspirelabs.co",
  },
];

const ROW_2: Path[] = [
  {
    num: "04",
    eyebrow: "PRESS",
    pipColor: "#aaadb4",
    body: "For media, analyst, and brand resource requests.",
    cta: "Contact press team",
    href: "mailto:press@inspirelabs.co",
  },
];

function Arrow24({ color = "#10110d" }: { color?: string }) {
  return (
    <svg width="24" height="9" viewBox="0 0 24 9" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M0 4.5H22M22 4.5L18 0.5M22 4.5L18 8.5" stroke={color} strokeWidth="1" strokeLinecap="square" />
    </svg>
  );
}

function Card({ p }: { p: Path }) {
  return (
    <Link
      href={p.href}
      className="group flex h-[280px] flex-1 flex-col items-start justify-between rounded-[16px] p-[36px] transition-colors duration-200 hover:bg-white/40"
    >
      <div className="flex w-full flex-col items-start gap-[16px]">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center justify-center gap-[8px]">
            <span className="block h-[8px] w-[8px] shrink-0" style={{ backgroundColor: p.pipColor }} aria-hidden="true" />
            <span className="font-mono uppercase text-[#656b77]" style={{ fontSize: 14, lineHeight: 1.5 }}>
              {p.eyebrow}
            </span>
          </div>
          <span className="font-mono uppercase text-[#656b77]" style={{ fontSize: 14, lineHeight: 1.5 }}>
            {p.num}
          </span>
        </div>
        <p className="w-full font-sans font-extrabold text-[#191f2e]" style={{ fontSize: 20, lineHeight: 1.5 }}>
          {p.body}
        </p>
      </div>
      <div className="flex items-center gap-[12px]">
        <span className="font-sans font-medium text-[#10110d]" style={{ fontSize: 16, lineHeight: 1.5 }}>
          {p.cta}
        </span>
        <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
          <Arrow24 />
        </span>
      </div>
    </Link>
  );
}

function VLine() {
  return <span aria-hidden="true" className="hidden self-stretch w-px bg-[#e5e2dc] lg:block" />;
}

export function ContactPaths() {
  return (
    <section
      aria-labelledby="contact-paths-heading"
      className="w-full bg-white"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[24px] px-5 py-[64px] sm:px-8 lg:px-[96px]">
        {/* Header */}
        <div className="flex w-full flex-col items-start gap-[24px] lg:flex-row lg:items-end lg:gap-[64px]">
          <div className="flex flex-1 flex-col items-start gap-[6px]">
            <div className="flex items-center gap-[6px]">
              <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
              <span className="font-mono uppercase text-[#656a77]" style={{ fontSize: 14, lineHeight: 1.5 }}>
                CONTACT PATHS
              </span>
            </div>
            <h2
              id="contact-paths-heading"
              className="w-full font-sans font-extrabold text-[#191f2e]"
              style={{ fontSize: 36, lineHeight: 1.25, letterSpacing: "-0.01em" }}
            >
              <span className="text-[#da7539]">Reach</span>
              <span className="text-[#191f2e]"> the right team directly.</span>
            </h2>
          </div>
          <p className="flex-1 font-sans text-[#656a77]" style={{ fontSize: 16, lineHeight: 1.5 }}>
            Different conversations need different routes. Use the path that fits your interest, and the right Inspirelabs team will take it forward with the context it needs.
          </p>
        </div>

        <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />

        {/* Card grid */}
        <div className="flex w-full flex-col items-start">
          <div className="flex w-full flex-col items-stretch lg:flex-row lg:items-stretch">
            {ROW_1.map((p, i) => (
              <div key={p.num} className="contents lg:flex lg:flex-1 lg:items-stretch">
                <Card p={p} />
                {i < ROW_1.length - 1 && <VLine />}
              </div>
            ))}
          </div>
          <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />
          <div className="flex w-full flex-col items-stretch lg:flex-row lg:items-stretch">
            {ROW_2.map((p, i) => (
              <div key={p.num} className="contents lg:flex lg:items-stretch">
                <div className="lg:w-[416px] lg:shrink-0 flex-1 lg:flex-none flex">
                  <Card p={p} />
                </div>
                {i < ROW_2.length - 1 && <VLine />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
