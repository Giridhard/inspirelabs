import { cn } from "@/lib/cn";

type Brand =
  | "GrabOn"
  | "GrabCash"
  | "GrabShare"
  | "RankDrive"
  | "Alternatives.co"
  | "WriteGenius"
  | "GrabCredit";

interface Props {
  brand: Brand;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const sizeMap = {
  sm: "text-[16px]",
  md: "text-[22px]",
  lg: "text-[28px]",
};

/**
 * Inline portfolio brand wordmarks. Match Figma color treatments.
 */
export function PortfolioLogo({ brand, className, size = "md" }: Props) {
  const s = sizeMap[size];

  if (brand === "GrabOn") {
    return (
      <span className={cn("inline-flex items-baseline font-bold leading-none tracking-tight", s, className)}>
        <span className="text-ink">Grab</span>
        <span className="text-[#FFC400]">O</span>
        <span className="text-ink">n</span>
      </span>
    );
  }
  if (brand === "GrabCash") {
    return (
      <span className={cn("inline-flex items-baseline font-bold leading-none tracking-tight", s, className)}>
        <span className="text-ink">Grab</span>
        <span className="text-[#1A6BFF]">Cash</span>
      </span>
    );
  }
  if (brand === "GrabShare") {
    return (
      <span className={cn("inline-flex items-baseline font-bold leading-none tracking-tight", s, className)}>
        <span className="text-ink">Grab</span>
        <span className="text-[#8A4DFF]">Share</span>
      </span>
    );
  }
  if (brand === "RankDrive") {
    return (
      <span className={cn("inline-flex items-center gap-1.5 font-bold leading-none tracking-tight", s, className)}>
        <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
          <path d="M2 17l5-6 3.5 3L20 5" stroke="#1A6BFF" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 5h6v6" stroke="#1A6BFF" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="text-ink">RankDrive</span>
      </span>
    );
  }
  if (brand === "Alternatives.co") {
    return (
      <span className={cn("inline-flex items-center gap-2 font-bold leading-none tracking-tight", s, className)}>
        <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#1A6BFF] text-canvas">
          <svg width="11" height="11" viewBox="0 0 11 11" aria-hidden="true">
            <path d="M2 6l2 2 5-5" stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="text-ink">
          ALTER<span className="text-[#1A6BFF]">N</span>ATI<span className="text-[#1A6BFF]">V</span>ES
        </span>
      </span>
    );
  }
  if (brand === "WriteGenius") {
    return (
      <span className={cn("inline-flex items-center gap-1.5 font-bold leading-none tracking-tight", s, className)}>
        <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
          <path d="M5 14c0-3 2-5 5-5s5 2 5 5-2 5-5 5-5-2-5-5z" fill="#7BB7FF" opacity="0.4" />
          <path d="M7 9c-1-2-1-4 1-5s4 0 5 2" stroke="#1A6BFF" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          <circle cx="13" cy="8" r="1.4" fill="#1A6BFF" />
        </svg>
        <span className="text-ink">WriteGenius</span>
      </span>
    );
  }
  if (brand === "GrabCredit") {
    return (
      <span className={cn("inline-flex items-baseline font-bold leading-none tracking-tight", s, className)}>
        <span className="text-ink">GrabCredit</span>
      </span>
    );
  }
  return null;
}
