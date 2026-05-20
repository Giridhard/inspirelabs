import type { PillarFeature, MetricStat } from "@/types";

export const GROWTH_PILLARS: PillarFeature[] = [
  {
    index: "i",
    title: "Search",
    description:
      "Owned ranking on 4M+ commercial intents across India, US, UAE — engineered through proprietary ranking models, not bid-up paid traffic.",
    bullets: [
      "Daily-retrained ranking models on first-party CTR data",
      "Programmatic landing-page factory shipping ~2K pages/month",
      "Domain-resilient backlink graph cultivated over 13 years",
    ],
  },
  {
    index: "ii",
    title: "Content",
    description:
      "Editorial commerce desks in 11 languages. Every page is a buying surface, every buying surface is a learning loop.",
    bullets: [
      "Dedicated editorial leads per category",
      "AI-assisted drafting with human sign-off",
      "Native commerce embedded in every story",
    ],
  },
  {
    index: "iii",
    title: "Creator",
    description:
      "A first-party creator network plugged into checkout. We don't pay influencers — we operate alongside them.",
    bullets: [
      "Revenue share aligned with creator P&L",
      "Native storefronts on every creator surface",
      "Programmatic offer curation per audience",
    ],
  },
  {
    index: "iv",
    title: "Direct",
    description:
      "Performance media, CRM, and lifecycle modeling — all built on first-party data, all measured against gross profit, not vanity ROAS.",
    bullets: [
      "Modeled LTV per cohort, per platform",
      "Closed-loop attribution to gross profit",
      "Self-serve dashboards for every operator",
    ],
  },
];

export const GROWTH_PROOF: MetricStat[] = [
  { label: "Commercial intents owned", value: "4M+" },
  { label: "Languages shipping", value: "11" },
  { label: "Creator partners", value: "2400" },
  { label: "Conversion lift vs paid baseline", value: "3.4x" },
];
