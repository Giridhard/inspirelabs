import type { Metadata } from "next";
import { DetailPageHero } from "@/components/shared/DetailPageHero";
import { AboutOperatingCompany } from "@/components/about/AboutOperatingCompany";
import { AboutDesignedToKeepBuilding } from "@/components/about/AboutDesignedToKeepBuilding";
import { AboutOperatingSnapshot } from "@/components/about/AboutOperatingSnapshot";
import { AboutFounder } from "@/components/about/AboutFounder";
import { GrowthCTA } from "@/components/growth-engine/GrowthCTA";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description: "Inspirelabs Solutions Ltd. — Hyderabad-based parent company behind the GrabOn ecosystem since 2013.",
  path: "/about",
});

/**
 * /about — full Figma replication 252:3055.
 *   1. Hero (252:3113)
 *   2. Built as operating company (252:3128) — image left + thesis right
 *   3. Designed to keep building (252:3139) — IDENTITY full-width image + 2x2 cards
 *   4. Operating snapshot — "In an industry of middlemen" (252:3175) — 5 cards in 3+2 layout
 *   5. Founder led. Operator built. (252:3230) — founder bio with photo
 *   6. CTA — investors removed; using GrowthCTA pattern
 */
export default function AboutPage() {
  return (
    <>
      <DetailPageHero
        eyebrow="ABOUT"
        heading={[{ text: "One company", accent: true }, { text: " built to keep building." }]}
        paragraphs={[
          "Inspirelabs Solutions Ltd. is the Hyderabad based parent company behind the GrabOn ecosystem. Built since 2013, the company operates across consumer demand, rewards, creator commerce, search intelligence, AI led execution, and embedded finance.",
          "It exists because useful platforms compound when they are built inside one operating company.",
        ]}
        cta={{ label: "Request a confidential briefing", href: "mailto:hello@inspirelabs.co" }}
        image="about-hero.png"
        imageFigmaNode="252:3127"
        imageAlt="The Inspirelabs operating company"
        align="start"
      />
      <AboutOperatingCompany />
      <AboutDesignedToKeepBuilding />
      <AboutOperatingSnapshot />
      <AboutFounder />
      <GrowthCTA />
    </>
  );
}
