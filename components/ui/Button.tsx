"use client";

import Link from "next/link";
import { type ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Button — measured exactly from Figma 252:381 (primary) and 252:383 (underline).
 * Primary:  bg #10110d, text #FFF, px 16, py 6, rounded 4, height 40, font 16/1.25
 * Underline: border-bottom 0.5px black, gap 12 to arrow, py 6, height 40
 */
interface BaseProps {
  children: ReactNode;
  variant?: "primary" | "underline";
  className?: string;
  withArrow?: boolean;
}

type Props =
  | (BaseProps & { href: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps>)
  | (BaseProps & { href?: undefined } & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps>);

function Arrow({ tone }: { tone: "light" | "dark" }) {
  // 16px wide arrow matching Figma vector (252:385, 252:410)
  return (
    <svg
      width="16"
      height="9"
      viewBox="0 0 16 9"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <path
        d="M0.5 4.5H15M15 4.5L11 0.5M15 4.5L11 8.5"
        stroke={tone === "light" ? "#FFFFFF" : "#10110d"}
        strokeWidth="1"
        strokeLinecap="square"
      />
    </svg>
  );
}

const PRIMARY =
  "inline-flex h-[40px] items-center justify-center gap-[12px] rounded-[4px] bg-[#10110d] px-[16px] py-[6px] !text-white transition-colors duration-200 hover:bg-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

const UNDERLINE =
  "inline-flex h-[40px] items-center justify-center gap-[12px] border-b-[0.5px] border-[#10110d] py-[6px] !text-[#10110d] transition-colors duration-200 hover:!text-accent hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas";

const TEXT = "font-sans"; // size set inline below to avoid tailwind-merge color conflict

export function Button(props: Props) {
  const { children, variant = "primary", className, withArrow = false, ...rest } = props;
  const base = variant === "primary" ? PRIMARY : UNDERLINE;
  const classes = cn(base, TEXT, className);

  const content = (
    <>
      <span style={{ fontSize: 16, lineHeight: 1.25 }}>{children}</span>
      {withArrow && <Arrow tone={variant === "primary" ? "light" : "dark"} />}
    </>
  );

  if ("href" in rest && rest.href) {
    const { href, ...linkRest } = rest as { href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <Link href={href} className={classes} {...linkRest}>
        {content}
      </Link>
    );
  }
  const buttonRest = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={classes} {...buttonRest}>
      {content}
    </button>
  );
}
