# Inspire Labs

The premium brand site for **Inspirelabs Solutions Pvt. Ltd.** — parent company of GrabOn, GrabCash, GrabShare, RankDrive and the next cohort of operating brands.

Built as a production-grade, animated, motion-heavy Next.js 15 application with Lenis smooth scrolling, GSAP ScrollTrigger, Framer Motion, and React Three Fiber.

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 (App Router, RSC + Edge runtime where possible) |
| Language | TypeScript (strict) |
| Styling | TailwindCSS 3.4 + custom design system + `tailwind-merge` + `cva` |
| Animation | Framer Motion 11 · GSAP 3 + ScrollTrigger · Lenis 1.1 |
| 3D | Three.js + `@react-three/fiber` + `@react-three/drei` |
| Icons | Lucide |
| Fonts | Inter (variable), Instrument Serif (display), JetBrains Mono |

---

## Getting started

```bash
cp .env.example .env.local
npm install
npm run dev
```

Then visit [http://localhost:3000](http://localhost:3000).

### Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Local dev server with HMR |
| `npm run build` | Production build (`.next/`) |
| `npm run start` | Run the production build |
| `npm run typecheck` | `tsc --noEmit` strict type checking |
| `npm run lint` | ESLint (Next.js + TypeScript rules) |
| `npm run format` | Prettier with Tailwind plugin |

### Environment

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL (used by SEO, sitemap, OG image) |
| `NEXT_PUBLIC_BRAND` | Brand name string |
| `NEXT_PUBLIC_ANALYTICS_ID` | Optional analytics ID slot |
| `CONTACT_INBOX` | Inbox to route the contact form to (wire to Resend/Postmark/SendGrid) |

---

## Project layout

```
app/
  layout.tsx               Root layout + providers + chrome
  page.tsx                 HOME
  portfolio/page.tsx       PORTFOLIO
  growth-engine/page.tsx   GROWTH ENGINE
  ai-layer/page.tsx        AI LAYER (3D scene)
  culture/page.tsx         CULTURE + open roles
  investors/page.tsx       INVESTORS + IR reports
  about/page.tsx           ABOUT + timeline
  founder-letter/page.tsx  FOUNDER LETTER
  contact/page.tsx         CONTACT form
  api/contact/route.ts     Contact API (Edge runtime)
  sitemap.ts robots.ts opengraph-image.tsx
  not-found.tsx globals.css

components/
  chrome/         Navbar, MobileMenu, Footer, Loader, Cursor, PageTransition, ScrollProgress
  motion/         Reveal, SplitText, MagneticButton, ParallaxImage, MarqueeRow,
                   AnimatedNumber, MaskReveal, GradientMesh, NoiseOverlay, ScrollScene
  ui/             Button, Badge, Pill, SectionLabel, BrandWordmark, PortfolioLogo
  shared/         PageHero, PillarGrid, MetricsRow
  home/           Hero, Manifesto, PortfolioStrip, GrowthEngineTeaser,
                   AILayerTeaser, CultureTeaser, InvestorsStrip,
                   FounderLetterTeaser, CTA
  ai-layer/       AgentField (R3F)
  contact/        ContactForm

providers/        AppProviders, SmoothScrollProvider (Lenis),
                   CursorProvider, MotionProvider

hooks/            useLenis, useMagnetic, useMouse, useScrollProgress,
                   useReducedMotion, useDeviceSize

lib/              cn, easings, gsap, animations, seo

data/             nav, portfolio, home, investors, growth-engine,
                   ai-layer, culture, founder

types/            shared TypeScript interfaces

styles/, public/  CSS tokens, favicon, OG assets
```

---

## Design system

Defined in `tailwind.config.ts` and `app/globals.css`.

- **Cream** family — page surface (`#FBF7F1` → `#C5AF8E`)
- **Ink** family — text + dark surfaces (`#1F1B16` core)
- **Ember** family — accent (`#E85D2F` core) — never used as a primary color, only as a highlight
- **Midnight** family — footer and inverse sections (`#111634` core)

Type scale uses fluid `clamp()` for editorial breathing room. Easings are codified in `lib/easings.ts` and re-exported through CSS custom properties (`--ease-editorial`, etc.).

---

## Animation principles

| Pattern | Where it's used |
|---|---|
| Word-by-word fade-up on view enter | Hero, section titles |
| Mask reveal (clip-path) | Loader exit, route transitions |
| Magnetic hover | Buttons, primary CTAs |
| Scroll parallax (image + container) | Editorial photos in HOME/Culture/Growth |
| Sticky reveal cards | Section transitions |
| Marquee (CSS keyframes) | Footer wordmarks |
| AnimatedNumber (Framer `animate()`) | Metrics |
| Cursor swap (mix-blend-difference) | Anywhere `pointer:fine` |
| Lenis-driven smooth scroll | Site-wide, suspended for `prefers-reduced-motion` |
| ScrollTrigger.proxy → Lenis | GSAP timelines stay in sync with Lenis |
| R3F particle field + wireframe orb | AI Layer hero |

All animations honor `prefers-reduced-motion`: Lenis suspends, Framer falls back to `MotionConfig.reducedMotion="always"`, and the custom cursor disables itself.

---

## Performance posture

- App Router RSC by default. `"use client"` only where motion or interactivity demands it.
- `next/font` for all type families with `display: swap`.
- `dynamic(() => …, { ssr: false })` for the 3D R3F scene so it never blocks the first paint.
- `next/image` with AVIF/WebP, fill layout, and proper `sizes`.
- `optimizePackageImports` enabled for `lucide-react`, `framer-motion`, `gsap`.
- All `will-change-transform` declarations scoped to animating elements only.
- No layout-shift inducing motion (we animate `transform` + `opacity` only).
- Reduced-motion users get an effectively static site that still passes Lighthouse a11y/perf.

---

## SEO

- `app/sitemap.ts` and `app/robots.ts` auto-generated from `data/nav.ts`.
- `app/opengraph-image.tsx` produces a 1200×630 OG card on the edge.
- `lib/seo.ts → buildMetadata()` handles per-page title/description, Twitter cards, canonicals.
- `JSON-LD Organization` schema injected from `app/layout.tsx`.

---

## Accessibility

- Skip-to-main link at the top of every page.
- All interactive elements keyboard-reachable with visible `:focus-visible` rings.
- `aria-labelledby` on every section, semantic landmarks (`<main>`, `<nav>`, `<footer>`).
- `prefers-reduced-motion` honored everywhere.
- Custom cursor suppressed for coarse pointers (touch).

---

## Deploy

This is a stock Next.js 15 app. Deploy to **Vercel** (recommended) in one click:

```bash
vercel --prod
```

Or any host that supports Next.js 15 (Cloudflare Pages, Netlify, AWS Amplify). The contact route uses the Edge runtime and works on Vercel, Cloudflare, and Netlify.

To wire the contact form to a real inbox, edit `app/api/contact/route.ts` and call your provider of choice (the Resend/Postmark/SendGrid call site is marked).

---

## Roadmap (post-launch)

These pages ship complete on day one. The next iterations will:

1. Pull the actual portfolio photography from `public/images/portfolio/*` once exported from Figma.
2. Layer GSAP horizontal-scroll pinning on `/portfolio` for case-study deep dives.
3. Add `MDX` for the founder letter + investor reports.
4. Connect the contact form to Resend with rate-limiting via Upstash.
5. Add a `/press` page once we open up press relations.
