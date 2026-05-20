import type { MetadataRoute } from "next";
import { NAV } from "@/data/nav";
import { SITE_META } from "@/lib/seo";

// Required by `output: 'export'` so this route emits a static file at build time.
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const date = new Date();
  return NAV.map((item) => ({
    url: `${SITE_META.url}${item.href}`,
    lastModified: date,
    changeFrequency: "weekly",
    priority: item.href === "/" ? 1 : 0.7,
  }));
}
