import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface Props {
  children: ReactNode;
  tone?: "default" | "ember" | "ink" | "midnight" | "ghost";
  className?: string;
  dot?: boolean;
}

const tones = {
  default: "bg-cream-200/70 text-ink-500 border-cream-300",
  ember: "bg-ember-500 text-white border-ember-500",
  ink: "bg-ink-500 text-cream-50 border-ink-500",
  midnight: "bg-midnight-600 text-cream-50 border-midnight-500",
  ghost: "bg-transparent text-ink-400 border-ink-200/60",
};

export function Badge({ children, tone = "default", className, dot = false }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-pill border px-3 py-1 text-[11px] font-medium uppercase tracking-[0.18em]",
        tones[tone],
        className,
      )}
    >
      {dot && (
        <span className="relative inline-flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-current opacity-70" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-current" />
        </span>
      )}
      {children}
    </span>
  );
}
