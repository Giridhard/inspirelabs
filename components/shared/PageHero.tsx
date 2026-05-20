import { Reveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

interface Props {
  eyebrow: string;
  /** Full heading text. Use `accentWord` for one-word emphasis. */
  heading: string;
  /** Word(s) to render in accent color (case-sensitive, first match). */
  accentWord?: string;
  copy?: ReactNode;
  /** Extra meta row beneath the copy. */
  meta?: ReactNode;
  className?: string;
}

export function PageHero({ eyebrow, heading, accentWord, copy, meta, className }: Props) {
  const renderHeading = () => {
    if (!accentWord) return heading;
    const idx = heading.indexOf(accentWord);
    if (idx === -1) return heading;
    return (
      <>
        {heading.slice(0, idx)}
        <span className="text-accent">{accentWord}</span>
        {heading.slice(idx + accentWord.length)}
      </>
    );
  };

  return (
    <section className={cn("pt-[112px]", className)}>
      <div className="container-page">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="eyebrow">{eyebrow}</span>
            </Reveal>
            <Reveal delay={0.05}>
              <h1 className="mt-6 text-h1 text-ink">{renderHeading()}</h1>
            </Reveal>
          </div>
          {copy && (
            <div className="lg:col-span-5">
              <Reveal delay={0.05}>
                <p className="text-body text-ink-soft">{copy}</p>
              </Reveal>
              {meta && (
                <Reveal delay={0.1}>
                  <div className="mt-6">{meta}</div>
                </Reveal>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
