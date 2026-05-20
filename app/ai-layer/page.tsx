import type { Metadata } from "next";
import { DetailPageHero } from "@/components/shared/DetailPageHero";
import { AICoreThesis } from "@/components/ai-layer/AICoreThesis";
import { AILoopsGrid } from "@/components/ai-layer/AILoopsGrid";
import { AIPrinciples } from "@/components/ai-layer/AIPrinciples";
import { GrowthCTA } from "@/components/growth-engine/GrowthCTA";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "AI Layer",
  description:
    "Agentic workflows for GTM execution — research, SEO intelligence, content operations, campaign planning, reporting, forecasting, and decision support.",
  path: "/ai-layer",
});

/**
 * /ai-layer — full Figma replication 252:3924.
 * Sections (in order):
 *   1. Hero (252:3982)
 *   2. CORE THESIS quote + PLATFORM LAYER (RankDrive + WriteGenius cards) (252:3995)
 *   3. Agentic workflows — "AI native, not AI washed." 5 principle cards (252:4196)
 *   4. CTA — warm gradient (substituted with GrowthCTA — investors CTA from Figma was removed per spec)
 *
 * NOTE: Figma 252:4034 (large 1422px middle section) — still pending design context pull. Will add in next turn.
 */
export default function AILayerPage() {
  return (
    <>
      <DetailPageHero
        eyebrow="AI LAYER"
        heading={[
          { text: "Agentic workflows", accent: true },
          { text: " for GTM execution." },
        ]}
        paragraphs={[
          "The Inspirelabs AI layer turns repeatable work into automated execution loops. It supports research, SEO intelligence, campaign planning, content operations, reporting, forecasting, and decision support across the company.",
          "This is not AI as a wrapper. It is AI as operating leverage.",
        ]}
        cta={{ label: "Explore the operating loops", href: "#ai-thesis-heading" }}
        image="ai-hero.png"
        imageFigmaNode="252:3994"
        imageAlt="AI Layer — agentic workflows running across the operating company"
        align="center"
      />
      <AICoreThesis />
      <AILoopsGrid />
      <AIPrinciples />
      <GrowthCTA />
    </>
  );
}
