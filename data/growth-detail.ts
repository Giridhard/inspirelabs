/**
 * /growth-engine detail page content — Figma 252:3353.
 * Each pillar section has identical structure with different content.
 */

export interface PillarDeepDiveData {
  index: string; // "01", "02", etc
  slug: string; // for tab nav id
  title: string;
  body: string;
  outcomeHeading: string;
  outcomes: string[];
  poweredBy: string[];
  image: string;
}

export const PILLARS: PillarDeepDiveData[] = [
  {
    index: "01",
    slug: "awareness",
    title: "Awareness",
    body: "Inspirelabs drives visibility and recall through influencer campaigns, creator led distribution, social media campaigns, and media promotions. The goal is not vanity reach. The goal is to create relevant visibility where the next buyer already spends attention.",
    outcomeHeading: "Show up where the audience already is.",
    outcomes: ["Reach", "Recall", "Category visibility", "Brand familiarity", "Top of funnel demand creation"],
    poweredBy: ["GrabOn", "GrabShare", "Partner networks", "Creator led distribution"],
    image: "growth-pillar-1.png",
  },
  {
    index: "02",
    slug: "discovery",
    title: "Discovery",
    body: "Inspirelabs helps brands get found at the moment of intent through search visibility, SEO, GEO, AI overview presence, and software comparison surfaces. Discovery is where intent becomes a decision.",
    outcomeHeading: "Be found at the moment of intent.",
    outcomes: ["Search visibility", "GEO presence", "AI overview citations", "Product comparison", "Software discovery"],
    poweredBy: ["RankDrive", "WriteGenius", "Alternatives.co", "Search ecosystem"],
    image: "growth-pillar-2.png",
  },
  {
    index: "03",
    slug: "engagement",
    title: "Engagement",
    body: "Inspirelabs keeps users active through rewards, cashback, creator led commerce, personalised offers, and lifecycle loops that build habit around brand touchpoints. Engagement is where trust compounds.",
    outcomeHeading: "Turn interactions into habits.",
    outcomes: ["Cashback loops", "Repeat purchase", "Creator commerce", "Lifecycle messaging", "Loyalty habits"],
    poweredBy: ["GrabCash", "GrabShare", "Lifecycle rails", "Creator commerce"],
    image: "growth-pillar-3.png",
  },
  {
    index: "04",
    slug: "acquisition",
    title: "Acquisition",
    body: "Inspirelabs converts attention into transactions through high intent surfaces, affiliate commerce, coupon driven conversion, embedded finance, and performance measurable at the transaction level. Acquisition is where revenue is booked.",
    outcomeHeading: "Convert intent into measurable revenue.",
    outcomes: ["Transactions", "Server side attribution", "Coupon driven conversion", "Embedded finance", "Gross profit measurable"],
    poweredBy: ["GrabOn", "GrabShare", "Performance media", "Affiliate rails"],
    image: "growth-pillar-4.png",
  },
];

export interface Capability {
  iconKey: "user-network" | "search" | "cart" | "rewards" | "shop" | "handshake" | "ai-chip" | "ai-text";
  title: string;
  body: string;
  width?: "full" | "fixed";
}

export const CAPABILITIES: Capability[] = [
  // Row 1 (3 equal flex-1)
  { iconKey: "user-network", title: "360° Performance Marketing", body: "End to end marketing execution across paid, organic, affiliate, and partnership channels. Structured around measurable outcomes, not activity." },
  { iconKey: "search", title: "Search and Discovery", body: "SEO, GEO, SGE, ASO, keyword intelligence, and content systems that ensure brands are found when users search, compare, or ask." },
  { iconKey: "cart", title: "Creator and Social Commerce", body: "Creator storefronts, influencer campaigns, social distribution, and partner led commerce that turns audiences into buyers." },
  // Row 2 (3 equal flex-1)
  { iconKey: "rewards", title: "Rewards and Retention", body: "Cashback, merchant funded rewards, lifecycle campaigns, and engagement loops that drive repeat purchase and long term retention." },
  { iconKey: "shop", title: "Merchant Growth", body: "Merchant onboarding, activation, offer management, and performance tracking across the GrabOn ecosystem." },
  { iconKey: "handshake", title: "Strategic Partnerships", body: "Distribution partnerships, co-marketing, affiliate networks, and ecosystem integrations that expand reach and create shared growth." },
  // Row 3 (2 fixed-400 cards)
  { iconKey: "ai-chip", title: "Agentic AI Ops", body: "AI automated research, content operations, campaign planning, reporting, forecasting, and decision support that reduce manual work and improve execution speed.", width: "fixed" },
  { iconKey: "ai-text", title: "AI Native Operating Layer", body: "The foundational AI infrastructure that connects data, workflows, and decision systems across all pillars and platforms.", width: "fixed" },
];

export const COMPOUNDS = {
  eyebrow: "HOW IT COMPOUNDS",
  heading: "Each pillar feeds the next.",
  body: "Awareness improves discovery. Discovery creates high intent entry points. Engagement brings users back. Acquisition converts demand into revenue. The AI layer connects the system by automating research, content, reporting, forecasting, and decision support.",
  image: "growth-each-pillar.png",
};

export const GROWTH_CTA = {
  eyebrow: "Get in touch",
  headingAccent: "Bring the operating engine",
  headingRest: " to your brand.",
  body: "If you are building demand, improving discovery, increasing engagement, or converting users more efficiently, Inspirelabs can route you to the right platform and operating team.",
  ctaLabel: "Get Started",
  ctaHref: "/contact",
  image: "growth-cta.png",
};
