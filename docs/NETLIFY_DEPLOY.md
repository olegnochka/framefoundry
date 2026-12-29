# Deploying Frame Foundry to `framefoundrypc.com` (Netlify)

Your domain, DNS, SSL, and email are already healthy — **no DNS changes are needed.**

## Current Production Infrastructure (Keep As-Is)
- **Domain:** `https://framefoundrypc.com` (Squarespace Domains, DNSSEC on, transfer/delete locks on)
- **DNS:** `A` -> `75.2.60.5` (Netlify), `www` -> `framefoundrypc.netlify.app`
- **SSL:** Let's Encrypt covering apex + `www`
- **Email:** Google Workspace (inbound) + **Resend** (DKIM-verified outbound from `hello@framefoundrypc.com`), SPF soft-fail, DMARC quarantine

## Step 1 — Patch Next.js Security Advisory (Run Once Before Pushing)
```powershell
cd "c:\Users\tyrae\Desktop\AI\Antigravity Local Files\reelkit"
npm install next@15 --workspace=@reelkit/web
npm run build
```

## Step 2 — Push to `github.com/olegnochka/framefoundry`
```powershell
# Confirm repo status / branch before replacing the closed site
git init
git remote add origin https://github.com/olegnochka/framefoundry.git
git status
# Create a feature branch or commit cleanly to main when ready to replace the closed page
```

> [!TIP]
> If you want to test safely before replacing `framefoundrypc.com`, push to a branch (e.g. `feat/framefoundry-v2`) first and verify on the Netlify Deploy Preview URL before merging into `main`.

## Step 3 — Netlify Site Settings
`netlify.toml` at the monorepo root handles the build automatically:
- **Base directory:** *(leave blank / root `/`)*
- **Build command:** `npm run build`
- **Publish directory:** `apps/web/.next`
- **Node version:** `22`
- **Runtime plugin:** `@netlify/plugin-nextjs`

## Step 4 — Netlify Environment Variables
Add these in **Site Configuration → Environment variables**:

```env
NEXT_PUBLIC_APP_URL=https://framefoundrypc.com
BILLING_PROVIDER=lemonsqueezy # or "stripe" or "dev"

# Resend (already DKIM-verified on framefoundrypc.com)
RESEND_API_KEY=re_...
RESEND_FROM_EMAIL=Frame Foundry <hello@framefoundrypc.com>

# Lemon Squeezy (Recommended Merchant of Record)
LEMONSQUEEZY_API_KEY=...
LEMONSQUEEZY_STORE_ID=...
LEMONSQUEEZY_WEBHOOK_SECRET=...
LEMONSQUEEZY_SOLO_VARIANT_ID=...
LEMONSQUEEZY_TEAM_VARIANT_ID=...
LEMONSQUEEZY_SOLO_CHECKOUT_URL=https://...
LEMONSQUEEZY_TEAM_CHECKOUT_URL=https://...

# Or Stripe
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_SOLO_PRICE_ID=price_...
STRIPE_TEAM_PRICE_ID=price_...
LICENSE_SIGNING_SECRET=<32+ random bytes hex>
```

## Step 5 — Post-Deploy Smoke Check
1. `https://framefoundrypc.com/` — confirms live site replaced the old 1,145-byte closed page and has **no `noindex`**.
2. `https://framefoundrypc.com/robots.txt` — references `https://framefoundrypc.com/sitemap.xml`.
3. `https://framefoundrypc.com/sitemap.xml` — lists `/`, `/examples`, `/license`, and all 12 `/templates/*` pages.
4. `https://framefoundrypc.com/llms.txt` — readable summary for AI agents & crawlers.
5. `https://framefoundrypc.com/r` — returns 12 templates under `@framefoundry`.
6. Submit `https://framefoundrypc.com/sitemap.xml` in Google Search Console (your Google site verification DNS record is already present!).
