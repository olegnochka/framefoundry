# Frame Foundry — Go-To-Market & Production Launch Playbook

## 1. Payment Provider Setup

### Option A — Lemon Squeezy (Recommended Default · Merchant of Record)
1. Create a Lemon Squeezy store and enable **Test Mode** first.
2. Create **two one-time digital products**:
   - **Frame Foundry Pro Solo** (`$149`, early-bird launch discount `$99`) — enable **Generate license keys**.
   - **Frame Foundry Pro Team** (`$399`, early-bird launch discount `$299`) — enable **Generate license keys** (10 activations).
3. Copy each product's hosted **Checkout URL** and **Variant ID** into your Netlify env vars (see `docs/NETLIFY_DEPLOY.md`).
4. Add a webhook pointing to `https://framefoundrypc.com/api/webhooks/lemonsqueezy` with events:
   - `order_created`
   - `order_refunded`
   - `license_key_created`
   - `license_key_updated`

### Option B — Stripe + Resend (Switchable Adapter)
1. Create two one-time **Prices** in Stripe (`Pro Solo`, `Pro Team`).
2. Set `BILLING_PROVIDER="stripe"`, `STRIPE_*`, `LICENSE_SIGNING_SECRET`, and your verified `RESEND_API_KEY` (`hello@framefoundrypc.com`).
3. Point a Stripe webhook to `https://framefoundrypc.com/api/webhooks/stripe` listening to `checkout.session.completed` and `charge.refunded`.
4. The webhook automatically mints a signed `ff_live_...` license key and emails it to the buyer via **Resend**.

---

## 2. X / Twitter Launch Video Sequence (Dogfood Your Own Templates!)

Use Frame Foundry to render **3 short looping 8–12s videos**:

1. **Launch Post (Day 1 — `saas-full-launch-trailer`):**
   - Hook: *"We stopped hiring agencies for launch videos. Built 12 Remotion + motion/react templates (36 live examples) your coding agent can install in 1 command."*
   - Link straight to `https://framefoundrypc.com/examples`.
2. **Proof Post (Day 3 — `benchmark-bar-race`):**
   - Show production speed & cost comparison (`Frame Foundry` vs After Effects vs agencies vs raw AI video slop).
   - Drop `npx shadcn@latest add @framefoundry/hero-launch-reveal` in the reply.
3. **Developer Trust Post (Day 5 — `terminal-cli-demo`):**
   - Show `@framefoundry/mcp` + Claude Code / Cursor rendering `16:9` and `9:16` MP4s automatically.

---

## 3. High-Intent Distribution Checklist

- Submit free MIT core to **`21st.dev`** and **`shadcnregistry.com`**
- Submit live playground to **`toolfolio.com`**, **`uiarchives.com`**, and **`designtoolmark.com`**
- Submit `https://framefoundrypc.com/sitemap.xml` in **Google Search Console** (DNS verification is already present!)
- Publish **Agent Skill (`packages/skill/framefoundry-motion/SKILL.md`)** in `github.com/olegnochka/framefoundry`
- Launch on **Product Hunt** (Tuesday–Thursday, attach `saas-full-launch-trailer`)
- Share technical breakdowns in **`r/nextjs`**, **`r/reactjs`**, and **`r/SideProject`**
