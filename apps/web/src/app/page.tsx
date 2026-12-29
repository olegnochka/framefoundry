import Link from "next/link";
import { ArrowRight, Sparkles, Terminal } from "lucide-react";
import { BRAND } from "@/config/brand";
import { AgentWorkflowSection } from "@/components/AgentWorkflowSection";
import { CopyButton } from "@/components/CopyButton";
import { HeroStagePreview } from "@/components/HeroStagePreview";
import { PricingSection } from "@/components/PricingSection";
import { ShowcaseCatalog } from "@/components/ShowcaseCatalog";

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-zinc-800/80 rk-grid-bg">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-amber-500/[0.08] blur-[100px]"
        />

        <div className="relative mx-auto max-w-7xl px-6 pb-16 pt-10 lg:pt-12">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/90 px-3.5 py-1 font-mono text-[11px] text-zinc-300">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
              Remotion + motion/react · shadcn CLI 3.0 · MCP
            </div>

            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-5xl sm:leading-[1.06]">
              Launch videos your coding agent can{" "}
              <span className="text-amber-400">actually ship.</span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              {BRAND.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/#templates"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-amber-400"
              >
                <Sparkles className="h-4 w-4" />
                Explore 12 Templates
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/examples"
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900/80 px-5 py-2.5 text-sm font-medium text-zinc-100 transition hover:border-zinc-500 hover:bg-zinc-800"
              >
                <Terminal className="h-4 w-4 text-emerald-400" />
                Browse 36 Examples
              </Link>
            </div>

            {/* One-line CLI bar */}
            <div className="mx-auto mt-4 inline-flex max-w-full items-center gap-3 rounded-xl border border-zinc-800 bg-[#0D0D10]/90 px-4 py-1.5 font-mono text-xs text-zinc-300">
              <span className="text-emerald-400">$</span>
              <span className="truncate">npx shadcn@latest add @framefoundry/hero-launch-reveal</span>
              <CopyButton
                text="npx shadcn@latest add @framefoundry/hero-launch-reveal"
                label="Copy"
              />
            </div>
          </div>

          {/* Live Hero Remotion Player */}
          <div className="mx-auto mt-8 max-w-4xl">
            <HeroStagePreview />
          </div>
        </div>
      </section>

      {/* Global brand customizer + interactive 12-template grid */}
      <ShowcaseCatalog />

      {/* Agent Skill / CLI / MCP section */}
      <AgentWorkflowSection />

      {/* Pricing */}
      <PricingSection />

      {/* Compact FAQ */}
      <section className="mx-auto max-w-4xl px-6 pb-20">
        <h2 className="text-center font-display text-2xl font-bold text-white">
          Common questions
        </h2>
        <div className="mt-8 divide-y divide-zinc-800 rounded-2xl border border-zinc-800 bg-[#111114]">
          {[
            {
              q: "Do I pay per video render?",
              a: "Never. All previews run locally inside @remotion/player in the browser, and final MP4 exports render on your own machine via npx remotion render."
            },
            {
              q: "How does Pro licensing work with shadcn CLI 3.0 & MCP?",
              a: "After checkout via Lemon Squeezy (or Stripe), you receive a FRAMEFOUNDRY_LICENSE_KEY (emailed via Resend). Add it to .env.local, reference it in components.json or your MCP config, and pull Pro templates straight into src/."
            },
            {
              q: "Can I use templates for client work and commercial launches?",
              a: "Yes. Free templates are MIT-licensed. Pro Solo covers unlimited personal and commercial products; Pro Team covers up to 10 developers plus agency client work."
            }
          ].map((item) => (
            <div key={item.q} className="p-5">
              <h3 className="font-display text-sm font-semibold text-white">{item.q}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
