/**
 * OperatingProof — strict replication of Figma 252:733.
 *
 * Section: bg white, px-[96px] py-[64px], flex-col gap-[24px] items-start
 *
 * Header row 252:734 (gap-48 items-end !!):
 *   Left col flex-1: eyebrow gap-6 + heading
 *   Heading 252:739: Nunito ExtraBold 36/1.14 with mixed colors:
 *     "Operating proof " — #da7539
 *     "across " — #10110d
 *     "demand, merchants, transactions, and markets." — #10110d
 *   Right col flex-1: Nunito Regular 16/1.5 #656a77
 *
 * Hairline (full width)
 *
 * KPI grid 252:742:
 *   Row 1 (252:743): 4 equal flex-1 cells, vertical lines between
 *     Each cell: padding 24, flex-col gap-12 items-start
 *     Eyebrow: JetBrains 14 #656a77 uppercase
 *     Value: Nunito ExtraBold 32 leading-none, gap-8 (#191f2e number + #da7539 accent)
 *   Hairline between rows
 *   Row 2 (252:777): 3 cells of FIXED 312px width, vertical lines between
 *     (4th slot empty — only 7 KPIs total)
 */

const KPI_ROW_1 = [
  { label: "Monthly sessions", value: "25", accent: "M+" },
  { label: "Active merchants", value: "3.8", accent: "K+" },
  { label: "Strategic partnerships", value: "145", accent: "+" },
  { label: "Transactions per year", value: "96", accent: "M+" },
];

const KPI_ROW_2 = [
  { label: "GMV generated per year", value: "4.8", accent: "B+" },
  { label: "Years profitable", value: "11", accent: "+" },
  { label: "Live GEOs: India, US, UAE", value: "3" },
];

interface Stat {
  label: string;
  value: string;
  accent?: string;
}

function Cell({ stat }: { stat: Stat }) {
  return (
    <div className="flex w-full flex-col items-start gap-[12px] p-[24px]">
      <span
        className="font-mono uppercase text-[#656a77]"
        style={{ fontSize: 14, lineHeight: 1.5 }}
      >
        {stat.label}
      </span>
      <div
        className="flex items-center gap-[8px] font-sans font-extrabold text-[#191f2e]"
        style={{ fontSize: 32, lineHeight: 1 }}
      >
        <span>{stat.value}</span>
        {stat.accent && <span className="text-[#da7539]">{stat.accent}</span>}
      </div>
    </div>
  );
}

/** Vertical hairline between cells — 1px solid #e5e2dc */
function VLine() {
  return <span aria-hidden="true" className="hidden self-stretch w-px bg-[#e5e2dc] lg:block" />;
}

export function OperatingProof() {
  return (
    <section
      aria-labelledby="proof-heading"
      className="w-full bg-white"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[24px] px-5 py-[64px] sm:px-8 lg:px-[96px]">
        {/* ───── HEADER 252:734 — gap-48 items-end ───── */}
        <div className="flex w-full flex-col gap-[40px] lg:flex-row lg:items-end lg:gap-[48px]">
          {/* Left 252:735 */}
          <div className="flex flex-1 flex-col items-start gap-[6px]">
            <div className="flex items-center gap-[6px]">
              <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
              <span
                className="font-mono uppercase text-[#656a77]"
                style={{ fontSize: 14, lineHeight: 1.5 }}
              >
                BUSINESS NUMBERS
              </span>
            </div>
            <h2
              id="proof-heading"
              className="font-sans font-extrabold"
              style={{ fontSize: 36, lineHeight: 1.14, letterSpacing: "-0.01em" }}
            >
              <span className="text-[#da7539]">Operating proof </span>
              <span className="text-[#10110d]">across demand, merchants, transactions, and markets.</span>
            </h2>
          </div>

          {/* Right 252:740 — body */}
          <p
            className="flex-1 font-sans text-[#656a77]"
            style={{ fontSize: 16, lineHeight: 1.5 }}
          >
            The strength of Inspirelabs is not one surface or one channel. It is the operating system underneath them: traffic, merchants, rewards, partner rails, search intelligence, and AI led execution compounding together.
          </p>
        </div>

        {/* ───── HAIRLINE 252:741 ───── */}
        <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />

        {/* ───── KPI GRID 252:742 ───── */}
        <div className="flex w-full flex-col items-start">
          {/* Row 1 — 4 equal flex-1 cells */}
          <div className="grid w-full grid-cols-1 items-stretch sm:grid-cols-2 lg:flex lg:flex-row lg:items-center">
            {KPI_ROW_1.map((s, i) => (
              <div key={s.label} className="contents lg:flex lg:flex-1 lg:items-center">
                <div className="flex-1">
                  <Cell stat={s} />
                </div>
                {i < KPI_ROW_1.length - 1 && <VLine />}
              </div>
            ))}
          </div>

          {/* Hairline between rows 252:776 */}
          <div className="h-px w-full bg-[#e5e2dc]" aria-hidden="true" />

          {/* Row 2 — 3 cells of fixed 312px width */}
          <div className="grid w-full grid-cols-1 items-stretch sm:grid-cols-2 lg:flex lg:flex-row lg:items-center">
            {KPI_ROW_2.map((s, i) => (
              <div key={s.label} className="contents lg:flex lg:items-center">
                <div className="lg:w-[312px]">
                  <Cell stat={s} />
                </div>
                {i < KPI_ROW_2.length - 1 && <VLine />}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
