import type { Metadata } from "next";
import { PortfolioDetailHero } from "@/components/portfolio/PortfolioDetailHero";
import { PortfolioIntro } from "@/components/portfolio/PortfolioIntro";
import { PlatformSection } from "@/components/portfolio/PlatformSection";
import { PortfolioLoop } from "@/components/portfolio/PortfolioLoop";
import { PortfolioCTA } from "@/components/portfolio/PortfolioCTA";
import { PLATFORM_DETAILS } from "@/data/portfolio-detail";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Portfolio",
  description:
    "Seven operating platforms — GrabOn, GrabCash, GrabShare, RankDrive, Alternatives.co, WriteGenius, and GrabCredit. One operating company.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <PortfolioDetailHero />
      <PortfolioIntro />
      {PLATFORM_DETAILS.map((p) => (
        <PlatformSection key={p.id} platform={p} />
      ))}
      <PortfolioLoop />
      <PortfolioCTA />
    </>
  );
}
