import type { ComponentType } from "react";
import { z } from "zod";
import { BeforeAfterCompare } from "./embeds/BeforeAfterCompare";
import { InteractiveBrowserStage } from "./embeds/InteractiveBrowserStage";
import { InteractiveProductTour } from "./embeds/InteractiveProductTour";
import { BenchmarkBarRace } from "./remotion/BenchmarkBarRace";
import { BentoFeatureShowcase } from "./remotion/BentoFeatureShowcase";
import { ChangelogCardReel } from "./remotion/ChangelogCardReel";
import { CursorWalkthrough } from "./remotion/CursorWalkthrough";
import { HeroLaunchReveal } from "./remotion/HeroLaunchReveal";
import { MetricCounterReveal } from "./remotion/MetricCounterReveal";
import { MobileApp3dOrbit } from "./remotion/MobileApp3dOrbit";
import { SaasFullLaunchTrailer } from "./remotion/SaasFullLaunchTrailer";
import { TerminalCliDemo } from "./remotion/TerminalCliDemo";
import {
  ASPECT_DIMENSIONS,
  type AspectRatioPreset,
  type BrandInputProps,
  type TemplateDefinition
} from "./types";

const colorHex = z
  .string()
  .regex(/^#[0-9a-fA-F]{6}$/, "Expected 6-digit hex color");

const makePrompt = (
  slug: string,
  title: string,
  format: "remotion" | "embed",
  brand?: Partial<BrandInputProps>
) => {
  const name = brand?.productName ?? "YourProduct";
  const tagline = brand?.tagline ?? "Your crisp one-line value proposition";
  const accent = brand?.accentColor ?? "#F59E0B";
  if (format === "embed") {
    return `Install Frame Foundry's "${title}" interactive embed using:\n  npx shadcn@latest add @framefoundry/${slug}\n\nThen render it inside my hero section with props:\n  productName="${name}"\n  tagline="${tagline}"\n  accentColor="${accent}"\nKeep surrounding layout aligned to dark obsidian (#09090B) hairline borders.`;
  }
  return `Install Frame Foundry's "${title}" Remotion composition using:\n  npx shadcn@latest add @framefoundry/${slug}\n\nRegister it in my Remotion Root.tsx (16:9 1920x1080 @ 30fps) with inputProps:\n  productName="${name}"\n  tagline="${tagline}"\n  accentColor="${accent}"\nThen render out/${slug}.mp4 via npx remotion render.`;
};

function toPascalName(slug: string): string {
  return slug
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join("");
}

function makeUsageSnippet(
  slug: string,
  format: "remotion" | "embed",
  fps: number,
  durationInFrames: number,
  defaultAspectRatio: AspectRatioPreset,
  props: Record<string, unknown>,
  aspectRatio?: AspectRatioPreset
): string {
  const compName = toPascalName(slug);
  if (format === "embed") {
    const jsxProps = Object.entries(props)
      .map(([k, v]) =>
        typeof v === "string"
          ? `      ${k}=${JSON.stringify(v)}`
          : `      ${k}={${JSON.stringify(v)}}`
      )
      .join("\n");
    return `import { ${compName} } from "@/components/framefoundry/${slug}";

export function HeroShowcase() {
  return (
    <${compName}
${jsxProps}
    />
  );
}`;
  }

  const ratio = aspectRatio ?? defaultAspectRatio;
  const dims = ASPECT_DIMENSIONS[ratio];
  const indentedProps = JSON.stringify(props, null, 2)
    .split("\n")
    .map((line, i) => (i === 0 ? line : `        ${line}`))
    .join("\n");

  return `import { Composition } from "remotion";
import { ${compName} } from "./components/framefoundry/${slug}";

export const RemotionRoot = () => (
  <>
    <Composition
      id="${slug}"
      component={${compName}}
      durationInFrames={${durationInFrames}}
      fps={${fps}}
      width={${dims.width}}
      height={${dims.height}}
      defaultProps={${indentedProps}}
    />
  </>
);`;
}

function defineTemplate<TProps extends Record<string, unknown>>(
  def: Omit<TemplateDefinition<TProps>, "usageSnippet">
): TemplateDefinition<Record<string, unknown>> {
  const fullDef: TemplateDefinition<TProps> = {
    ...def,
    usageSnippet: (props, aspectRatio) =>
      makeUsageSnippet(
        def.slug,
        def.format,
        def.fps,
        def.durationInFrames,
        def.defaultAspectRatio,
        props,
        aspectRatio
      )
  };
  return fullDef as unknown as TemplateDefinition<Record<string, unknown>>;
}

export const TEMPLATES: TemplateDefinition<Record<string, unknown>>[] = [
  defineTemplate({
    slug: "hero-launch-reveal",
    title: "Hero Launch Reveal",
    tagline: "Kinetic headline + floating dark browser stage",
    description:
      "Signature launch announcement composition with spring eyebrow badge, split-word kinetic title reveal, subtle specular sweep, and floating 60fps browser mockup.",
    tier: "free",
    format: "remotion",
    category: "Launch",
    tags: ["hero", "launch", "browser", "kinetic-type"],
    fps: 30,
    durationInFrames: 180,
    defaultAspectRatio: "16:9",
    dependencies: ["remotion", "zod"],
    sourceFile: "src/remotion/HeroLaunchReveal.tsx",
    registryTargetPath: "components/framefoundry/hero-launch-reveal.tsx",
    propsSchema: z.object({
      productName: z.string().min(1),
      tagline: z.string().min(1),
      badgeText: z.string().min(1),
      accentColor: colorHex,
      urlText: z.string().min(1)
    }),
    defaultProps: {
      productName: "Frame Foundry",
      tagline: "Launch videos your coding agent can actually ship.",
      badgeText: "NOW SHIPPING · V2.0",
      accentColor: "#F59E0B",
      urlText: "framefoundrypc.com"
    },
    editableFields: [
      { key: "productName", label: "Product Name", type: "text" },
      { key: "tagline", label: "Tagline", type: "textarea" },
      { key: "badgeText", label: "Badge Text", type: "text" },
      { key: "urlText", label: "Display URL", type: "text" },
      { key: "accentColor", label: "Accent Color", type: "color" }
    ],
    examples: [
      {
        id: "ai-devtool",
        label: "AI DevTool",
        industry: "AI & DevTools",
        description: "Observability platform announcement for Product Hunt.",
        aspectRatio: "16:9",
        props: {
          productName: "TraceFlow",
          tagline: "Replay every LLM call, tool step, and latency spike.",
          badgeText: "PUBLIC BETA · LIVE",
          accentColor: "#F59E0B",
          urlText: "traceflow.dev"
        }
      },
      {
        id: "fintech-api",
        label: "Fintech API",
        industry: "Fintech & Data",
        description: "Square X / LinkedIn launch reveal for a treasury API.",
        aspectRatio: "1:1",
        props: {
          productName: "LedgerPulse",
          tagline: "Real-time settlement APIs for global fintech teams.",
          badgeText: "SERIES A · LAUNCH",
          accentColor: "#10B981",
          urlText: "ledgerpulse.io"
        }
      },
      {
        id: "mobile-shorts",
        label: "Shorts Teaser",
        industry: "Mobile & Social",
        description: "Vertical 9:16 launch teaser built for Reels & Shorts.",
        aspectRatio: "9:16",
        props: {
          productName: "Kova AI",
          tagline: "Turn voice notes into structured tasks in seconds.",
          badgeText: "IOS & ANDROID · OUT NOW",
          accentColor: "#3B82F6",
          urlText: "kova.app"
        }
      }
    ],
    component: HeroLaunchReveal as ComponentType<Record<string, unknown>>,
    agentPrompt: (brand) =>
      makePrompt("hero-launch-reveal", "Hero Launch Reveal", "remotion", brand)
  }),
  defineTemplate({
    slug: "cursor-walkthrough",
    title: "Cursor Walkthrough",
    tagline: "Smooth pointer clicks with ripple & spotlight zoom",
    description:
      "Three-step product walkthrough featuring cubic-eased cursor waypoints, click ripple rings, step completion states, and soft camera zoom.",
    tier: "free",
    format: "remotion",
    category: "Product Demo",
    tags: ["cursor", "walkthrough", "onboarding", "saas"],
    fps: 30,
    durationInFrames: 210,
    defaultAspectRatio: "16:9",
    dependencies: ["remotion", "zod"],
    sourceFile: "src/remotion/CursorWalkthrough.tsx",
    registryTargetPath: "components/framefoundry/cursor-walkthrough.tsx",
    propsSchema: z.object({
      productName: z.string().min(1),
      tagline: z.string().min(1),
      accentColor: colorHex,
      stepOne: z.string().min(1),
      stepTwo: z.string().min(1),
      stepThree: z.string().min(1)
    }),
    defaultProps: {
      productName: "Frame Foundry",
      tagline: "Three clicks from draft to launch trailer",
      accentColor: "#10B981",
      stepOne: "Connect Brand Tokens",
      stepTwo: "Select Motion Preset",
      stepThree: "Render 60fps MP4"
    },
    editableFields: [
      { key: "productName", label: "Product Name", type: "text" },
      { key: "tagline", label: "Headline", type: "text" },
      { key: "stepOne", label: "Step 1", type: "text" },
      { key: "stepTwo", label: "Step 2", type: "text" },
      { key: "stepThree", label: "Step 3", type: "text" },
      { key: "accentColor", label: "Accent Color", type: "color" }
    ],
    examples: [
      {
        id: "analytics-onboarding",
        label: "Analytics Setup",
        industry: "Fintech & Data",
        description: "Walk buyers through connecting Stripe & events in 3 steps.",
        aspectRatio: "16:9",
        props: {
          productName: "MetricGrid",
          tagline: "Live MRR dashboards in 60 seconds",
          accentColor: "#10B981",
          stepOne: "Connect Stripe Keys",
          stepTwo: "Pick Cohort Views",
          stepThree: "Share Live Board"
        }
      },
      {
        id: "ai-support-setup",
        label: "AI Support Agent",
        industry: "SaaS & Launch",
        description: "Show how fast teams deploy an autonomous helpdesk bot.",
        aspectRatio: "16:9",
        props: {
          productName: "DeskPilot",
          tagline: "Automate tier-1 tickets in three steps",
          accentColor: "#F59E0B",
          stepOne: "Index Help Docs",
          stepTwo: "Set Escalation Rules",
          stepThree: "Go Live on Slack"
        }
      },
      {
        id: "design-token-sync",
        label: "Token Sync",
        industry: "AI & DevTools",
        description: "Square workflow clip for design-engineering teams.",
        aspectRatio: "1:1",
        props: {
          productName: "TokenForge",
          tagline: "Figma variables straight to Tailwind v4",
          accentColor: "#3B82F6",
          stepOne: "Link Figma File",
          stepTwo: "Map Semantic Tokens",
          stepThree: "Open Sync PR"
        }
      }
    ],
    component: CursorWalkthrough as ComponentType<Record<string, unknown>>,
    agentPrompt: (brand) =>
      makePrompt("cursor-walkthrough", "Cursor Walkthrough", "remotion", brand)
  }),
  defineTemplate({
    slug: "terminal-cli-demo",
    title: "Terminal CLI Demo",
    tagline: "Typed CLI install animation + completion toast",
    description:
      "Developer-tool staple showing character-by-character CLI typing, progress sweep, staggered terminal logs, and an emerald completion pill.",
    tier: "free",
    format: "remotion",
    category: "DevTool",
    tags: ["cli", "terminal", "developer", "npx"],
    fps: 30,
    durationInFrames: 180,
    defaultAspectRatio: "16:9",
    dependencies: ["remotion", "zod"],
    sourceFile: "src/remotion/TerminalCliDemo.tsx",
    registryTargetPath: "components/framefoundry/terminal-cli-demo.tsx",
    propsSchema: z.object({
      productName: z.string().min(1),
      commandText: z.string().min(1),
      accentColor: colorHex,
      tagline: z.string().min(1)
    }),
    defaultProps: {
      productName: "Frame Foundry",
      commandText: "npx shadcn@latest add @framefoundry/hero-launch-reveal",
      accentColor: "#22C55E",
      tagline: "Ready in 1.2s · Zero boilerplate"
    },
    editableFields: [
      { key: "productName", label: "Product Name", type: "text" },
      { key: "commandText", label: "CLI Command", type: "text" },
      { key: "tagline", label: "Toast Message", type: "text" },
      { key: "accentColor", label: "Accent Color", type: "color" }
    ],
    examples: [
      {
        id: "shadcn-registry-add",
        label: "Registry Install",
        industry: "AI & DevTools",
        description: "Show zero-config shadcn CLI 3.0 component installation.",
        aspectRatio: "16:9",
        props: {
          productName: "Frame Foundry",
          commandText: "npx shadcn@latest add @framefoundry/hero-launch-reveal",
          accentColor: "#22C55E",
          tagline: "Ready in 1.2s · Zero boilerplate"
        }
      },
      {
        id: "edge-db-migration",
        label: "Edge DB Migrate",
        industry: "Fintech & Data",
        description: "Demonstrate instant global Postgres schema migrations.",
        aspectRatio: "16:9",
        props: {
          productName: "VoltDB",
          commandText: "npx voltdb migrate --env=prod --regions=global",
          accentColor: "#F59E0B",
          tagline: "12 edge regions synced in 840ms"
        }
      },
      {
        id: "agent-skill-install",
        label: "Agent Skill CLI",
        industry: "SaaS & Launch",
        description: "Square X post clip showcasing a one-line skill install.",
        aspectRatio: "1:1",
        props: {
          productName: "PromptKit",
          commandText: "npx skills add promptkit/anti-slop",
          accentColor: "#3B82F6",
          tagline: "Installed to Claude Code & Cursor"
        }
      }
    ],
    component: TerminalCliDemo as ComponentType<Record<string, unknown>>,
    agentPrompt: (brand) =>
      makePrompt("terminal-cli-demo", "Terminal CLI Demo", "remotion", brand)
  }),
  defineTemplate({
    slug: "bento-feature-showcase",
    title: "Bento Feature Showcase",
    tagline: "Staggered 4-card Bento grid with animated bars",
    description:
      "Clean asymmetric Bento layout springing into frame sequentially with an animated focus border highlight and sparkline visualization.",
    tier: "free",
    format: "remotion",
    category: "Features",
    tags: ["bento", "grid", "features", "sparkline"],
    fps: 30,
    durationInFrames: 180,
    defaultAspectRatio: "16:9",
    dependencies: ["remotion", "zod"],
    sourceFile: "src/remotion/BentoFeatureShowcase.tsx",
    registryTargetPath: "components/framefoundry/bento-feature-showcase.tsx",
    propsSchema: z.object({
      productName: z.string().min(1),
      tagline: z.string().min(1),
      accentColor: colorHex,
      cardOne: z.string().min(1),
      cardTwo: z.string().min(1),
      cardThree: z.string().min(1),
      cardFour: z.string().min(1)
    }),
    defaultProps: {
      productName: "Frame Foundry",
      tagline: "Built for fast product launches",
      accentColor: "#F59E0B",
      cardOne: "Remotion 60fps Engine",
      cardTwo: "AI Agent Skill",
      cardThree: "shadcn CLI 3.0",
      cardFour: "Interactive Web Embeds"
    },
    editableFields: [
      { key: "productName", label: "Product Name", type: "text" },
      { key: "tagline", label: "Headline", type: "text" },
      { key: "cardOne", label: "Card 1 Title", type: "text" },
      { key: "cardTwo", label: "Card 2 Title", type: "text" },
      { key: "cardThree", label: "Card 3 Title", type: "text" },
      { key: "cardFour", label: "Card 4 Title", type: "text" },
      { key: "accentColor", label: "Accent Color", type: "color" }
    ],
    examples: [
      {
        id: "cloud-infra",
        label: "Cloud Platform",
        industry: "AI & DevTools",
        description: "Feature summary reel for a global edge hosting platform.",
        aspectRatio: "16:9",
        props: {
          productName: "ScaleStack",
          tagline: "Global compute without DevOps drag",
          accentColor: "#F59E0B",
          cardOne: "Zero-Cold-Start Edge",
          cardTwo: "Preview Branches",
          cardThree: "Instant Rollbacks",
          cardFour: "Built-In DDoS Shield"
        }
      },
      {
        id: "ai-code-reviewer",
        label: "AI Code Review",
        industry: "SaaS & Launch",
        description: "Highlight security, style, and test checks on every PR.",
        aspectRatio: "16:9",
        props: {
          productName: "DiffGuard",
          tagline: "Ship safer pull requests automatically",
          accentColor: "#10B981",
          cardOne: "AST-Aware Diff Scans",
          cardTwo: "Secret Leak Alerts",
          cardThree: "Auto Fix Patches",
          cardFour: "GitHub & GitLab Ready"
        }
      },
      {
        id: "product-analytics",
        label: "Analytics Suite",
        industry: "Fintech & Data",
        description: "Square feature showcase for funnel & retention analytics.",
        aspectRatio: "1:1",
        props: {
          productName: "PulseHQ",
          tagline: "Every cohort metric in one place",
          accentColor: "#F43F5E",
          cardOne: "Real-Time Funnels",
          cardTwo: "Replay Sessions",
          cardThree: "SQL Explorer",
          cardFour: "Slack Anomaly Alerts"
        }
      }
    ],
    component: BentoFeatureShowcase as ComponentType<Record<string, unknown>>,
    agentPrompt: (brand) =>
      makePrompt(
        "bento-feature-showcase",
        "Bento Feature Showcase",
        "remotion",
        brand
      )
  }),
  defineTemplate({
    slug: "changelog-card-reel",
    title: "Changelog Card Reel",
    tagline: "Punchy release-notes card built for X & LinkedIn",
    description:
      "Tight 5-second release announcement reel with version pill pop, sliding highlight bullets, and bold CTA button reveal.",
    tier: "free",
    format: "remotion",
    category: "Social",
    tags: ["changelog", "release", "x", "social"],
    fps: 30,
    durationInFrames: 150,
    defaultAspectRatio: "1:1",
    dependencies: ["remotion", "zod"],
    sourceFile: "src/remotion/ChangelogCardReel.tsx",
    registryTargetPath: "components/framefoundry/changelog-card-reel.tsx",
    propsSchema: z.object({
      productName: z.string().min(1),
      versionTag: z.string().min(1),
      accentColor: colorHex,
      bulletOne: z.string().min(1),
      bulletTwo: z.string().min(1),
      bulletThree: z.string().min(1),
      ctaText: z.string().min(1)
    }),
    defaultProps: {
      productName: "Frame Foundry",
      versionTag: "v2.0 SHIPPED",
      accentColor: "#F59E0B",
      bulletOne: "12 studio-grade Remotion & embed templates",
      bulletTwo: "One-line shadcn CLI 3.0 registry install",
      bulletThree: "Native MCP server for coding agents",
      ctaText: "Try it live → framefoundrypc.com"
    },
    editableFields: [
      { key: "productName", label: "Product Name", type: "text" },
      { key: "versionTag", label: "Version Tag", type: "text" },
      { key: "bulletOne", label: "Bullet 1", type: "text" },
      { key: "bulletTwo", label: "Bullet 2", type: "text" },
      { key: "bulletThree", label: "Bullet 3", type: "text" },
      { key: "ctaText", label: "CTA Label", type: "text" },
      { key: "accentColor", label: "Accent Color", type: "color" }
    ],
    examples: [
      {
        id: "v2-launch-post",
        label: "v2.0 Release",
        industry: "SaaS & Launch",
        description: "Square changelog card optimized for X / LinkedIn feeds.",
        aspectRatio: "1:1",
        props: {
          productName: "Frame Foundry",
          versionTag: "v2.0 SHIPPED",
          accentColor: "#F59E0B",
          bulletOne: "12 studio-grade Remotion & embed templates",
          bulletTwo: "One-line shadcn CLI 3.0 registry install",
          bulletThree: "Native MCP server for coding agents",
          ctaText: "Try it live → framefoundrypc.com"
        }
      },
      {
        id: "api-speed-drop",
        label: "API Latency Drop",
        industry: "AI & DevTools",
        description: "Vertical release reel announcing a major performance jump.",
        aspectRatio: "9:16",
        props: {
          productName: "TurboCache",
          versionTag: "v3.4 · 4× FASTER",
          accentColor: "#10B981",
          bulletOne: "Sub-10ms global cache invalidation",
          bulletTwo: "Zero-config Next.js 15 adapter",
          bulletThree: "Built-in Prometheus & OpenTelemetry",
          ctaText: "Upgrade → turbocache.dev"
        }
      },
      {
        id: "mobile-sync-update",
        label: "Mobile & Sync",
        industry: "Mobile & Social",
        description: "Weekly product update card highlighting new app features.",
        aspectRatio: "1:1",
        props: {
          productName: "Linearity",
          versionTag: "MAY RELEASE",
          accentColor: "#3B82F6",
          bulletOne: "Offline-first sync across iOS & Desktop",
          bulletTwo: "Instant keyboard triage shortcuts",
          bulletThree: "Custom status workflows per team",
          ctaText: "Read notes → linearity.app"
        }
      }
    ],
    component: ChangelogCardReel as ComponentType<Record<string, unknown>>,
    agentPrompt: (brand) =>
      makePrompt("changelog-card-reel", "Changelog Card Reel", "remotion", brand)
  }),
  defineTemplate({
    slug: "metric-counter-reveal",
    title: "Metric Counter Reveal",
    tagline: "Spring count-up milestone clip with delta pill",
    description:
      "Celebrate MRR, GitHub stars, latency wins, or user milestones with tabular spring numerals and subtle expanding halo ring.",
    tier: "free",
    format: "remotion",
    category: "Social",
    tags: ["kpi", "milestone", "counter", "stats"],
    fps: 30,
    durationInFrames: 150,
    defaultAspectRatio: "16:9",
    dependencies: ["remotion", "zod"],
    sourceFile: "src/remotion/MetricCounterReveal.tsx",
    registryTargetPath: "components/framefoundry/metric-counter-reveal.tsx",
    propsSchema: z.object({
      productName: z.string().min(1),
      metricLabel: z.string().min(1),
      targetNumber: z.number().finite().min(1),
      suffix: z.string(),
      deltaText: z.string().min(1),
      accentColor: colorHex
    }),
    defaultProps: {
      productName: "Frame Foundry",
      metricLabel: "Videos rendered by coding agents",
      targetNumber: 10480,
      suffix: "+",
      deltaText: "+240% MoM",
      accentColor: "#10B981"
    },
    editableFields: [
      { key: "productName", label: "Product Name", type: "text" },
      { key: "metricLabel", label: "Metric Description", type: "text" },
      {
        key: "targetNumber",
        label: "Target Number",
        type: "number",
        min: 1,
        max: 9999999
      },
      { key: "suffix", label: "Suffix", type: "text" },
      { key: "deltaText", label: "Delta Badge", type: "text" },
      { key: "accentColor", label: "Accent Color", type: "color" }
    ],
    examples: [
      {
        id: "arr-milestone",
        label: "ARR Milestone",
        industry: "Fintech & Data",
        description: "Celebrate crossing $100K ARR with founders & investors.",
        aspectRatio: "16:9",
        props: {
          productName: "LedgerPulse",
          metricLabel: "Annual recurring revenue crossed",
          targetNumber: 100000,
          suffix: " ARR",
          deltaText: "+312% YoY",
          accentColor: "#10B981"
        }
      },
      {
        id: "oss-stars",
        label: "GitHub Stars",
        industry: "AI & DevTools",
        description: "Square thank-you clip for open-source star milestones.",
        aspectRatio: "1:1",
        props: {
          productName: "TraceFlow",
          metricLabel: "GitHub stars from open-source devs",
          targetNumber: 25000,
          suffix: "★",
          deltaText: "#1 Trending Today",
          accentColor: "#F59E0B"
        }
      },
      {
        id: "p99-latency",
        label: "Latency Win",
        industry: "Mobile & Social",
        description: "Vertical 9:16 clip spotlighting blazing P99 response times.",
        aspectRatio: "9:16",
        props: {
          productName: "TurboCache",
          metricLabel: "Global P99 edge response time",
          targetNumber: 12,
          suffix: "ms",
          deltaText: "68% faster than v2",
          accentColor: "#3B82F6"
        }
      }
    ],
    component: MetricCounterReveal as ComponentType<Record<string, unknown>>,
    agentPrompt: (brand) =>
      makePrompt(
        "metric-counter-reveal",
        "Metric Counter Reveal",
        "remotion",
        brand
      )
  }),
  defineTemplate({
    slug: "interactive-browser-stage",
    title: "Interactive Browser Stage",
    tagline: "Live tabbed hero frame with hotspot popover",
    description:
      "Drop-in React hero component powered by motion/react layout springs, animated analytics bars, and interactive hotspot callout pins.",
    tier: "free",
    format: "embed",
    category: "Web Embed",
    tags: ["embed", "tabs", "hero", "interactive"],
    fps: 60,
    durationInFrames: 180,
    defaultAspectRatio: "16:9",
    dependencies: ["motion", "zod"],
    sourceFile: "src/embeds/InteractiveBrowserStage.tsx",
    registryTargetPath: "components/framefoundry/interactive-browser-stage.tsx",
    propsSchema: z.object({
      productName: z.string().min(1),
      tagline: z.string().min(1),
      accentColor: colorHex
    }),
    defaultProps: {
      productName: "Frame Foundry",
      tagline: "Click tabs or hover the hotspot pin",
      accentColor: "#F59E0B"
    },
    editableFields: [
      { key: "productName", label: "Product Name", type: "text" },
      { key: "tagline", label: "Helper Caption", type: "text" },
      { key: "accentColor", label: "Accent Color", type: "color" }
    ],
    examples: [
      {
        id: "saas-analytics-hero",
        label: "Analytics Hero",
        industry: "Fintech & Data",
        description: "Interactive product frame above the fold for a BI SaaS.",
        aspectRatio: "16:9",
        props: {
          productName: "MetricGrid",
          tagline: "Explore live cohort tabs & hotspots",
          accentColor: "#F59E0B"
        }
      },
      {
        id: "agent-control-room",
        label: "Agent Control Room",
        industry: "AI & DevTools",
        description: "Preview multi-agent telemetry right on your homepage.",
        aspectRatio: "16:9",
        props: {
          productName: "AgentOps",
          tagline: "Inspect live agent runs & metrics",
          accentColor: "#10B981"
        }
      },
      {
        id: "zero-config-cloud",
        label: "Zero-Config Cloud",
        industry: "SaaS & Launch",
        description: "Clean hero embed showcasing deploys, logs, and scaling.",
        aspectRatio: "16:9",
        props: {
          productName: "DeployZero",
          tagline: "Click tabs to tour the dashboard",
          accentColor: "#3B82F6"
        }
      }
    ],
    component: InteractiveBrowserStage as ComponentType<Record<string, unknown>>,
    agentPrompt: (brand) =>
      makePrompt(
        "interactive-browser-stage",
        "Interactive Browser Stage",
        "embed",
        brand
      )
  }),
  defineTemplate({
    slug: "before-after-compare",
    title: "Before / After Compare",
    tagline: "Draggable slider contrasting old vs new UI",
    description:
      "Smooth accessible clip-path comparison slider built with motion/react. Ideal for landing pages showing redesigns or workflow upgrades.",
    tier: "free",
    format: "embed",
    category: "Web Embed",
    tags: ["embed", "slider", "comparison", "anti-slop"],
    fps: 60,
    durationInFrames: 180,
    defaultAspectRatio: "16:9",
    dependencies: ["motion", "zod"],
    sourceFile: "src/embeds/BeforeAfterCompare.tsx",
    registryTargetPath: "components/framefoundry/before-after-compare.tsx",
    propsSchema: z.object({
      productName: z.string().min(1),
      beforeLabel: z.string().min(1),
      afterLabel: z.string().min(1),
      accentColor: colorHex
    }),
    defaultProps: {
      productName: "Frame Foundry",
      beforeLabel: "Generic AI Slop",
      afterLabel: "Crafted Brand System",
      accentColor: "#10B981"
    },
    editableFields: [
      { key: "productName", label: "Product Name", type: "text" },
      { key: "beforeLabel", label: "Before Label", type: "text" },
      { key: "afterLabel", label: "After Label", type: "text" },
      { key: "accentColor", label: "Accent Color", type: "color" }
    ],
    examples: [
      {
        id: "anti-slop-redesign",
        label: "Anti-AI-Slop",
        industry: "SaaS & Launch",
        description: "Contrast generic purple templates with obsidian studio craft.",
        aspectRatio: "16:9",
        props: {
          productName: "Frame Foundry",
          beforeLabel: "Generic AI Slop",
          afterLabel: "Crafted Brand System",
          accentColor: "#10B981"
        }
      },
      {
        id: "checkout-conversion",
        label: "Checkout Upgrade",
        industry: "Fintech & Data",
        description: "Highlight conversion lift from legacy forms to 1-click pay.",
        aspectRatio: "16:9",
        props: {
          productName: "PayFlow",
          beforeLabel: "5-Step Legacy Form",
          afterLabel: "1-Click Express Pay",
          accentColor: "#F59E0B"
        }
      },
      {
        id: "docs-experience",
        label: "Live Docs",
        industry: "AI & DevTools",
        description: "Show static markdown docs upgraded to interactive sandboxes.",
        aspectRatio: "16:9",
        props: {
          productName: "DocCraft",
          beforeLabel: "Static PDF Docs",
          afterLabel: "Interactive Playgrounds",
          accentColor: "#3B82F6"
        }
      }
    ],
    component: BeforeAfterCompare as ComponentType<Record<string, unknown>>,
    agentPrompt: (brand) =>
      makePrompt(
        "before-after-compare",
        "Before / After Compare",
        "embed",
        brand
      )
  }),
  defineTemplate({
    slug: "saas-full-launch-trailer",
    title: "SaaS Full Launch Trailer",
    tagline: "5-scene choreographed product launch film",
    description:
      "Flagship Pro trailer using Remotion Sequences: Hook -> Old vs New Contrast -> Zoomed UI Stage -> 3 Rapid Feature Beats -> Brand CTA Outro with live timeline rail.",
    tier: "pro",
    format: "remotion",
    category: "Launch Trailer",
    tags: ["pro", "trailer", "multi-scene", "product-hunt"],
    fps: 30,
    durationInFrames: 360,
    defaultAspectRatio: "16:9",
    dependencies: ["remotion", "zod"],
    sourceFile: "src/remotion/SaasFullLaunchTrailer.tsx",
    registryTargetPath: "components/framefoundry/saas-full-launch-trailer.tsx",
    propsSchema: z.object({
      productName: z.string().min(1),
      tagline: z.string().min(1),
      hookText: z.string().min(1),
      painText: z.string().min(1),
      solutionText: z.string().min(1),
      ctaUrl: z.string().min(1),
      accentColor: colorHex
    }),
    defaultProps: {
      productName: "Frame Foundry",
      tagline: "Your product deserves a cinema-grade launch.",
      hookText: "Static screenshots don't convert.",
      painText: "Agencies charge $5,000 and take 3 weeks.",
      solutionText: "Ship a 60fps trailer from code in minutes.",
      ctaUrl: "framefoundrypc.com",
      accentColor: "#F59E0B"
    },
    editableFields: [
      { key: "productName", label: "Product Name", type: "text" },
      { key: "hookText", label: "Scene 1 Hook", type: "text" },
      { key: "painText", label: "Scene 2 Before", type: "text" },
      { key: "solutionText", label: "Scene 2 After", type: "text" },
      { key: "tagline", label: "Scene 3 Tagline", type: "text" },
      { key: "ctaUrl", label: "Outro URL", type: "text" },
      { key: "accentColor", label: "Accent Color", type: "color" }
    ],
    examples: [
      {
        id: "product-hunt-trailer",
        label: "Product Hunt Film",
        industry: "AI & DevTools",
        description: "Full 12s flagship launch trailer for an AI debugging platform.",
        aspectRatio: "16:9",
        props: {
          productName: "TraceFlow",
          tagline: "Debug autonomous agents with crystal clarity.",
          hookText: "Production agents fail silently.",
          painText: "Grepping raw JSON logs wastes entire sprints.",
          solutionText: "Replay every prompt, tool call, and cost in 1 click.",
          ctaUrl: "traceflow.dev",
          accentColor: "#F59E0B"
        }
      },
      {
        id: "ai-copilot-launch",
        label: "AI Copilot Launch",
        industry: "SaaS & Launch",
        description: "Square X launch trailer framed for dev-tool founders.",
        aspectRatio: "1:1",
        props: {
          productName: "CodexPilot",
          tagline: "Your PR reviewer that actually ships fixes.",
          hookText: "Reviews shouldn't stall merges.",
          painText: "Waiting 2 days for nitpick comments kills velocity.",
          solutionText: "Instant context-aware patches on every push.",
          ctaUrl: "codexpilot.ai",
          accentColor: "#10B981"
        }
      },
      {
        id: "vertical-founder-reel",
        label: "Vertical Reel",
        industry: "Mobile & Social",
        description: "High-energy 9:16 launch film for Reels, Shorts & TikTok.",
        aspectRatio: "9:16",
        props: {
          productName: "ShipFast AI",
          tagline: "From prompt to paying customers in one weekend.",
          hookText: "Stop rebuilding auth & billing.",
          painText: "Three weeks of setup before your first user.",
          solutionText: "Launch tonight with production templates ready.",
          ctaUrl: "shipfast.ai",
          accentColor: "#F43F5E"
        }
      }
    ],
    component: SaasFullLaunchTrailer as ComponentType<Record<string, unknown>>,
    agentPrompt: (brand) =>
      makePrompt(
        "saas-full-launch-trailer",
        "SaaS Full Launch Trailer",
        "remotion",
        brand
      )
  }),
  defineTemplate({
    slug: "benchmark-bar-race",
    title: "Benchmark Bar Race",
    tagline: "Animated competitor comparison + winner badge",
    description:
      "High-trust benchmark reveal with spring-interpolated horizontal bars, tabular numeric readouts, and an animated winner multiplier pill.",
    tier: "pro",
    format: "remotion",
    category: "Data & Proof",
    tags: ["pro", "benchmark", "charts", "comparison"],
    fps: 30,
    durationInFrames: 180,
    defaultAspectRatio: "16:9",
    dependencies: ["remotion", "zod"],
    sourceFile: "src/remotion/BenchmarkBarRace.tsx",
    registryTargetPath: "components/framefoundry/benchmark-bar-race.tsx",
    propsSchema: z.object({
      productName: z.string().min(1),
      chartTitle: z.string().min(1),
      metricUnit: z.string().min(1),
      winnerMultiplier: z.string().min(1),
      accentColor: colorHex
    }),
    defaultProps: {
      productName: "Frame Foundry",
      chartTitle: "Launch Trailer Production Speed",
      metricUnit: "fps score",
      winnerMultiplier: "4.8× faster",
      accentColor: "#F59E0B"
    },
    editableFields: [
      { key: "productName", label: "Winner Name", type: "text" },
      { key: "chartTitle", label: "Chart Title", type: "text" },
      { key: "metricUnit", label: "Metric Unit", type: "text" },
      { key: "winnerMultiplier", label: "Winner Callout", type: "text" },
      { key: "accentColor", label: "Accent Color", type: "color" }
    ],
    examples: [
      {
        id: "llm-inference",
        label: "LLM Inference",
        industry: "AI & DevTools",
        description: "Show dramatic tokens/sec wins on launch day.",
        aspectRatio: "16:9",
        props: {
          productName: "VoltLLM",
          chartTitle: "Streaming Token Throughput",
          metricUnit: "tok/s",
          winnerMultiplier: "6.2× faster",
          accentColor: "#10B981"
        }
      },
      {
        id: "bundler-speed",
        label: "Bundler Speedup",
        industry: "Fintech & Data",
        description: "Side-by-side build performance proof for dev tools.",
        aspectRatio: "16:9",
        props: {
          productName: "RustPack",
          chartTitle: "Production Monorepo Cold Build",
          metricUnit: "score",
          winnerMultiplier: "9.4× faster",
          accentColor: "#F59E0B"
        }
      },
      {
        id: "trailer-turnaround",
        label: "Launch Velocity",
        industry: "SaaS & Launch",
        description: "Square proof post comparing code-driven trailers vs agencies.",
        aspectRatio: "1:1",
        props: {
          productName: "Frame Foundry",
          chartTitle: "Launch Trailer Production Speed",
          metricUnit: "fps score",
          winnerMultiplier: "4.8× faster",
          accentColor: "#3B82F6"
        }
      }
    ],
    component: BenchmarkBarRace as ComponentType<Record<string, unknown>>,
    agentPrompt: (brand) =>
      makePrompt("benchmark-bar-race", "Benchmark Bar Race", "remotion", brand)
  }),
  defineTemplate({
    slug: "mobile-app-3d-orbit",
    title: "Mobile App 3D Orbit",
    tagline: "Perspective phone frame + floating glass alerts",
    description:
      "Sleek 3D-tilted mobile showcase gently orbiting with two staggered notification cards popping out in depth—built for vertical reels & app launches.",
    tier: "pro",
    format: "remotion",
    category: "Mobile",
    tags: ["pro", "mobile", "3d", "app-launch"],
    fps: 30,
    durationInFrames: 180,
    defaultAspectRatio: "16:9",
    dependencies: ["remotion", "zod"],
    sourceFile: "src/remotion/MobileApp3dOrbit.tsx",
    registryTargetPath: "components/framefoundry/mobile-app-3d-orbit.tsx",
    propsSchema: z.object({
      productName: z.string().min(1),
      tagline: z.string().min(1),
      notificationOne: z.string().min(1),
      notificationTwo: z.string().min(1),
      accentColor: colorHex
    }),
    defaultProps: {
      productName: "Frame Foundry",
      tagline: "Pocket-ready demos & mobile reels",
      notificationOne: "Trailer exported · 4K 60fps",
      notificationTwo: "New license · Pro Solo ($149)",
      accentColor: "#10B981"
    },
    editableFields: [
      { key: "productName", label: "Product Name", type: "text" },
      { key: "tagline", label: "Tagline", type: "text" },
      { key: "notificationOne", label: "Alert 1", type: "text" },
      { key: "notificationTwo", label: "Alert 2", type: "text" },
      { key: "accentColor", label: "Accent Color", type: "color" }
    ],
    examples: [
      {
        id: "fintech-wallet",
        label: "Fintech Wallet",
        industry: "Fintech & Data",
        description: "Vertical 9:16 mobile reel highlighting instant payouts.",
        aspectRatio: "9:16",
        props: {
          productName: "VaultPay",
          tagline: "Instant global payouts in your pocket",
          notificationOne: "Wire settled · +$4,280.00",
          notificationTwo: "FX fee saved · $64.20",
          accentColor: "#10B981"
        }
      },
      {
        id: "ai-voice-app",
        label: "AI Voice App",
        industry: "AI & DevTools",
        description: "Landscape showcase for an AI meeting notes companion.",
        aspectRatio: "16:9",
        props: {
          productName: "EchoNote",
          tagline: "Every meeting summarized before you hang up",
          notificationOne: "Action items synced to Linear",
          notificationTwo: "Summary sent to #product",
          accentColor: "#F59E0B"
        }
      },
      {
        id: "habit-tracker",
        label: "Habit Tracker",
        industry: "Mobile & Social",
        description: "Square social clip designed for App Store launch week.",
        aspectRatio: "1:1",
        props: {
          productName: "DayStreak",
          tagline: "Tiny daily wins that actually compound",
          notificationOne: "30-day streak unlocked!",
          notificationTwo: "Daily check-in · 9:00 AM",
          accentColor: "#F43F5E"
        }
      }
    ],
    component: MobileApp3dOrbit as ComponentType<Record<string, unknown>>,
    agentPrompt: (brand) =>
      makePrompt(
        "mobile-app-3d-orbit",
        "Mobile App 3D Orbit",
        "remotion",
        brand
      )
  }),
  defineTemplate({
    slug: "interactive-product-tour",
    title: "Interactive Product Tour",
    tagline: "Auto-advancing hero tour with clickable rail",
    description:
      "Linear-style multi-step product tour component with pause-on-hover, smooth AnimatePresence stage transitions, and brand-synced progress bar.",
    tier: "pro",
    format: "embed",
    category: "Web Embed",
    tags: ["pro", "embed", "tour", "hero"],
    fps: 60,
    durationInFrames: 240,
    defaultAspectRatio: "16:9",
    dependencies: ["motion", "zod"],
    sourceFile: "src/embeds/InteractiveProductTour.tsx",
    registryTargetPath: "components/framefoundry/interactive-product-tour.tsx",
    propsSchema: z.object({
      productName: z.string().min(1),
      accentColor: colorHex,
      stepIntervalMs: z.number().finite().min(1200).max(10000)
    }),
    defaultProps: {
      productName: "Frame Foundry",
      accentColor: "#F59E0B",
      stepIntervalMs: 3600
    },
    editableFields: [
      { key: "productName", label: "Product Name", type: "text" },
      {
        key: "stepIntervalMs",
        label: "Step Duration (ms)",
        type: "number",
        min: 1200,
        max: 10000,
        step: 200
      },
      { key: "accentColor", label: "Accent Color", type: "color" }
    ],
    examples: [
      {
        id: "workflow-builder",
        label: "AI Workflow Builder",
        industry: "AI & DevTools",
        description: "Interactive tour for an agentic automation canvas.",
        aspectRatio: "16:9",
        props: {
          productName: "FlowEngine",
          accentColor: "#F59E0B",
          stepIntervalMs: 3200
        }
      },
      {
        id: "security-compliance",
        label: "Compliance Tour",
        industry: "Fintech & Data",
        description: "Walk enterprise buyers through SOC 2 automation.",
        aspectRatio: "16:9",
        props: {
          productName: "TrustShield",
          accentColor: "#10B981",
          stepIntervalMs: 4200
        }
      },
      {
        id: "launch-studio",
        label: "Launch Studio",
        industry: "SaaS & Launch",
        description: "Snappy auto-playing hero tour with cobalt accent theme.",
        aspectRatio: "16:9",
        props: {
          productName: "Frame Foundry",
          accentColor: "#3B82F6",
          stepIntervalMs: 2800
        }
      }
    ],
    component: InteractiveProductTour as ComponentType<Record<string, unknown>>,
    agentPrompt: (brand) =>
      makePrompt(
        "interactive-product-tour",
        "Interactive Product Tour",
        "embed",
        brand
      )
  })
];

export const TEMPLATE_SLUGS = TEMPLATES.map((t) => t.slug);

export function getTemplateBySlug(slug: string) {
  return TEMPLATES.find((t) => t.slug === slug);
}
