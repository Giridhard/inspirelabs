import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { OperatingThesis } from "@/components/home/OperatingThesis";
import { PortfolioGrid } from "@/components/home/PortfolioGrid";
import { OperatingProof } from "@/components/home/OperatingProof";
import { GrowthEngine } from "@/components/home/GrowthEngine";
import { AILayer } from "@/components/home/AILayer";
import { OperatingStandard } from "@/components/home/OperatingStandard";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Inspirelabs",
  description:
    "Inspirelabs Solutions Ltd. — the AI-native parent company behind the GrabOn ecosystem. A 360° performance marketing operating system for brands.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <OperatingThesis />
      <PortfolioGrid />
      <OperatingProof />
      <GrowthEngine />
      <AILayer />
      <OperatingStandard />
    </>
  );
}
