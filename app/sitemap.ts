import type { MetadataRoute } from "next";
import { NAV } from "@/data/nav";
import { SITE_META } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const date = new Date();
  return NAV.map((item) => ({
    url: `${SITE_META.url}${item.href}`,
    lastModified: date,
    changeFrequency: "weekly",
    priority: item.href === "/" ? 1 : 0.7,
  }));
}
