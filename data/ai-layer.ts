import type { PillarFeature } from "@/types";

export const AI_HERO = {
  eyebrow: "AI LAYER",
  title: "Agentic workflows for the operating company.",
  copy:
    "AI is not a product we sell. It is the substrate every operating brand runs on — ranking, merchandising, finance, support — wired into the work, not bolted onto it.",
};

export const AI_PILLARS: PillarFeature[] = [
  {
    index: "01",
    title: "Ranking",
    description:
      "Ranking models trained nightly on first-party clickstream. Outpaces generic LLM scoring on commercial-intent CTR by 3-5x.",
    bullets: ["Real-time retraining pipelines", "Closed-loop with merchandising agents", "Per-market ranker shards"],
  },
  {
    index: "02",
    title: "Merchandising",
    description:
      "Autonomous merch agents curate offers, prices, and creative — bound by margin floors and brand guardrails set by operators.",
    bullets: ["Margin-aware decisioning", "Inventory-aware copy generation", "Multi-objective optimization"],
  },
  {
    index: "03",
    title: "Operations",
    description:
      "Agent swarms collapse forecasting, reporting, and finance ops from weeks to hours. Humans approve, agents execute.",
    bullets: ["Forecast-to-cash agents", "Auto-reconciled cohort P&Ls", "Always-on anomaly detection"],
  },
  {
    index: "04",
    title: "Customer",
    description:
      "Customer-facing agents that hold context across surfaces — web, app, email, chat — and escalate to humans on policy edge.",
    bullets: ["Cross-surface memory graph", "Tone-tuned per brand", "Human handoff with audit trail"],
  },
];

export const AI_CASES = [
  {
    title: "Forecast cycle: 14 days → 6 hours",
    detail:
      "Replaced a manual finance close with an agent swarm that reconciles cohort P&L, flags anomalies, and ships board-ready reporting on day one.",
  },
  {
    title: "Coupon discovery: 4x conversion lift",
    detail:
      "Ranking model trained on first-party clickstream now outperforms the prior heuristic engine by 4x on commercial-intent CTR.",
  },
  {
    title: "Editorial throughput: 6x output, fewer editors",
    detail:
      "AI-assisted drafting pipeline lets a desk of 9 editors ship the output of the legacy 54-person desk — at higher Lighthouse and SEO scores.",
  },
];
