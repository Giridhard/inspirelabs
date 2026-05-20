"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV } from "@/data/nav";
import { MobileMenu } from "./MobileMenu";
import { cn } from "@/lib/cn";

/**
 * Navbar — strict replication of Figma 252:330.
 * Frame: bg white, full width, px-[96px] py-[24px], flex justify-between
 * Logo cluster 252:331 (width 377.476):
 *   gap-[9px] items-end
 *   - Inspirelabs SVG 125.476 × 30 (real asset)
 *   - "/Always Building" — JetBrains 14/1.5, tracking 2.24px (0.16em), color #10110d, uppercase
 *   - 4 pip cluster: orange + black + gray (all 8×8) + dashed gray (16×16) in flex-wrap, gap 2 6
 * Right nav 252:349: gap-[6px] items-start
 *   Each link: bg white rounded-[8px] px-[12px] py-[8px]
 *   Text: Nunito Sans SemiBold 16/1, tracking 0.32px (0.02em), #191f2e
 * No active underline. No CTA button.
 */
export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[60] bg-white">
        <div className="flex h-[96px] items-center justify-between px-5 sm:px-8 lg:px-[96px] py-[24px]">
          {/* ───── LEFT: LOGO CLUSTER 252:331 ───── */}
          <Link href="/" aria-label="Inspirelabs home" className="flex items-end gap-[9px]">
            <Image
              src="/figma/inspirelabs-logo.svg"
              alt="Inspirelabs"
              width={126}
              height={30}
              priority
              className="block h-[30px] w-[126px] shrink-0"
            />
            {/* Tag + 4 pips — hidden below sm to keep nav clean on mobile */}
            <span className="hidden items-end gap-[9px] md:flex">
              <span
                className="font-mono text-[14px] uppercase leading-[1.5] text-[#10110d]"
                style={{ letterSpacing: "2.24px" }}
              >
                /Always Building
              </span>
              {/* 4-pip cluster 252:343: pb-[5px] w-[66px] */}
              <span className="flex w-[66px] flex-col items-start pb-[5px]" aria-hidden="true">
                <span className="flex h-[12px] w-full flex-wrap items-end content-end" style={{ gap: "2px 6px" }}>
                  <span className="block h-[8px] w-[8px] bg-[#da7539]" />
                  <span className="block h-[8px] w-[8px] bg-[#10110d]" />
                  <span className="block h-[8px] w-[8px] bg-[#656a77]" />
                  <span className="block h-[16px] w-[16px] border border-dashed border-[#656a77]" />
                </span>
              </span>
            </span>
          </Link>

          {/* ───── RIGHT: NAV 252:349 ───── */}
          <nav className="hidden items-start gap-[6px] lg:flex" aria-label="Primary">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-[8px] bg-white px-[12px] py-[8px] font-sans font-semibold leading-none transition-colors duration-200",
                  pathname === item.href ? "text-[#10110d]" : "text-[#191f2e] hover:text-[#10110d]",
                )}
                style={{ fontSize: 16, letterSpacing: "0.32px" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-[6px] text-[#10110d] transition-colors hover:bg-black/[0.04] lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span key="close" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
                  <X className="h-4 w-4" />
                </motion.span>
              ) : (
                <motion.span key="menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.18 }}>
                  <Menu className="h-4 w-4" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} items={NAV} />
    </>
  );
}
