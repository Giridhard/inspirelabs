import { cn } from "@/lib/cn";

interface Props {
  index?: string;
  label: string;
  className?: string;
}

export function SectionLabel({ index, label, className }: Props) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.22em] text-ink-300",
        className,
      )}
    >
      {index && (
        <span className="font-mono text-ember-500/90">{index}</span>
      )}
      <span className="relative inline-flex h-1.5 w-1.5">
        <span className="absolute inline-flex h-full w-full animate-pulse-dot rounded-full bg-ember-500 opacity-70" />
        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-ember-500" />
      </span>
      <span className="text-ink-400">{label}</span>
    </div>
  );
}
