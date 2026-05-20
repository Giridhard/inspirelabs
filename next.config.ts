import type { NextConfig } from "next";

/**
 * Deploy mode:
 *   DEPLOY_TARGET=github-pages → static export under /inspirelabs basePath
 *   (default unset)            → standard Next.js server, basePath=""
 *
 * The GitHub Actions workflow sets DEPLOY_TARGET=github-pages.
 * Local dev (`npm run dev`) leaves it unset so the site runs at http://localhost:3000/.
 */
const IS_GH_PAGES = process.env.DEPLOY_TARGET === "github-pages";
const BASE_PATH = IS_GH_PAGES ? "/inspirelabs" : "";

const config: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,

  // Static export for GitHub Pages
  ...(IS_GH_PAGES && {
    output: "export",
    basePath: BASE_PATH,
    assetPrefix: BASE_PATH,
    trailingSlash: true,
  }),

  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion", "gsap"],
  },

  images: {
    // GitHub Pages can't run the Next.js image optimizer, so emit plain <img>
    unoptimized: IS_GH_PAGES,
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "cdn.inspirelabs.in" },
      { protocol: "https", hostname: "www.inspirelabs.in" },
    ],
  },

  // Security headers — only applied when running as a Node server.
  // GitHub Pages ignores these (static export drops `headers()`).
  ...(!IS_GH_PAGES && {
    async headers() {
      return [
        {
          source: "/(.*)",
          headers: [
            { key: "X-Content-Type-Options", value: "nosniff" },
            { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
            { key: "X-Frame-Options", value: "SAMEORIGIN" },
            {
              key: "Permissions-Policy",
              value: "camera=(), microphone=(), geolocation=()",
            },
          ],
        },
      ];
    },
  }),
};

export default config;
