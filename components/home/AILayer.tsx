/**
 * AILayer — strict replication of Figma 252:871.
 *
 * Section 252:871:
 *   bg = linear-gradient(137.253deg, rgb(253,253,254) 10.113%, rgb(253,254,253) 90.959%)
 *   px-[96px] py-[64px], flex-col items-start
 *
 * Row 252:872: gap-64 items-CENTER w-full
 *   Left col 252:873: flex-1, flex-col gap-36 items-start
 *     - Heading block 252:874 (gap-12):
 *         Eyebrow (gap-6, pip + "AI LAYER" JetBrains 14 #656a77)
 *         Heading 252:878 Nunito ExtraBold 36/1.14:
 *           "Repeatable work" #da7539
 *           ", converted into automated execution loops." #191f2e
 *         Body Nunito Regular 14/1.5 #656a77
 *     - Tag list 252:880 (gap-36, 2 columns of flex-1):
 *         Each col flex-col gap-16, 4 tag rows with hairlines BETWEEN
 *         Tag row: "/" JetBrains ExtraBold 14 #da7539 + text JetBrains Regular 14 #656a77 uppercase
 *     - Black pill "Explore the AI Layer" — h-40 px-16 py-6 rounded-4
 *   Right col image 252:916: 536×402 rounded-12, /figma/ai-layer.png
 */

import Image from "next/image";
import Link from "next/link";

const TAGS_LEFT = [
  "Research automation",
  "SEO intelligence",
  "Content operations",
  "Campaign planning",
];

const TAGS_RIGHT = [
  "Reporting automation",
  "Forecasting",
  "Decision systems",
  "Execution orchestration",
];

function ArrowRight24() {
  return (
    <svg width="24" height="9" viewBox="0 0 24 9" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M0 4.5H22M22 4.5L18 0.5M22 4.5L18 8.5" stroke="#FFFFFF" strokeWidth="1" strokeLinecap="square" />
    </svg>
  );
}

function TagRow({ text, isLast }: { text: string; isLast: boolean }) {
  return (
    <>
      <div className="flex w-full items-center gap-[6px]">
        <span
          className="font-mono font-extrabold uppercase text-[#da7539]"
          style={{ fontSize: 14, lineHeight: 1.5 }}
        >
          /
        </span>
        <span
          className="font-mono uppercase text-[#656a77]"
          style={{ fontSize: 14, lineHeight: 1.5 }}
        >
          {text}
        </span>
      </div>
      {!isLast && <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />}
    </>
  );
}

export function AILayer() {
  return (
    <section
      aria-labelledby="ai-heading"
      className="w-full"
      style={{
        backgroundImage:
          "linear-gradient(137.253deg, rgb(253, 253, 254) 10.113%, rgb(253, 254, 253) 90.959%)",
      }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start px-5 py-[64px] sm:px-8 lg:px-[96px]">
        {/* ───── ROW 252:872 — gap-64 items-center ───── */}
        <div className="flex w-full flex-col items-center gap-[40px] lg:flex-row lg:gap-[64px]">
          {/* Left col 252:873 — flex-1, gap-36 */}
          <div className="flex flex-1 flex-col items-start gap-[36px]">
            {/* Heading block 252:874 — gap-12 */}
            <div className="flex w-full flex-col items-start gap-[12px]">
              <div className="flex items-center gap-[6px]">
                <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
                <span
                  className="font-mono uppercase text-[#656a77]"
                  style={{ fontSize: 14, lineHeight: 1.5 }}
                >
                  AI LAYER
                </span>
              </div>
              <h2
                id="ai-heading"
                className="w-full font-sans font-extrabold"
                style={{ fontSize: 36, lineHeight: 1.14, letterSpacing: "-0.01em" }}
              >
                <span className="text-[#da7539]">Repeatable work</span>
                <span className="text-[#191f2e]">
                  , converted into automated execution loops.
                </span>
              </h2>
              <p
                className="w-full font-sans text-[#656a77]"
                style={{ fontSize: 14, lineHeight: 1.5 }}
              >
                The AI layer at Inspirelabs is not a product feature or a chatbot. It is the
                execution backbone that converts repeatable work into automated, improving loops
                across content, search, campaigns, reporting, and decision support.
              </p>
            </div>

            {/* Tag list 252:880 — flex gap-36 items-start w-full */}
            <div className="flex w-full flex-col items-start gap-[36px] sm:flex-row">
              {/* Left tag column 252:881 — flex-1, gap-16 */}
              <div className="flex flex-1 flex-col items-start gap-[16px]">
                {TAGS_LEFT.map((t, i) => (
                  <TagRow key={t} text={t} isLast={i === TAGS_LEFT.length - 1} />
                ))}
              </div>
              {/* Right tag column 252:897 */}
              <div className="flex flex-1 flex-col items-start gap-[16px]">
                {TAGS_RIGHT.map((t, i) => (
                  <TagRow key={t} text={t} isLast={i === TAGS_RIGHT.length - 1} />
                ))}
              </div>
            </div>

            {/* Button 252:913 — black pill */}
            <Link
              href="/ai-layer"
              className="inline-flex h-[40px] items-center justify-center gap-[12px] rounded-[4px] bg-[#10110d] px-[16px] py-[6px] transition-colors duration-200 hover:bg-black"
            >
              <span
                style={{ fontSize: 16, lineHeight: 1.25 }}
                className="font-sans text-white"
              >
                Explore the AI Layer
              </span>
              <ArrowRight24 />
            </Link>
          </div>

          {/* Right col image 252:916 — 536×402 rounded-12 */}
          <div className="relative w-full overflow-hidden rounded-[12px] lg:w-[536px] lg:shrink-0" style={{ aspectRatio: "536/402" }}>
            <Image
              src="/figma/ai-layer.png"
              alt="AI Layer — agentic workflows running across the operating company"
              fill
              sizes="(max-width: 1024px) 100vw, 536px"
              className="object-cover"
              priority={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
