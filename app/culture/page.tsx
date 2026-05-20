import type { Metadata } from "next";
import { DetailPageHero } from "@/components/shared/DetailPageHero";
import { CultureUsefulBeatsLoud } from "@/components/culture/CultureUsefulBeatsLoud";
import { CultureTeams } from "@/components/culture/CultureTeams";
import { CultureHyderabad } from "@/components/culture/CultureHyderabad";
import { GrowthCTA } from "@/components/growth-engine/GrowthCTA";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Culture",
  description:
    "Always building. Inspirelabs is for people who want their work to become part of a larger operating system.",
  path: "/culture",
});

/**
 * /culture — strict Figma replication.
 *   1. Hero (252:1911)
 *   2. Useful beats loud — 6 operating beliefs in 3+3 layout (252:1920)
 *   3. Operating teams — 4 team cards + full-width image (252:1989)
 *   4. Built in Hyderabad — 3-image strip (252:2023)
 *   5. CTA — warm gradient (GrowthCTA)
 */
export default function CulturePage() {
  return (
    <>
      <DetailPageHero
        eyebrow="CULTURE"
        heading={[{ text: "Always " }, { text: "building.", accent: true }]}
        paragraphs={[
          "Inspirelabs is built for people who want their work to become part of a larger operating system. Product, engineering, growth, design, partnerships, content, data, and AI workflows all sit close to the business problems they solve.",
          "We do not separate builders from outcomes. The people who build the platforms also operate, measure, improve, and scale them.",
        ]}
        cta={{ label: "Explore Careers", href: "mailto:careers@inspirelabs.co" }}
        image="culture-hero.png"
        imageFigmaNode="252:1919"
        imageAlt="Inspirelabs operating teams at work"
        align="start"
      />
      <CultureUsefulBeatsLoud />
      <CultureTeams />
      <CultureHyderabad />
      <GrowthCTA />
    </>
  );
}
