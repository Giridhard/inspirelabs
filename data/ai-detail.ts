/**
 * /ai-layer detail page content — Figma 252:3924.
 */

export const AI_HERO = {
  eyebrow: "AI LAYER",
  heading: "Agentic workflows for GTM execution.",
  accentWord: "Agentic workflows",
  body:
    "The AI layer at Inspirelabs is the execution backbone. It converts repeatable work into automated, improving loops across content, search, campaigns, reporting, and decision support — not as a feature, but as the substrate every operating brand runs on.",
  image: "ai-hero.png",
  imageFigmaNode: "252:3994",
};

export const AI_QUOTE = {
  text: "AI should make the operating company faster, cheaper, and more accountable.",
  attribution: "Operating principle, 2024",
};

export const AI_BUILT_WITH = {
  eyebrow: "BUILT WITH",
  partners: ["RankDrive", "WriteGenius"],
  caption: "Production AI workflows running inside the operating brands every day.",
};

export const AI_LOOPS_INTRO = {
  eyebrow: "EXECUTION LOOPS",
  heading: "Six execution loops that run across the company.",
  accentWord: "Six execution loops",
  body: "Every loop is owned end to end by an operator. The AI inside each loop is bound by margin floors, brand guardrails, and human sign-off on the policy edge. Agents execute; humans decide.",
  image: "ai-viz.png",
  imageFigmaNode: "252:4043",
};

export interface AILoop {
  index: string;
  title: string;
  body: string;
  metric: { label: string; value: string };
}

export const AI_LOOPS: AILoop[] = [
  {
    index: "01",
    title: "Workflow automation",
    body: "Repeatable cross-tool sequences — onboarding a brand, launching a campaign, closing a cohort — collapsed from days to minutes.",
    metric: { label: "AVG CYCLE", value: "−92%" },
  },
  {
    index: "02",
    title: "Lookalike modelling",
    body: "Custom audience expansion from first-party clickstream, refreshed nightly, deployed across surfaces the same morning.",
    metric: { label: "REACH LIFT", value: "3.4×" },
  },
  {
    index: "03",
    title: "Content operations",
    body: "Intent-to-brief-to-draft pipeline with editor sign-off. Nine editors now ship the output of the legacy 54-person desk.",
    metric: { label: "THROUGHPUT", value: "6×" },
  },
  {
    index: "04",
    title: "Engineering loop",
    body: "Spec-to-PR pipelines, autonomous test generation, and review co-pilots embedded in the engineering org's day.",
    metric: { label: "SHIPPING VELOCITY", value: "+44%" },
  },
  {
    index: "05",
    title: "Reporting & recording",
    body: "Forecast-to-cash agents that reconcile cohort P&L, flag anomalies, and ship board-ready reporting on day one.",
    metric: { label: "CLOSE CYCLE", value: "14d → 6h" },
  },
  {
    index: "06",
    title: "Partner support",
    body: "Cross-surface customer agents with audited human handoff. Faster response time, fewer escalations.",
    metric: { label: "FIRST-RESPONSE", value: "< 90s" },
  },
];

export const AI_CTA = {
  eyebrow: "BRING YOUR BRAND ON",
  heading: "AI that runs alongside your operators.",
  accentWord: "AI that runs alongside",
  body: "We plug the AI layer into the brands we onboard — and we operate it alongside your team for the first 90 days. No black-box vendor relationship. Operator to operator.",
  cta: { label: "Partner with Us", href: "/contact" },
};
