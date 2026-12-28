"use client";

import React, { useState } from "react";
import { Bot, Cpu, Terminal } from "lucide-react";
import { BRAND } from "@/config/brand";
import { CopyButton } from "./CopyButton";

const SNIPPETS = {
  cli: {
    label: "shadcn CLI 3.0",
    icon: Terminal,
    title: "Drop templates straight into your src/ folder",
    description:
      "Works natively with shadcn CLI 3.0 namespaced registries. Free MIT items install with zero signup; Pro items authenticate via ${FRAMEFOUNDRY_LICENSE_KEY}.",
    code: `# 1. Add Free MIT template instantly
npx shadcn@latest add @framefoundry/hero-launch-reveal

# 2. Configure Pro access in components.json
{
  "registries": {
    "@framefoundry": {
      "url": "https://framefoundrypc.com/r/{name}.json",
      "headers": {
        "Authorization": "Bearer \${FRAMEFOUNDRY_LICENSE_KEY}"
      }
    }
  }
}`
  },
  skill: {
    label: "Agent Skill",
    icon: Bot,
    title: "Teach Claude Code, Cursor & Antigravity taste",
    description:
      "Our open SKILL.md maps launch goals to exact templates, extracts brand colors from your repo, and runs deterministic Remotion MP4 renders.",
    code: `# Install the open Agent Skill
${BRAND.skillInstallCmd}

# Prompt your coding agent:
"Use the framefoundry-motion skill to scan our landing page,
install saas-full-launch-trailer, match our accent hex,
and render both 16:9 and 9:16 launch MP4s."`
  },
  mcp: {
    label: "MCP Server",
    icon: Cpu,
    title: "Give agents live registry & render tools",
    description:
      "Run @framefoundry/mcp over stdio so any MCP-compatible agent can search templates, inspect Zod schemas, install components, and emit render commands.",
    code: `{
  "mcpServers": {
    "framefoundry": {
      "command": "npx",
      "args": ["-y", "@framefoundry/mcp"],
      "env": {
        "FRAMEFOUNDRY_REGISTRY_URL": "https://framefoundrypc.com",
        "FRAMEFOUNDRY_LICENSE_KEY": "\${FRAMEFOUNDRY_LICENSE_KEY}"
      }
    }
  }
}`
  }
} as const;

type TabKey = keyof typeof SNIPPETS;

export const AgentWorkflowSection: React.FC = () => {
  const [active, setActive] = useState<TabKey>("cli");
  const current = SNIPPETS[active];

  return (
    <section id="agents" className="mx-auto max-w-7xl px-6 py-20">
      <div className="rounded-3xl border border-zinc-800 bg-[#111114] p-6 sm:p-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400">
              Agent-First Distribution
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built for humans and AI coding agents.
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(Object.keys(SNIPPETS) as TabKey[]).map((key) => {
              const Icon = SNIPPETS[key].icon;
              const isActive = active === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActive(key)}
                  className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                    isActive
                      ? "border-emerald-500/50 bg-emerald-500/15 text-emerald-200"
                      : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {SNIPPETS[key].label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.35fr] lg:items-center">
          <div className="space-y-3">
            <h3 className="font-display text-2xl font-semibold text-white">
              {current.title}
            </h3>
            <p className="text-sm leading-relaxed text-zinc-400">
              {current.description}
            </p>
            <div className="pt-2">
              <CopyButton text={current.code} label="Copy snippet" />
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#09090B]">
            <div className="flex items-center justify-between border-b border-zinc-800/80 px-4 py-2.5">
              <span className="font-mono text-[11px] text-zinc-500">{current.label}</span>
              <span className="font-mono text-[10px] text-emerald-400">● ready</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-zinc-200">
              <code>{current.code}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  );
};
