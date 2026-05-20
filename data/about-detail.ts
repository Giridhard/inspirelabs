export const ABOUT_HERO = {
  eyebrow: "ABOUT",
  heading: "One company built to keep building.",
  accentWords: ["company", "keep"],
  body: "Inspirelabs Solutions Ltd. is the operating company behind the GrabOn ecosystem. Twelve years bootstrapped, profitable, and running the same loop: build a brand, ship it, operate it, compound it.",
  image: "about-hero.png",
  imageFigmaNode: "252:3127",
};

export const ABOUT_BUILDING = {
  eyebrow: "DESIGNED TO KEEP BUILDING",
  heading: "Designed to keep building.",
  body: "Inspirelabs is not a holding company. Every operating brand reports into a single P&L, shares the same growth engine and AI substrate, and is staffed by the same operators. The structure is built so the next cohort is always 12 months out — not five years.",
  bullets: [
    "Single shared engineering, AI, and growth org",
    "Internal operator-mobility between cohorts",
    "Capital from cohort N funds cohort N+1, always",
  ],
  image: "about-1.png",
  imageFigmaNode: "252:3130",
};

export interface AboutStat {
  index: string;
  title: string;
  body: string;
  metric: { label: string; value: string };
}

export const ABOUT_OPERATORS_INTRO = {
  eyebrow: "OPERATOR-FIRST",
  heading: "In an industry of middlemen, we are the operator.",
  accentWord: "we are the operator",
};

export const ABOUT_OPERATOR_STATS: AboutStat[] = [
  {
    index: "01",
    title: "We own the platforms",
    body: "No reselling. Every brand we ship — GrabOn through GrabCredit — is built in-house and operated end to end.",
    metric: { label: "OPERATING BRANDS", value: "7" },
  },
  {
    index: "02",
    title: "We own the substrate",
    body: "Ranking, attribution, AI workflows, finance, customer ops — built once, amortised across every brand.",
    metric: { label: "AGE OF SUBSTRATE", value: "12 yrs" },
  },
  {
    index: "03",
    title: "We own the P&L",
    body: "Single consolidated balance sheet, single shared treasury, single capital allocation committee.",
    metric: { label: "OUTSIDE CAPITAL", value: "₹0" },
  },
  {
    index: "04",
    title: "We own the outcome",
    body: "Every operator runs a cohort against a 5-year return curve. Annual metrics are tracked. Annual metrics are not the goal.",
    metric: { label: "CADENCE", value: "5-yr cohorts" },
  },
];

export const ABOUT_FOUNDER = {
  eyebrow: "FOUNDER LED. OPERATOR BUILT.",
  heading: "Founder led. Operator built.",
  body: "Inspirelabs is led by founder and CEO Ashok Reddy. The company is operated by a flat team of operators who own P&Ls, ship cohorts, and stay in the work — the way the company was started.",
  signatureLine: "Ashok Reddy · Founder & CEO",
  image: "about-founder.png",
  imageFigmaNode: "252:3232",
};

export const ABOUT_PARENT = {
  eyebrow: "A PARENT COMPANY",
  heading: "A parent company designed for compounding.",
  accentWord: "A parent company",
  body: "Inspirelabs sits above the operating brands as the holding entity, the engineering org, the AI lab, and the capital allocator. The structure is the moat: every new brand inherits the system that took twelve years to build.",
  image: "about-2.png",
  imageFigmaNode: "252:3148",
};
