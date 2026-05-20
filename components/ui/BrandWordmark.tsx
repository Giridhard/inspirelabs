import { cn } from "@/lib/cn";

/**
 * Inspirelabs mark — matches Figma exactly:
 * "Inspirelabs" bold wordmark + "/ ALWAYS BUILDING" mono tag + 4 pip icons (3 filled, 1 outline).
 */
interface Props {
  className?: string;
  variant?: "ink" | "cream";
  withTag?: boolean;
  stacked?: boolean;
}

export function BrandWordmark({ className, variant = "ink", withTag = true, stacked = false }: Props) {
  const ink = variant === "ink" ? "text-ink" : "text-canvas";
  const mute = variant === "ink" ? "text-ink-mute" : "text-night-mute";
  const accent = "bg-accent";
  const outline = variant === "ink" ? "border border-ink-mute/60" : "border border-night-mute/60";

  if (stacked) {
    return (
      <div className={cn("flex flex-col gap-2", className)}>
        <span className={cn("text-[26px] font-bold tracking-tight leading-none", ink)}>
          Inspirelabs
        </span>
        {withTag && (
          <span className="flex items-center gap-2">
            <span className={cn("text-[11px] tracking-[0.18em] font-mono", mute)}>/ ALWAYS BUILDING</span>
            <span className="flex items-center gap-[3px]">
              <span className={cn("inline-block h-[7px] w-[7px]", accent)} />
              <span className={cn("inline-block h-[7px] w-[7px]", accent)} />
              <span className={cn("inline-block h-[7px] w-[7px]", accent)} />
              <span className={cn("inline-block h-[7px] w-[7px]", outline)} />
            </span>
          </span>
        )}
      </div>
    );
  }

  return (
    <span className={cn("flex items-center gap-3", className)}>
      <span className={cn("text-[20px] font-bold tracking-tight leading-none", ink)}>
        Inspirelabs
      </span>
      {withTag && (
        <span className="hidden items-center gap-3 sm:flex">
          <span className={cn("text-[10px] tracking-[0.18em] font-mono", mute)}>/ ALWAYS BUILDING</span>
          <span className="flex items-center gap-[3px]">
            <span className={cn("inline-block h-[7px] w-[7px]", accent)} />
            <span className={cn("inline-block h-[7px] w-[7px]", accent)} />
            <span className={cn("inline-block h-[7px] w-[7px]", accent)} />
            <span className={cn("inline-block h-[7px] w-[7px]", outline)} />
          </span>
        </span>
      )}
    </span>
  );
}
