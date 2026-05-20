import type { NavItem } from "@/types";

/**
 * Navigation order matches Figma (Investors removed).
 * 7 primary links, no CTA button in the nav.
 */
export const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Growth Engine", href: "/growth-engine" },
  { label: "AI Layer", href: "/ai-layer" },
  { label: "Culture", href: "/culture" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
