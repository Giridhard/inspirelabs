import type { ReactNode } from "react";

export interface PortfolioItem {
  id: string;
  brand: string;
  logo?: string;
  description: string;
  tag: string;
  status: "live" | "shipping" | "incubation" | "stealth";
  meta: string;
  url?: string;
  arr?: string;
  cohort?: string;
}

export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface MetricStat {
  label: string;
  value: string;
  caption?: string;
}

export interface PillarFeature {
  index: string;
  title: string;
  description: string;
  bullets?: string[];
  meta?: string;
  icon?: ReactNode;
}

export interface InvestorEntity {
  name: string;
  caption: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio?: string;
  image?: string;
}
