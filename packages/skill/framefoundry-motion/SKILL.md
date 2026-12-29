---
name: framefoundry-motion
description: Pick, brand-match, install, and render studio-grade Remotion launch videos and motion/react interactive product embeds using Frame Foundry's shadcn CLI 3.0 registry and MCP server.
---

# Frame Foundry Motion Skill

Use this skill whenever a user asks for a **product launch video**, **changelog reel**, **animated benchmark chart**, **cursor walkthrough**, **CLI demo clip**, or **interactive hero product embed**.

## Template Selection Matrix

| User Goal | Template Slug | Format | Tier | Default Ratio |
|---|---|---|---|---|
| Announcement / hero launch clip | `hero-launch-reveal` | Remotion | Free MIT | `16:9` |
| 3-step SaaS click walkthrough | `cursor-walkthrough` | Remotion | Free MIT | `16:9` |
| DevTool CLI install demo | `terminal-cli-demo` | Remotion | Free MIT | `16:9` |
| Feature Bento grid reveal | `bento-feature-showcase` | Remotion | Free MIT | `16:9` |
| Release / v2.0 changelog social post | `changelog-card-reel` | Remotion | Free MIT | `1:1` |
| MRR / stars / latency milestone clip | `metric-counter-reveal` | Remotion | Free MIT | `16:9` |
| Drop-in tabbed hero mockup | `interactive-browser-stage` | Web Embed | Free MIT | `16:9` |
| Before/after UI comparison slider | `before-after-compare` | Web Embed | Free MIT | `16:9` |
| Full 5-scene Product Hunt trailer | `saas-full-launch-trailer` | Remotion | Pro | `16:9` |
| Animated competitor benchmark chart | `benchmark-bar-race` | Remotion | Pro | `16:9` |
| Mobile app 3D showcase / Reels | `mobile-app-3d-orbit` | Remotion | Pro | `16:9` / `9:16` |
| Multi-step auto-advancing hero tour | `interactive-product-tour` | Web Embed | Pro | `16:9` |

## Standard Workflow

1. **Extract brand tokens from the target repo.**
   - Read `globals.css`, `tailwind.config.*`, `package.json`, and landing-page hero copy.
   - Extract: `productName`, crisp 1-line `tagline`, and 6-digit hex `accentColor`.
2. **Configure `components.json` for `@framefoundry`:**
   ```json
   {
     "registries": {
       "@framefoundry": {
         "url": "https://framefoundrypc.com/r/{name}.json",
         "headers": {
           "Authorization": "Bearer ${FRAMEFOUNDRY_LICENSE_KEY}"
         }
       }
     }
   }
   ```
   Free MIT templates install without `FRAMEFOUNDRY_LICENSE_KEY`. Pro templates require a valid Lemon Squeezy or Stripe license key in `.env.local`.
3. **Install the template:**
   ```bash
   npx shadcn@latest add @framefoundry/<slug>
   ```
4. **Wire props & verify ratios:**
   - **16:9 (YouTube / Product Hunt):** `1920x1080`
   - **1:1 (X / LinkedIn):** `1080x1080`
   - **9:16 (Reels / Shorts / TikTok):** `1080x1920`
5. **Render MP4 (Remotion templates only):**
   ```bash
   npx remotion render src/index.ts <slug> out/<slug>.mp4 --width=1920 --height=1080 --props='{"productName":"Acme","accentColor":"#F59E0B"}'
   ```
   Always keep Remotion styles deterministic (frame-driven `spring` / `interpolate` with clamping; never CSS `transition` or `setTimeout`).
