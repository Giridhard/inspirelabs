/**
 * Per-platform content for /portfolio detail page.
 * Strict-replicated structure: status (with pipe separator), title, body,
 * bullets[], role_in_ecosystem, urls[], image.
 */

export interface PlatformDetail {
  id: string;
  brand: string;
  status: string; // e.g. "DEMAND SURFACE | ESTABLISHED PLATFORM"
  title: string;
  body: string;
  bullets: string[];
  role: { title: string; body: string };
  urls: string[];
  image: string;
  imageFigmaNode: string;
}

export const PLATFORM_DETAILS: PlatformDetail[] = [
  {
    id: "grabon",
    brand: "GrabOn",
    status: "DEMAND SURFACE | ESTABLISHED PLATFORM",
    title: "High intent demand for commerce discovery.",
    body: "GrabOn is one of India's largest coupon and deal discovery platforms, attracting millions of high-intent users every month. It serves as the primary demand surface for the Inspirelabs ecosystem, channeling commerce interest into measurable brand activations.",
    bullets: [
      "Aggregates coupons and deals across 2,000+ brands and merchants",
      "Drives high-intent traffic from organic search and direct visits",
      "Powers seasonal campaigns and commerce events at scale",
      "Provides real-time demand signals across product categories",
      "Enables affiliate monetization through trusted commerce journeys",
    ],
    role: {
      title: "Role in ecosystem",
      body: "GrabOn is the front door. It captures demand at the moment of purchase intent and routes it across the portfolio, into rewards through GrabCash, distribution through GrabShare, and intelligence through RankDrive.",
    },
    urls: ["www.grabon.in", "www.grabon.com", "www.grabonuae.ae"],
    image: "portfolio-grabon.png",
    imageFigmaNode: "252:1242",
  },
  {
    id: "grabcash",
    brand: "GrabCash",
    status: "REWARDS SURFACE | LIVE",
    title: "Cashback and loyalty that closes the commerce loop.",
    body: "GrabCash turns transactions into repeat behaviour. Verified users earn real cashback on the merchants they already shop, paid out cleanly through server-side attribution. Brands get repeat purchases without paying for them twice.",
    bullets: [
      "Server-side affiliate attribution, no leakage",
      "Real-time payout ledger with audited reconciliation",
      "Embedded inside GrabOn checkout — no separate funnel",
      "Cashback + loyalty in one wallet, one ledger",
      "Zero inventory risk for the operator",
    ],
    role: {
      title: "Role in ecosystem",
      body: "GrabCash is the rewards layer underneath every commerce surface. It converts the demand captured by GrabOn into repeat behaviour, and feeds clean attribution data back into the AI layer.",
    },
    urls: ["www.grabcash.in"],
    image: "portfolio-grabcash.png",
    imageFigmaNode: "252:1324",
  },
  {
    id: "grabshare",
    brand: "GrabShare",
    status: "DISTRIBUTION SURFACE | CREATOR LAYER",
    title: "Creator-led commerce, attributed to the rupee.",
    body: "GrabShare turns verified creators into clean revenue partners. Storefronts, share links, and creator-curated picks all settle into the same attribution graph — so brands see exactly what each creator shipped, without the influencer-industry middlemen.",
    bullets: [
      "Per-creator storefronts with clean revenue share",
      "Native commerce embedded on every creator surface",
      "Programmatic offer curation per audience cluster",
      "Attribution closed at the transaction level",
      "Social commerce, built for the way Indians actually buy",
    ],
    role: {
      title: "Role in ecosystem",
      body: "GrabShare is the distribution multiplier. It extends the operating company into creator surfaces and routes the resulting demand back through GrabOn, GrabCash, and the AI layer.",
    },
    urls: ["www.grabshare.com"],
    image: "portfolio-grabshare.png",
    imageFigmaNode: "252:1399",
  },
  {
    id: "rankdrive",
    brand: "RankDrive",
    status: "INTELLIGENCE SURFACE | LIVE",
    title: "Search visibility, mapped to revenue.",
    body: "RankDrive is the search-revenue operating layer built by the team that runs SEO across 6M+ monthly visitors. Daily ML-prioritised actions, GEO citation tracking, AI-overview presence, and revenue mapping that turns ranking work into measurable outcomes.",
    bullets: [
      "Daily ML-prioritised SEO actions per intent",
      "GEO + AI-overview citation tracking",
      "Revenue mapping per keyword, per market",
      "Programmatic landing-page factory at scale",
      "Built by operators who run the playbook every day",
    ],
    role: {
      title: "Role in ecosystem",
      body: "RankDrive is the intelligence layer that connects organic visibility to revenue across every Inspirelabs platform — and gets productised for everyone else.",
    },
    urls: ["www.rankdrive.com"],
    image: "portfolio-rankdrive.png",
    imageFigmaNode: "252:1474",
  },
  {
    id: "alternatives",
    brand: "Alternatives",
    status: "B2B DISCOVERY SURFACE | LIVE",
    title: "Where software leaders find software.",
    body: "Alternatives.co is the B2B discovery layer of the operating system. 1,100+ verified profiles, 574,000 monthly buyers, free to list, free to evaluate — and vendors pay only when qualified intent reaches them.",
    bullets: [
      "1,100+ verified product profiles across 180 categories",
      "574 K qualified monthly buyers",
      "Intent-priced model — vendors pay on engagement",
      "Editorial reviews, not pay-to-play ranking",
      "Buyer-intent signal piped to vendor CRM",
    ],
    role: {
      title: "Role in ecosystem",
      body: "Alternatives.co extends Inspirelabs into B2B software discovery. It captures intent at the moment of evaluation and feeds it back into the same operating substrate.",
    },
    urls: ["www.alternatives.co"],
    image: "portfolio-alternatives.png",
    imageFigmaNode: "252:1549",
  },
  {
    id: "writegenius",
    brand: "WriteGenius",
    status: "AUTOMATION SURFACE | LIVE",
    title: "Search intent, turned into publish-ready content.",
    body: "WriteGenius is the AI automation layer built for content velocity. Intent-to-brief-to-draft pipelines with editor sign-off built in, so brands publish at scale without losing the editorial voice that makes content rank.",
    bullets: [
      "Intent-to-brief workflow that bypasses prompt-writing",
      "Auto-internal-linking against owned content graphs",
      "Editor sign-off built into every publish path",
      "12 production workflow templates per intent type",
      "Volume, consistency, and discovery growth in one stack",
    ],
    role: {
      title: "Role in ecosystem",
      body: "WriteGenius is the content automation backbone — productised for brands that need editorial throughput at scale without sacrificing brand voice.",
    },
    urls: ["www.writegenius.ai"],
    image: "portfolio-writegenius.png",
    imageFigmaNode: "252:1624",
  },
  {
    id: "grabcredit",
    brand: "GrabCredit",
    status: "FUTURE BET | FOUNDER-LED",
    title: "Embedded credit, built into the operating company.",
    body: "GrabCredit is the next layer of the Inspirelabs operating system. Embedded credit and finance rails for the brands, creators, and merchants already on the network. Founder-led build, shipping 2027.",
    bullets: [
      "Credit underwriting trained on 12 yrs of network data",
      "Embedded into existing operating-brand surfaces",
      "Shipping 2027 — quiet on purpose",
      "Founder-led build, internal partners only",
      "Designed as the financial substrate for the next cohort",
    ],
    role: {
      title: "Role in ecosystem",
      body: "GrabCredit closes the loop. Demand, rewards, distribution, intelligence, automation, and now embedded credit — turning the operating company into a full-stack commerce + finance platform.",
    },
    urls: ["www.grabcredit.ai"],
    image: "portfolio-grabcredit.png",
    imageFigmaNode: "252:1699",
  },
];

export const PORTFOLIO_LOOP = {
  eyebrow: "ONE COMPOUNDING LOOP",
  heading: "Different entry points. One compounding loop.",
  body: "Each platform is a doorway into the same operating system. Demand captured by one brand feeds the next. Data improves every model. Capital from one cohort funds the next. The portfolio compounds because it operates as a system.",
  image: "portfolio-loop.png",
  imageFigmaNode: "252:1734",
};

export const PORTFOLIO_CTA = {
  eyebrow: "BUILD WITH US",
  heading: "Build the next layer of growth with us.",
  body: "We onboard a small number of partners every year — brand operators, media owners, and capital allocators who want to compound with us rather than around us.",
  primaryCta: { label: "Partner with Us", href: "/contact" },
  secondaryCta: { label: "Learn More", href: "/about" },
};
