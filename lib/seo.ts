import type { Metadata } from "next";

const SITE = {
  name: "Inspire Labs",
  description:
    "Inspire Labs is the AI-native parent company behind GrabOn, GrabCash, GrabShare, and RankDrive — a 360° performance marketing system for Brands.",
  // Production: https://www.inspirelabs.in (set via NEXT_PUBLIC_SITE_URL on the prod host).
  // GitHub Pages preview: https://giridhard.github.io/inspirelabs (set in deploy workflow).
  // Local dev: falls back to localhost so links don't 404 in dev.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.DEPLOY_TARGET === "github-pages"
      ? "https://giridhard.github.io/inspirelabs"
      : "https://www.inspirelabs.in"),
  twitter: "@inspirelabs",
  ogImage: "/opengraph-image",
};

export const SITE_META = SITE;

interface PageMetaOpts {
  title: string;
  description?: string;
  path?: string;
  image?: string;
}

export function buildMetadata({
  title,
  description,
  path = "/",
  image,
}: PageMetaOpts): Metadata {
  const fullTitle = title === SITE.name ? title : `${title} — ${SITE.name}`;
  const url = `${SITE.url}${path}`;
  const desc = description ?? SITE.description;

  return {
    metadataBase: new URL(SITE.url),
    title: fullTitle,
    description: desc,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description: desc,
      url,
      siteName: SITE.name,
      images: [{ url: image ?? SITE.ogImage, width: 1200, height: 630 }],
      locale: "en_US",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: desc,
      site: SITE.twitter,
      images: [image ?? SITE.ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    icons: { icon: "/favicon.svg", apple: "/apple-touch-icon.png" },
  };
}
