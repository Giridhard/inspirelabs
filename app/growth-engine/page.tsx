import type { Metadata } from "next";
import { DetailPageHero } from "@/components/shared/DetailPageHero";
import { PillarsDeepDive } from "@/components/growth-engine/PillarsDeepDive";
import { CapabilitiesGrid } from "@/components/growth-engine/CapabilitiesGrid";
import { EachPillarFeeds } from "@/components/growth-engine/EachPillarFeeds";
import { GrowthCTA } from "@/components/growth-engine/GrowthCTA";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Growth Engine",
  description:
    "A four pillar engine that compounds awareness into revenue — Awareness · Discovery · Engagement · Acquisition.",
  path: "/growth-engine",
});

/**
 * /growth-engine — full Figma replication 252:3353.
 * Sections (in order):
 *   1. Hero (252:3411)
 *   2. Pillar 1: Awareness (252:3423)
 *   3. Pillar 2: Discovery (252:3494)
 *   4. Pillar 3: Engagement (252:3565)
 *   5. Pillar 4: Acquisition (252:3636)
 *   6. Capabilities grid — "What We Run" (252:3707)
 *   7. Each pillar feeds the next (252:3808)
 *   8. CTA — Bring the operating engine to your brand (252:3819)
 */
export default function GrowthEnginePage() {
  return (
    <>
      <DetailPageHero
        eyebrow="GROWTH ENGINE"
        heading={[
          { text: "A four pillar engine", accent: true },
          { text: " that compounds awareness into revenue." },
        ]}
        paragraphs={[
          "A brand grows by being seen, found, engaged, and converted. Inspirelabs operates across this full funnel through owned platforms, partner distribution, rewards, search intelligence, creator commerce, and AI led execution.",
        ]}
        cta={{ label: "Explore the four pillars", href: "#pillar-awareness" }}
        image="growth-hero.png"
        imageFigmaNode="252:3422"
        imageAlt="Growth engine — Inspirelabs operating loop visualised"
        align="center"
      />
      <PillarsDeepDive />
      <CapabilitiesGrid />
      <EachPillarFeeds />
      <GrowthCTA />
    </>
  );
}
