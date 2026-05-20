/**
 * Capabilities section — strict replication of Figma 252:3707.
 *
 * Section: bg #faf5f1, px-[96px] py-[64px], flex-col gap-[24px] items-start
 *
 * Header block (w-1248, gap-6): eyebrow "WHAT WE RUN" + heading "Capabilities that sit underneath the growth engine." 36/1.25 ink + body 16/1.5 gray
 *
 * Grid (gap-24, 3 rows):
 *   Row 1 (gap-24, w-1248): 3 equal flex-1 cards
 *   Row 2 (gap-24, w-1248): 3 equal flex-1 cards
 *   Row 3 (gap-24, w-1248): 2 fixed w-400 cards
 *
 * Each card: bg-white, p-24, rounded-16, gap-4 flex-col items-start
 *   Icon row (gap-10 or 12, items-center): 24x24 icon + title Nunito ExtraBold 24/1.5 #191f2e
 *   Body Nunito Regular 14/1.5 #656a77
 */

import {
  Users,
  Search,
  ShoppingCart,
  Gift,
  Store,
  Handshake,
  CpuIcon,
  Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { CAPABILITIES, type Capability } from "@/data/growth-detail";

const ICON_MAP: Record<Capability["iconKey"], LucideIcon> = {
  "user-network": Users,
  search: Search,
  cart: ShoppingCart,
  rewards: Gift,
  shop: Store,
  handshake: Handshake,
  "ai-chip": CpuIcon,
  "ai-text": Sparkles,
};

function Card({ cap, fixed = false }: { cap: Capability; fixed?: boolean }) {
  const Icon = ICON_MAP[cap.iconKey];
  return (
    <div
      className={`flex flex-col items-start rounded-[16px] bg-white p-[24px] ${fixed ? "lg:w-[400px] lg:shrink-0" : "flex-1"}`}
    >
      <div className="flex w-full flex-col items-start gap-[4px]">
        <div className="flex w-full items-center gap-[12px]">
          <div className="flex shrink-0 items-center py-[6px]">
            <Icon className="h-[24px] w-[24px] text-[#191f2e]" strokeWidth={1.5} />
          </div>
          <h3
            className="flex-1 font-sans font-extrabold text-[#191f2e]"
            style={{ fontSize: 24, lineHeight: 1.5 }}
          >
            {cap.title}
          </h3>
        </div>
        <p
          className="w-full font-sans text-[#656a77]"
          style={{ fontSize: 14, lineHeight: 1.5 }}
        >
          {cap.body}
        </p>
      </div>
    </div>
  );
}

export function CapabilitiesGrid() {
  const row1 = CAPABILITIES.slice(0, 3);
  const row2 = CAPABILITIES.slice(3, 6);
  const row3 = CAPABILITIES.slice(6, 8);

  return (
    <section
      aria-labelledby="capabilities-heading"
      className="w-full"
      style={{ backgroundColor: "#faf5f1" }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[24px] px-5 py-[64px] sm:px-8 lg:px-[96px]">
        {/* Header */}
        <div className="flex w-full flex-col items-start justify-end gap-[6px]">
          <div className="flex w-full flex-col items-start gap-[6px]">
            <div className="flex items-center gap-[6px]">
              <span className="block h-[8px] w-[8px] bg-[#da7539]" aria-hidden="true" />
              <span
                className="font-mono uppercase text-[#656a77]"
                style={{ fontSize: 14, lineHeight: 1.5 }}
              >
                WHAT WE RUN
              </span>
            </div>
            <h2
              id="capabilities-heading"
              className="w-full font-sans font-extrabold text-[#191f2e]"
              style={{ fontSize: 36, lineHeight: 1.25, letterSpacing: "-0.01em" }}
            >
              Capabilities that sit underneath the growth engine.
            </h2>
          </div>
          <p
            className="w-full font-sans text-[#656a77]"
            style={{ fontSize: 16, lineHeight: 1.5 }}
          >
            The four pillars are supported by operating capabilities that run every quarter across brands, merchants, platforms, and partners.
          </p>
        </div>

        {/* Grid */}
        <div className="flex w-full flex-col items-start gap-[24px]">
          {/* Row 1 — 3 equal */}
          <div className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-3 lg:flex lg:items-start lg:gap-[24px]">
            {row1.map((c) => <Card key={c.title} cap={c} />)}
          </div>
          {/* Row 2 — 3 equal */}
          <div className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-3 lg:flex lg:items-start lg:gap-[24px]">
            {row2.map((c) => <Card key={c.title} cap={c} />)}
          </div>
          {/* Row 3 — 2 fixed 400 */}
          <div className="flex w-full flex-col items-start gap-[24px] md:flex-row md:items-start">
            {row3.map((c) => <Card key={c.title} cap={c} fixed />)}
          </div>
        </div>
      </div>
    </section>
  );
}
