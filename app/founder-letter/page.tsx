/**
 * /founder-letter — strict replication of Figma 252:2507.
 *
 * Layout: centered letter card.
 * Outer wrapper: bg #f8f6ef, pt-48 pb-96 px-96, flex-col items-center justify-center
 * Letter card 252:2508: w-[720px], p-[48px], rounded-[16px], bg #f8f6ef
 *   gap-24 flex-col items-start w-full
 *
 * Card content:
 *   1. Header row: "▪ FOUNDER'S LETTER" left | "LETTER No 12 · HYDERABAD · 2026" right
 *      Both JetBrains Regular 14, tracking 0.28px, #656a77 uppercase
 *   2. Hairline
 *   3. "Dear Reader," — Nunito ExtraBold 48/1.25, "Dear " ink, "Reader," orange
 *      Subtitle: Author title mono 14 #656a77
 *   4. Opening paragraphs (Nunito Regular 16/1.5 #656a77)
 *   5. Quote callout: hairline + (open-quote icon + vertical line + quote text Nunito Medium 20/1.5 #191f2e tracking 0.4px) + hairline
 *   6. Body paragraphs
 *   7. Another quote callout
 *   8. Closing paragraphs
 *   9. Hairline
 *   10. Signature row: photo 65x90 + name (Nunito ExtraBold 24) + title (mono 14) + contact (mono 14)
 */

import type { Metadata } from "next";
import Image from "next/image";
import { existsSync } from "node:fs";
import path from "node:path";
import { Quote } from "lucide-react";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Founder Letter",
  description: "A letter from Ashok Reddy, Founder & CEO of Inspirelabs Solutions Ltd.",
  path: "/founder-letter",
});

const META_LEFT = "FOUNDER'S LETTER";
const META_RIGHT = "LETTER No 12 · HYDERABAD · 2026";

const OPENING = [
  "I started Inspirelabs in 2013 with no investors and no plan beyond the next twelve months.",
  "The first product was GrabOn. I gave myself one rule.",
];

const QUOTE_1 = "If the work is useful, the rest follows.";

const MIDDLE = [
  "That rule is still the only rule.",
  "Twelve years on, GrabOn is one of five platforms we run. The others are GrabCash, GrabShare, RankDrive and Alternatives.co. Together they route a billion conversions a year and have unlocked over ₹2,500 crore in savings for shoppers. We have not raised a rupee. Bootstrapped since the first hire. Profitable since year three.",
  "In many ways we feel like we have broken some ice. We have shown that ordinary people with conviction and hard work can come together, defy the odds, and in under two decades build something durable. The journey has created real wealth, not just for me, but for the operators who built it with me and their families. That is the side-effect, not the goal. The goal has always been to do something worthwhile with the time we have.",
];

const QUOTE_2 = "The only company I am interested in is the one that exists in 2035. Not the one that wins the quarter that ends on Friday.";

const CLOSING = [
  "If you are working with us, hiring us, partnering with us, or reading us for the first time, that is the frame. The work compounds when you give it the time it asks for. I have given it twelve. I plan to give it twelve more.",
  "To everyone who has built this place with me, the operators, the brands, the shoppers, the families who put up with the late nights, thank you.",
  "The receipts are still stacking.",
];

const SIGNATURE = {
  name: "Ashok Reddy",
  title: "Founder & CEO, Inspirelabs Solutions Ltd.",
  contact: "+91 9704040404  |  vakr@grabon.in",
  photo: "founder-portrait.png",
};

function MetaRow({ left, right }: { left: string; right: string }) {
  return (
    <div className="flex w-full items-start justify-between">
      <div className="flex items-center gap-[6px]">
        <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
        <span
          className="font-mono uppercase text-[#656a77]"
          style={{ fontSize: 14, lineHeight: 1.5, letterSpacing: "0.28px" }}
        >
          {left}
        </span>
      </div>
      <span
        className="font-mono uppercase text-[#656a77]"
        style={{ fontSize: 14, lineHeight: 1.5, letterSpacing: "0.28px" }}
      >
        {right}
      </span>
    </div>
  );
}

function Hairline() {
  return <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />;
}

function QuoteCallout({ text }: { text: string }) {
  return (
    <div className="flex w-full flex-col items-start">
      <Hairline />
      <div className="flex w-full items-center justify-center gap-[16px] rounded-[6px] p-[24px]">
        <Quote className="h-[24px] w-[24px] shrink-0 text-[#191f2e]" strokeWidth={1.5} />
        <span aria-hidden="true" className="block h-[24px] w-px bg-[#e5e2dc]" />
        <p
          className="flex-1 font-sans font-medium text-[#191f2e]"
          style={{ fontSize: 20, lineHeight: 1.5, letterSpacing: "0.4px" }}
        >
          {text}
        </p>
      </div>
      <Hairline />
    </div>
  );
}

export default function FounderLetterPage() {
  const photoPath = path.join(process.cwd(), "public", "figma", SIGNATURE.photo);
  const hasPhoto = existsSync(photoPath);

  return (
    <section
      aria-labelledby="founder-letter-heading"
      className="w-full pt-[96px]"
      style={{ backgroundColor: "#f8f6ef" }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center justify-center px-5 pb-[96px] pt-[48px] sm:px-8 lg:px-[96px]">
        {/* Letter card 252:2508 — w-720, p-48, rounded-16, gap-24 */}
        <article
          className="flex w-full max-w-[720px] flex-col items-start gap-[24px] rounded-[16px] p-[48px]"
          style={{ backgroundColor: "#f8f6ef" }}
        >
          <MetaRow left={META_LEFT} right={META_RIGHT} />
          <Hairline />

          {/* Dear Reader heading 252:2515 — gap-6 */}
          <div className="flex w-full flex-col items-start gap-[6px]">
            <h1
              id="founder-letter-heading"
              className="w-full font-sans font-extrabold"
              style={{ fontSize: 48, lineHeight: 1.25, letterSpacing: "-0.015em" }}
            >
              <span className="text-[#191f2e]">Dear </span>
              <span className="text-[#da7539]">Reader,</span>
            </h1>
            <p
              className="font-mono uppercase text-[#656a77]"
              style={{ fontSize: 14, lineHeight: 1.5, letterSpacing: "0.28px" }}
            >
              {SIGNATURE.title}
            </p>
          </div>

          {/* Opening paragraphs 252:2518 — gap-8 */}
          <div className="flex w-full flex-col items-start gap-[8px]">
            {OPENING.map((p, i) => (
              <p
                key={i}
                className="w-full font-sans text-[#656a77]"
                style={{ fontSize: 16, lineHeight: 1.5 }}
              >
                {p}
              </p>
            ))}
          </div>

          {/* Quote 1 callout */}
          <QuoteCallout text={QUOTE_1} />

          {/* Middle paragraphs 252:2531 — gap-16 */}
          <div className="flex w-full flex-col items-start gap-[16px]">
            {MIDDLE.map((p, i) => (
              <p
                key={i}
                className="w-full font-sans text-[#656a77]"
                style={{ fontSize: 16, lineHeight: 1.5 }}
              >
                {p}
              </p>
            ))}
          </div>

          {/* Quote 2 callout */}
          <QuoteCallout text={QUOTE_2} />

          {/* Closing paragraphs 252:2545 — gap-16 */}
          <div className="flex w-full flex-col items-start gap-[16px]">
            {CLOSING.map((p, i) => (
              <p
                key={i}
                className="w-full font-sans text-[#656a77]"
                style={{ fontSize: 16, lineHeight: 1.5 }}
              >
                {p}
              </p>
            ))}
          </div>

          <Hairline />

          {/* Signature row 252:2550 — gap-16 */}
          <div className="flex w-full items-start gap-[16px]">
            <div className="relative h-[90px] w-[65px] shrink-0 overflow-hidden">
              {hasPhoto ? (
                <Image
                  src={`/figma/${SIGNATURE.photo}`}
                  alt={SIGNATURE.name}
                  fill
                  sizes="65px"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-[#e5e2dc] text-[8px] uppercase tracking-[0.18em] text-[#656a77]">
                  AR
                </div>
              )}
            </div>
            <div className="flex flex-1 flex-col items-start gap-[6px]">
              <p
                className="w-full font-sans font-extrabold text-[#191f2e]"
                style={{ fontSize: 24, lineHeight: 1.5 }}
              >
                {SIGNATURE.name}
              </p>
              <p
                className="font-mono uppercase text-[#656a77]"
                style={{ fontSize: 14, lineHeight: 1.5, letterSpacing: "0.28px" }}
              >
                {SIGNATURE.title}
              </p>
              <p
                className="font-mono uppercase text-[#656a77]"
                style={{ fontSize: 14, lineHeight: 1.5, letterSpacing: "0.28px" }}
              >
                {SIGNATURE.contact}
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
