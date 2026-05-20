# Inspirelabs Website — Production Deployment Guide

**Target site:** `https://www.inspirelabs.in/`
**Codebase:** Next.js 15 (App Router) · React 18 · TypeScript · Tailwind 3.4
**Author:** Engineering — handed off to Admin / DevOps team

This document gives your team **everything** needed to take the codebase from this zip and ship it to production. Read sections 1–3 first; then pick one of the three deployment paths in section 4 based on your hosting.

---

## 1. What's in this package

```
inspirelabs-website/
├── app/                  ← Next.js App Router pages (/, /about, /portfolio, ...)
├── components/           ← All React components
│   ├── home/             ← 9 home page sections
│   ├── portfolio/        ← Portfolio detail
│   ├── growth-engine/    ← Growth engine pillars
│   ├── ai-layer/         ← AI layer sections
│   ├── about/            ← About sections
│   ├── culture/          ← Culture sections
│   ├── contact/          ← Contact form + paths
│   ├── shared/           ← DetailPageHero etc.
│   └── chrome/           ← Navbar, Footer, Loader, MobileMenu
├── public/figma/         ← All Figma-exported image assets (~135 MB)
├── lib/                  ← SEO helpers, utilities
├── providers/            ← Lenis smooth scroll + GSAP context
├── styles/               ← Tailwind globals
├── .env.example          ← Environment variable template
├── DEPLOYMENT.md         ← This file
├── README.md             ← Quick-start
├── package.json          ← Dependencies + scripts
├── next.config.ts        ← Next.js config (security headers, image domains)
├── tailwind.config.ts    ← Design tokens (colors, fonts, container width)
└── tsconfig.json         ← TypeScript config
```

A pre-built `.next/` directory may also be included — see "Skip the build" below.

---

## 2. System requirements

| Requirement | Minimum | Notes |
|---|---|---|
| Node.js | **20.x LTS** or higher | Tested on 20.x and 24.x. Use 20 LTS in production for max stability. |
| npm | 10.x+ | Or use `pnpm` / `yarn` if your team prefers |
| RAM (build) | 2 GB free | Next.js build is CPU-bound but memory-light |
| Disk | 500 MB | Includes node_modules (~250 MB) + .next output |
| OS | Any (Linux recommended) | macOS / Windows OK for dev only |

**Verify before deploying:**
```bash
node -v   # must be >= v20.0.0
npm -v    # must be >= 10.0.0
```

---

## 3. Environment variables

Copy `.env.example` to `.env.production` (or `.env.local` for local dev) and fill in:

| Variable | Required | Default | Description |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | yes | `https://www.inspirelabs.in` | Used in canonical tags, sitemap, OG tags |
| `NEXT_PUBLIC_BRAND` | no | `Inspire Labs` | Brand name shown in some chrome |
| `NEXT_PUBLIC_ANALYTICS_ID` | no | _(empty)_ | Plug in GA4 / Plausible / Posthog ID when ready |
| `CONTACT_INBOX` | no | `hello@inspirelabs.co` | Where contact form submissions are mailed to. **Verify this mailbox is live** — see Section 7. |

⚠️ **Security:** `.env.production` must NEVER be committed to git. The `.gitignore` already excludes it. Set these via your host's secrets UI (Vercel env vars, systemd EnvironmentFile, Docker `-e`, etc.).

---

## 4. Pick a deployment path

Three options ranked by simplicity:

### Option A — Vercel (Recommended, 10 min)

Next.js is made by Vercel; this is the path of least resistance and gets you ISR, image optimization, edge functions for free.

1. **Create Vercel account** at https://vercel.com/signup (free Hobby tier works for staging; Pro for production).
2. **Import the repo** — easiest is from GitHub:
   - Push this code to a GitHub repo (we've already done this — see the URL given to you).
   - In Vercel, click **Add New → Project → Import** → pick the repo.
3. **Framework preset:** Vercel auto-detects "Next.js" — leave defaults.
4. **Set env vars** (Project Settings → Environment Variables):
   - `NEXT_PUBLIC_SITE_URL` = `https://www.inspirelabs.in`
   - `CONTACT_INBOX` = your support inbox
   - (Other vars from `.env.example` as needed)
5. **Deploy** — Vercel builds and gives you a `*.vercel.app` preview URL within ~2 min.
6. **Verify the preview** on every page:
   - `/` (home)
   - `/portfolio` `/growth-engine` `/ai-layer` `/about` `/culture` `/contact` `/founder-letter`
   - Check the contact form, all images load, mobile menu works.
7. **Add custom domain** — Project Settings → Domains → add `www.inspirelabs.in` and `inspirelabs.in`.
8. **DNS cutover** (see Section 5) — point `www.inspirelabs.in` to Vercel.

**Rollback:** Vercel keeps every deploy. Production tab → click any prior deploy → "Promote to Production."

---

### Option B — VPS / Bare-metal Node server (PM2 + nginx)

For teams that own a Linux VPS (DigitalOcean, AWS EC2, Hetzner, your existing inspirelabs.in server).

#### B.1 — Server prep

```bash
# Install Node 20 LTS (Ubuntu/Debian)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2 globally
sudo npm install -g pm2
```

#### B.2 — Deploy the app

```bash
# Copy this zip to the server, then:
unzip inspirelabs-website-v1.0.0.zip -d /var/www/
cd /var/www/inspirelabs-website

# Install production deps only
npm ci --omit=dev

# Set env vars
cp .env.example .env.production
nano .env.production   # edit NEXT_PUBLIC_SITE_URL, CONTACT_INBOX, etc.

# Build (if .next/ wasn't included)
npm run build

# Start with PM2 on port 3000
pm2 start npm --name inspirelabs -- run start
pm2 save
pm2 startup   # follow the printed instructions to enable boot start
```

#### B.3 — nginx reverse proxy

Create `/etc/nginx/sites-available/inspirelabs.in`:

```nginx
server {
    listen 80;
    listen [::]:80;
    server_name www.inspirelabs.in inspirelabs.in;
    return 301 https://www.inspirelabs.in$request_uri;
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name www.inspirelabs.in;

    # SSL — use Let's Encrypt via certbot
    ssl_certificate     /etc/letsencrypt/live/www.inspirelabs.in/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/www.inspirelabs.in/privkey.pem;

    # Security
    add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;

    # Proxy to Next.js
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        proxy_read_timeout 60s;
    }

    # Cache static assets
    location /_next/static/ {
        proxy_pass http://127.0.0.1:3000;
        proxy_cache_valid 200 365d;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/inspirelabs.in /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx

# Get SSL cert
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d www.inspirelabs.in -d inspirelabs.in
```

**Rollback:** Keep the previous version zipped in `/var/www/inspirelabs-website.bak`. If a deploy goes bad: `pm2 stop inspirelabs && mv /var/www/inspirelabs-website{,-broken} && mv /var/www/inspirelabs-website.bak /var/www/inspirelabs-website && pm2 start inspirelabs`.

---

### Option C — Docker

If you run a container orchestrator (Kubernetes, ECS, Coolify, Dokku).

Create `Dockerfile` in the project root:

```dockerfile
# syntax=docker/dockerfile:1.6
FROM node:20-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci --omit=dev

FROM node:20-alpine AS builder
WORKDIR /app
COPY . .
COPY --from=deps /app/node_modules ./node_modules
RUN npm ci
RUN npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production PORT=3000
RUN addgroup -g 1001 -S nodejs && adduser -S nextjs -u 1001

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

USER nextjs
EXPOSE 3000
CMD ["npm", "start"]
```

Build & run:

```bash
docker build -t inspirelabs-website:v1.0.0 .
docker run -d --name inspirelabs \
  -p 3000:3000 \
  -e NEXT_PUBLIC_SITE_URL=https://www.inspirelabs.in \
  -e CONTACT_INBOX=hello@inspirelabs.co \
  --restart unless-stopped \
  inspirelabs-website:v1.0.0
```

Front this with nginx / Cloudflare / your existing ingress.

---

## 5. DNS cutover for www.inspirelabs.in

**This is the riskiest step. Plan the cutover window (15-min window, low-traffic time).**

### If deploying to Vercel
1. Add `www.inspirelabs.in` and `inspirelabs.in` to your Vercel project.
2. Vercel shows you the DNS records to set. Typically:
   - `CNAME www → cname.vercel-dns.com`
   - `A @ → 76.76.21.21` (apex/root)
3. In your DNS provider (GoDaddy, Cloudflare, Route53), update these records.
4. **Lower TTL to 300 (5 min) 24 hours before cutover** — gives you fast rollback.
5. After cutover, verify with `dig www.inspirelabs.in` and a curl from outside your network.

### If deploying to VPS (same server)
1. Note your server's public IP.
2. DNS: `A www → <server IP>` and `A @ → <server IP>`.
3. Same TTL strategy as above.

### Rollback DNS
If the new site has a critical bug post-cutover: change the DNS record back to the old IP/CNAME. With TTL=300, traffic shifts back within ~5 minutes.

---

## 6. Pre-flight checklist (run BEFORE cutover)

On the staging URL (`*.vercel.app` or staging.inspirelabs.in or whatever):

- [ ] `/` loads in < 3 seconds (test from India + global)
- [ ] All 8 pages render: `/`, `/portfolio`, `/growth-engine`, `/ai-layer`, `/about`, `/culture`, `/contact`, `/founder-letter`
- [ ] Every image loads (no broken `<img>` tags). Open DevTools → Network → filter "img" → look for 404s.
- [ ] Mobile menu opens/closes correctly (test on real phone or DevTools mobile viewport)
- [ ] Contact form: submit a test message — confirm it routes to `CONTACT_INBOX`
- [ ] Newsletter / mailto links open the email client correctly
- [ ] `view-source:` shows `<title>` and `<meta description>` filled in for every page
- [ ] `/sitemap.xml` lists all pages, with `https://www.inspirelabs.in` as the canonical URL prefix
- [ ] `/robots.txt` allows crawling
- [ ] `/opengraph-image` returns a 1200x630 PNG
- [ ] Lighthouse audit: Performance ≥ 85, Accessibility ≥ 95, SEO ≥ 95
- [ ] No console errors on any page (DevTools → Console)
- [ ] No CSP/CORS warnings

---

## 7. Things you (admin) need to verify or change

1. **Email mailboxes** — the site currently mails to `hello@inspirelabs.co`, `careers@inspirelabs.co`, `press@inspirelabs.co`. Verify:
   - Do those mailboxes exist and are monitored?
   - If your team uses `@inspirelabs.in` addresses instead, search-and-replace `inspirelabs.co` → `inspirelabs.in` in `/components/contact/`, `/components/chrome/Footer.tsx`, `/components/chrome/MobileMenu.tsx`, `/app/about/page.tsx`, `/app/culture/page.tsx`.
2. **Analytics** — `NEXT_PUBLIC_ANALYTICS_ID` is empty. Plug in your GA4 measurement ID (`G-XXXXXXXX`) or Plausible/Posthog hostname before launch. The wiring is stubbed in `lib/seo.ts` — pull in your provider's snippet in `app/layout.tsx`.
3. **Favicons** — replace `/public/favicon.svg` and `/public/apple-touch-icon.png` if you have new ones.
4. **Open Graph image** — currently generated dynamically by `/app/opengraph-image.tsx`. If you want a static custom image, replace it.
5. **Founder portrait** — `/public/figma/founder-portrait.png` and `/public/figma/about-founder.png` — confirm these are licensed/approved for production use.
6. **CDN domains** — `next.config.ts` allows `cdn.inspirelabs.in` and `images.unsplash.com`. Add more hostnames here if you serve images from elsewhere.

---

## 8. Useful commands cheat sheet

```bash
# Local dev (developers only)
npm install
npm run dev              # localhost:3000

# Type check (CI)
npm run typecheck

# Lint
npm run lint

# Production build
npm run build
npm start                # serves built app on port 3000

# Tail logs (PM2)
pm2 logs inspirelabs

# Restart after env change
pm2 restart inspirelabs --update-env

# Docker container logs
docker logs -f inspirelabs
```

---

## 9. Post-launch monitoring

Once live:

- **Uptime:** Set up a free Uptime Robot / Better Uptime monitor on `https://www.inspirelabs.in` — checks every 5 min.
- **Errors:** Wire Sentry (free tier) into the Next.js app — `npx @sentry/wizard@latest -i nextjs`.
- **Logs:** PM2 logs rotate via `pm2 install pm2-logrotate`. Vercel logs are kept 30 days on Pro.
- **SEO:** Submit `https://www.inspirelabs.in/sitemap.xml` in Google Search Console.

---

## 10. Support / questions

If anything breaks during deployment, the engineering hand-off contact (whoever built this) should be looped in. Common gotchas:

- **"npm install" fails** → check Node version is 20+
- **"Cannot find module"** → did you `npm ci` (not `npm install` over a broken tree)?
- **Pages return 500** → check `.env.production` is set on the server; run `npm run build` again
- **Images don't load** → check `next.config.ts` → `images.remotePatterns` includes the hostname
- **Contact form silently fails** → check `CONTACT_INBOX` env var is set and the SMTP relay isn't blocking outbound mail

---

**Last updated:** generated alongside the v1.0.0 build.
**Total page count:** 8 routes (7 public pages + 1 API route + 4 utility routes — robots, sitemap, og-image, _not-found).
