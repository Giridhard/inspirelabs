/**
 * Footer — strict replication of Figma 252:963 (with Investors column + IR CTA removed per spec).
 *
 * Section: bg #191f2e (NOT #0E1530!), px-[96px] py-[64px], gap-36 flex-col items-start
 *
 * Top row 252:964 — gap-96 items-start w-full:
 *   Left col 252:965 (flex-1, gap-24):
 *     Brand cluster: Inspirelabs SVG + "/Always Building" mono 14 tracking 2.24px #aaadb4
 *       + 4 pips: orange · WHITE · gray · dashed-gray-16
 *     Body: tagline Nunito 20/1.25 #aaadb4 + body Nunito 12/1.5 #aaadb4
 *     (Investor Relations CTA removed per user spec)
 *   Right col 252:985 (w-893, gap-36, 4 link columns now — Investors removed):
 *     Each column: eyebrow (6x6 pip + JetBrains 12px uppercase #aaadb4) + links pl-12
 *     Links: Nunito 14/1.5 #aaadb4 with HAIRLINES BETWEEN each
 *
 * Full hairline 252:1048
 *
 * Bottom row 252:1049: flex justify-between items-center w-full
 *   Left: © text in JetBrains Mono 14 #aaadb4
 *   Right: gap-24 — Trust & Security / Privacy / Terms (Nunito 14 #aaadb4)
 */

import Link from "next/link";
import Image from "next/image";

const COLUMNS = [
  {
    title: "Platforms",
    links: [
      { label: "GrabOn", href: "/portfolio#grabon" },
      { label: "GrabCash", href: "/portfolio#grabcash" },
      { label: "GrabShare", href: "/portfolio#grabshare" },
      { label: "RankDrive", href: "/portfolio#rankdrive" },
      { label: "WriteGenius", href: "/portfolio#writegenius" },
      { label: "GrabCredit", href: "/portfolio#grabcredit" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Culture", href: "/culture" },
      { label: "Founder Letter", href: "/founder-letter" },
      { label: "Careers", href: "/culture#open-roles" },
      { label: "Operating Standard", href: "/culture#operating-standard" },
    ],
  },
  {
    title: "Growth",
    links: [
      { label: "Growth Engine", href: "/growth-engine" },
      { label: "AI Layer", href: "/ai-layer" },
      { label: "Partnerships", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Brand Resources", href: "/contact" },
      { label: "Press", href: "mailto:press@inspirelabs.co" },
    ],
  },
];

export function Footer() {
  return (
    <footer
      className="w-full"
      style={{ backgroundColor: "#191f2e" }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-center gap-[36px] px-5 py-[64px] sm:px-8 lg:px-[96px]">
        {/* ───── TOP ROW 252:964 — gap-96 items-start ───── */}
        <div className="flex w-full flex-col gap-[48px] lg:flex-row lg:gap-[96px] lg:items-start">
          {/* ── Left col 252:965 — flex-1, gap-24 ── */}
          <div className="flex flex-1 flex-col items-start gap-[24px]">
            {/* Brand cluster 252:966 */}
            <div className="flex flex-col items-start justify-end gap-[9px]">
              <Image
                src="/figma/inspirelabs-logo.svg"
                alt="Inspirelabs"
                width={126}
                height={30}
                className="block h-[30px] w-[126px] shrink-0"
                style={{ filter: "invert(1) brightness(1)" }}
                priority={false}
              />
              <div className="flex items-end gap-[9px]">
                <span
                  className="font-mono uppercase"
                  style={{ fontSize: 14, lineHeight: 1.5, letterSpacing: "2.24px", color: "#aaadb4" }}
                >
                  /Always Building
                </span>
                <span className="flex w-[66px] flex-col items-start pb-[5px]" aria-hidden="true">
                  <span className="flex h-[12px] w-full flex-wrap items-end content-end" style={{ gap: "2px 6px" }}>
                    <span className="block h-[8px] w-[8px] bg-[#da7539]" />
                    <span className="block h-[8px] w-[8px] bg-white" />
                    <span className="block h-[8px] w-[8px] bg-[#656a77]" />
                    <span className="block h-[16px] w-[16px] border border-dashed border-[#656a77]" />
                  </span>
                </span>
              </div>
            </div>

            {/* Body block 252:979 — gap-8 */}
            <div className="flex w-full flex-col items-start gap-[8px]">
              <p
                className="w-full font-sans"
                style={{ fontSize: 20, lineHeight: 1.25, color: "#aaadb4" }}
              >
                Grow on the same operating system our platforms run on.
              </p>
              <p
                className="w-full font-sans"
                style={{ fontSize: 12, lineHeight: 1.5, color: "#aaadb4" }}
              >
                Inspirelabs is a bootstrapped, profitable operating company with more than 12 years of execution history, building the operating system for AI native performance marketing.
              </p>
            </div>
          </div>

          {/* ── Right col 252:985 — link columns ── */}
          <div className="flex w-full flex-col items-start lg:w-[893px]">
            <div className="grid w-full grid-cols-2 gap-[36px] sm:grid-cols-3 lg:grid-cols-4 lg:items-start">
              {COLUMNS.map((col) => (
                <div key={col.title} className="flex flex-1 flex-col items-start gap-[24px]">
                  {/* Eyebrow — 6x6 pip + 12px label */}
                  <div className="flex w-full items-center gap-[6px]">
                    <span className="block h-[6px] w-[6px] bg-[#da7539]" aria-hidden="true" />
                    <span
                      className="font-mono uppercase"
                      style={{ fontSize: 12, lineHeight: 1.5, color: "#aaadb4" }}
                    >
                      {col.title}
                    </span>
                  </div>
                  {/* Links — pl-12, gap-8, hairlines between */}
                  <ul className="flex w-full flex-col items-start justify-center gap-[8px] pl-[12px]">
                    {col.links.map((l, i) => (
                      <li key={l.label} className="w-full">
                        <Link
                          href={l.href}
                          className="block w-full font-sans transition-opacity hover:opacity-100"
                          style={{ fontSize: 14, lineHeight: 1.5, color: "#aaadb4" }}
                        >
                          {l.label}
                        </Link>
                        {i < col.links.length - 1 && (
                          <span className="mt-[8px] block h-px w-full bg-[#aaadb4]/15" aria-hidden="true" />
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ───── FULL HAIRLINE 252:1048 ───── */}
        <div className="h-px w-full bg-[#aaadb4]/20" aria-hidden="true" />

        {/* ───── BOTTOM ROW 252:1049 ───── */}
        <div className="flex w-full flex-col items-start justify-between gap-[16px] sm:flex-row sm:items-center">
          <p
            className="font-mono"
            style={{ fontSize: 14, lineHeight: 1.5, color: "#aaadb4" }}
          >
            © {new Date().getFullYear()} Inspirelabs Solutions Ltd. All rights reserved. | Hyderabad, India
          </p>
          <div className="flex items-start gap-[24px]">
            {[
              { label: "Trust & Security", href: "/trust" },
              { label: "Privacy Policy", href: "/privacy" },
              { label: "Terms of Use", href: "/terms" },
            ].map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="font-sans transition-opacity hover:opacity-100"
                style={{ fontSize: 14, lineHeight: 1.5, color: "#aaadb4" }}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
