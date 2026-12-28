export const BRAND = {
  name: "Frame Foundry",
  namespace: "@framefoundry",
  domain: "framefoundrypc.com",
  supportEmail: "hello@framefoundrypc.com",
  company: "Pacific Front Desk LLC",
  tagline: "Launch videos & interactive demos your coding agent can actually ship.",
  description:
    "Studio-grade Remotion video compositions and matching motion/react web embeds. Install via shadcn CLI 3.0, customize with live props, or let Claude Code / Cursor / Antigravity ship them through MCP.",
  appUrl:
    process.env.NEXT_PUBLIC_APP_URL ??
    (process.env.NODE_ENV === "production"
      ? "https://framefoundrypc.com"
      : "http://localhost:3000"),
  skillInstallCmd: "npx skills add olegnochka/framefoundry",
  mcpPackage: "@framefoundry/mcp",
  repoUrl: "https://github.com/olegnochka/framefoundry",
  pricing: {
    free: {
      name: "Free (MIT)",
      price: "$0",
      subtitle: "Open-source lead magnets for indie launches",
      features: [
        "8 flagship templates (6 Remotion + 2 embeds)",
        "Open Agent Skill (SKILL.md) for any coding agent",
        "Public shadcn CLI 3.0 registry — zero signup",
        "Full commercial use under MIT license"
      ]
    },
    solo: {
      name: "Pro Solo",
      price: "$149",
      earlyBirdPrice: "$99",
      subtitle: "One-time lifetime license for solo founders & devs",
      features: [
        "All 12+ templates including 5-scene Launch Trailer",
        "Token-gated private shadcn CLI 3.0 registry",
        "Authenticated MCP server access",
        "Unlimited personal & commercial projects",
        "Lifetime updates & new monthly templates"
      ]
    },
    team: {
      name: "Pro Team",
      price: "$399",
      earlyBirdPrice: "$299",
      subtitle: "Up to 10 seats with client & agency usage rights",
      features: [
        "Everything in Pro Solo for up to 10 developers",
        "Client & agency deliverable rights included",
        "Priority template requests via GitHub/Discord",
        "Shared org license key for CI & agents"
      ]
    }
  }
} as const;

export const ACCENT_SWATCHES = [
  { label: "Signal Amber", hex: "#F59E0B" },
  { label: "Emerald", hex: "#10B981" },
  { label: "Cobalt", hex: "#3B82F6" },
  { label: "Coral", hex: "#F43F5E" },
  { label: "Chalk", hex: "#E4E4E7" }
] as const;
