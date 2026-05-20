/**
 * Seven operating platforms, as defined in Figma.
 * Order, tags, copy, and metrics all match the source design.
 */

export interface OperatingPlatform {
  id: string;
  index: string;
  brand: string;
  brandColor?: string;
  tag: string;
  status: "live" | "shipping" | "future";
  description: string;
  url?: string;
  stats: { label: string; value: string; accent?: string }[];
  meta?: { label: string; value: string; accent?: string }[];
}

export const PORTFOLIO: OperatingPlatform[] = [
  {
    id: "grabon",
    index: "01",
    brand: "GrabOn",
    tag: "FLAGSHIP - LIVE SINCE 2013",
    status: "live",
    url: "www.grabon.in",
    description:
      "India's most-trusted destination for verified deals. More than six million shoppers come to GrabOn every month to find offers from 3,800+ brands across travel, fashion, food, electronics, recharges, and OTT. Twelve years of authority compounded into one commerce-intent network, and the product people come back to.",
    stats: [
      { label: "SHOPPERS / MO", value: "6", accent: "M+" },
      { label: "BRANDS", value: "3,800", accent: "+" },
      { label: "SAVINGS UNLOCKED", value: "₹2,700", accent: "Cr+" },
      { label: "LIVE SINCE", value: "2013" },
    ],
  },
  {
    id: "grabcash",
    index: "02",
    brand: "GrabCash",
    tag: "SHIPPING NOW",
    status: "shipping",
    url: "www.grabcash.in",
    description:
      "Affiliate income, without the influencer industry. Students, homemakers, and everyday creators share verified deals with their network, and earn a real cut when their network shops. No upfront cost. No inventory. No follower threshold.",
    stats: [],
    meta: [
      { label: "CATEGORY", value: "Performance affiliate" },
      { label: "ATTRIBUTION", value: "Server-side" },
    ],
  },
  {
    id: "grabshare",
    index: "03",
    brand: "GrabShare",
    tag: "CREATOR LAYER",
    status: "live",
    url: "www.grabshare.com",
    description:
      "A creator-led storefront where verified voices curate the products they actually use, brands attribute revenue cleanly, and audiences buy with the trust that turned the creator into one. Social commerce, built for the way Indians actually buy.",
    stats: [],
    meta: [
      { label: "CATEGORY", value: "Creator commerce" },
      { label: "MODEL", value: "Revenue-share" },
    ],
  },
  {
    id: "rankdrive",
    index: "04",
    brand: "RankDrive",
    tag: "INTELLIGENCE",
    status: "live",
    url: "www.rankdrive.com",
    description:
      "Keywords mapped to rupees. The search-revenue operating layer for growth teams, daily ML-prioritised actions, GEO citations, AI-overview presence. Built by the team that runs SEO across 6M+ monthly visitors, then productised for everyone else.",
    stats: [],
    meta: [
      { label: "CATEGORY", value: "Revenue, not rankings" },
      { label: "BUILT FOR", value: "Search at scale" },
    ],
  },
  {
    id: "alternatives",
    index: "05",
    brand: "Alternatives.co",
    tag: "ALTERNATIVES.CO",
    status: "live",
    url: "www.alternatives.co",
    description:
      "Where software leaders find software. 1,100+ verified product profiles, 574,000 monthly buyers, free to list, free to evaluate. Vendors pay only when qualified intent reaches them. The discovery layer for every modern B2B software decision.",
    stats: [],
    meta: [
      { label: "SOFTWARE PROFILES", value: "1,100+" },
      { label: "BUYERS/MO", value: "574 K", accent: "K" },
    ],
  },
  {
    id: "writegenius",
    index: "06",
    brand: "WriteGenius",
    tag: "AI AUTOMATION",
    status: "live",
    url: "www.writegenius.ai",
    description:
      "Search intent, turned into publish-ready content. WriteGenius helps brands plan, create, and optimize SEO-led content at speed, using AI-assisted workflows built for volume, consistency, and discovery growth.",
    stats: [],
    meta: [
      { label: "CATEGORY", value: "AI automation" },
      { label: "BUILT FOR", value: "Content creation at scale" },
    ],
  },
  {
    id: "grabcredit",
    index: "07",
    brand: "GrabCredit",
    tag: "FUTURE BET",
    status: "future",
    url: "www.grabcredit.ai",
    description: "",
    stats: [],
    meta: [
      { label: "SHIPPING", value: "2027" },
      { label: "STATUS", value: "Founder-led build" },
    ],
  },
];

export const NEXT_PLATFORM = {
  index: "?",
  label: "NEXT · 2026",
  caption: "Quiet on purpose",
  description:
    "The portfolio keeps expanding. Inspirelabs continues to build new platforms that help brands grow, reach customers, deepen engagement, and unlock new revenue layers. Every new build strengthens the same ecosystem of demand, rewards, intelligence, automation, and merchant growth.",
  meta: [
    { label: "SHIPPING", value: "2026" },
    { label: "STATUS", value: "Founder-led build" },
  ],
};
