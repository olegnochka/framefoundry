# Frame Foundry

Agent-first **Remotion launch video** and **interactive `motion/react` demo** kit hosted at **[framefoundrypc.com](https://framefoundrypc.com)** (Netlify), with a freemium **shadcn CLI 3.0 registry**, switchable **Lemon Squeezy / Stripe / Dev** billing adapters, verified **Resend** license emails (`hello@framefoundrypc.com`), an open **Agent Skill**, and an **MCP server**.

## What's Inside

- **`apps/web`** — Next.js App Router storefront, live `@remotion/player` studio playground, `/examples` (36 live examples), token-gated shadcn registry API (`/r` and `/r/[name].json`), `/license` portal, `robots.txt`, `sitemap.xml`, `llms.txt`, and billing/Resend webhooks.
- **`packages/templates`** — 12 flagship templates (8 Free MIT + 4 Pro, 3 examples each = 36 total) + registry compiler (`build-registry.ts`).
- **`packages/mcp-server`** — Stdio MCP server (`@framefoundry/mcp`) exposing `list_templates`, `get_template_schema`, `install_template`, and `generate_render_command`.
- **`packages/skill/framefoundry-motion/SKILL.md`** — Open Agent Skill for Claude Code, Cursor, Codex, and Antigravity.
- **`netlify.toml`** — Monorepo Netlify build config targeting `apps/web/.next` via `@netlify/plugin-nextjs`.
- **`docs/NETLIFY_DEPLOY.md`** & **`docs/GTM_PLAYBOOK.md`** — Deployment, billing, Resend, and launch checklists.

## Quickstart (Local Dev)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Local test keys: `ff_test_pro_solo_123` (Solo), `ff_test_pro_team_456` (Team).

## Registry Setup (`components.json`)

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

## Scripts

- `npm run build:registry` — Compiles all 12 templates + 36 examples into shadcn `registry-item` JSONs.
- `npm run typecheck` — Runs `tsc --noEmit` across all workspaces.
- `npm run test` — Runs Vitest suites (registry schema, billing/paywall/Resend APIs, MCP tools).
- `npm run build` — Builds the registry, MCP server, and Next.js production app.
