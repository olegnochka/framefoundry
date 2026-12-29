"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export interface InteractiveBrowserStageProps {
  productName?: string;
  tagline?: string;
  accentColor?: string;
}

const TABS = [
  {
    id: "overview",
    label: "Overview",
    headline: "Ship launch visuals alongside code",
    metric: "1.2s",
    metricLabel: "Install time via CLI",
    bars: [42, 68, 56, 84, 72, 95]
  },
  {
    id: "analytics",
    label: "Analytics",
    headline: "Higher landing page dwell & conversion",
    metric: "+38%",
    metricLabel: "Avg. hero engagement",
    bars: [30, 48, 62, 71, 88, 98]
  },
  {
    id: "agents",
    label: "Agents",
    headline: "Zero-touch customization via MCP",
    metric: "12",
    metricLabel: "Typed motion templates",
    bars: [65, 58, 79, 86, 81, 92]
  }
];

export const InteractiveBrowserStage: React.FC<InteractiveBrowserStageProps> = ({
  productName = "Frame Foundry",
  tagline = "Click tabs or hover the hotspot pin",
  accentColor = "#F59E0B"
}) => {
  const [activeId, setActiveId] = useState(TABS[0].id);
  const [showPin, setShowPin] = useState(false);
  const activeTab = TABS.find((t) => t.id === activeId) ?? TABS[0];

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 text-zinc-100 shadow-2xl">
      {/* Top browser chrome */}
      <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/80 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
        </div>
        <div className="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-0.5 font-mono text-[11px] text-zinc-400">
          {productName.toLowerCase().replace(/\s+/g, "")}.dev
        </div>
        <span className="text-[11px] font-medium text-emerald-400">● Live</span>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/80 px-4 py-3">
        <div className="inline-flex rounded-lg border border-zinc-800 bg-zinc-900 p-1">
          {TABS.map((tab) => {
            const isActive = tab.id === activeId;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveId(tab.id)}
                className="relative rounded-md px-3 py-1.5 text-xs font-medium transition-colors"
                style={{ color: isActive ? "#09090B" : "#A1A1AA" }}
              >
                {isActive && (
                  <motion.span
                    layoutId="ff-browser-tab-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-md"
                    style={{ backgroundColor: accentColor }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
        <span className="text-xs text-zinc-500">{tagline}</span>
      </div>

      {/* Animated stage body */}
      <div className="relative min-h-[210px] p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="grid gap-4 sm:grid-cols-[1.4fr_1fr]"
          >
            <div className="flex flex-col justify-between rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-widest" style={{ color: accentColor }}>
                  {productName} · {activeTab.label}
                </div>
                <h4 className="mt-1.5 text-lg font-semibold tracking-tight text-zinc-50">
                  {activeTab.headline}
                </h4>
              </div>
              <div className="mt-5 flex h-16 items-end gap-2">
                {activeTab.bars.map((heightPct, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${heightPct}%` }}
                    transition={{ type: "spring", stiffness: 200, damping: 20, delay: i * 0.04 }}
                    className="flex-1 rounded-t-md"
                    style={{
                      backgroundColor: i === activeTab.bars.length - 1 ? accentColor : "rgba(255,255,255,0.12)"
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="relative flex flex-col justify-center rounded-xl border border-zinc-800 bg-zinc-900/50 p-4">
              <div className="text-4xl font-bold tracking-tight" style={{ color: accentColor }}>
                {activeTab.metric}
              </div>
              <div className="mt-1 text-xs text-zinc-400">{activeTab.metricLabel}</div>

              {/* Interactive hotspot pin */}
              <button
                type="button"
                onClick={() => setShowPin((v) => !v)}
                onMouseEnter={() => setShowPin(true)}
                onMouseLeave={() => setShowPin(false)}
                className="absolute right-3 top-3 flex h-6 w-6 items-center justify-center rounded-full border border-zinc-700 bg-zinc-950 text-[11px] font-bold"
                style={{ color: accentColor }}
                aria-label="Toggle hotspot detail"
              >
                +
              </button>

              <AnimatePresence>
                {showPin && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.92, y: 4 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    className="absolute right-3 top-11 z-20 w-44 rounded-lg border border-zinc-700 bg-zinc-900 p-2.5 text-[11px] text-zinc-300 shadow-xl"
                  >
                    Styled with spring motion & brand token props.
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
