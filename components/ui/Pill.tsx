import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Pill({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-pill border border-ink-200/60 bg-cream-50/80 px-3 py-1 text-xs font-medium text-ink-400 backdrop-blur-sm",
        className,
      )}
    >
      {children}
    </span>
  );
}
