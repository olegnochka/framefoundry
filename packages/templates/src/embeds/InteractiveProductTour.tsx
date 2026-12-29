"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export interface InteractiveProductTourProps {
  productName?: string;
  accentColor?: string;
  stepIntervalMs?: number;
}

const TOUR_STEPS = [
  {
    num: "01",
    title: "Extract Brand Tokens",
    description: "Pull palette, typography & headline copy directly from your repo.",
    previewLabel: "BRAND SYNC",
    stat: "4 tokens matched",
    detail: "obsidian · amber · Space Grotesk · JetBrains Mono"
  },
  {
    num: "02",
    title: "Compose Timeline",
    description: "Pick a Remotion trailer or web embed wired to Zod input props.",
    previewLabel: "TIMELINE",
    stat: "30 fps · 5 scenes",
    detail: "Hook → Contrast → Stage → Features → CTA"
  },
  {
    num: "03",
    title: "Install & Export",
    description: "Install via shadcn CLI 3.0 or render MP4 directly with your agent.",
    previewLabel: "EXPORT",
    stat: "16:9 · 1:1 · 9:16",
    detail: "npx remotion render out/launch.mp4"
  }
];

export const InteractiveProductTour: React.FC<InteractiveProductTourProps> = ({
  productName = "Frame Foundry",
  accentColor = "#F59E0B",
  stepIntervalMs = 3600
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TOUR_STEPS.length);
    }, stepIntervalMs);
    return () => window.clearInterval(timer);
  }, [paused, stepIntervalMs]);

  const current = TOUR_STEPS[activeIndex];

  return (
    <div
      className="grid w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 text-zinc-100 md:grid-cols-[0.95fr_1.35fr]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Left rail */}
      <div className="divide-y divide-zinc-800/80 border-b border-zinc-800 md:border-b-0 md:border-r">
        {TOUR_STEPS.map((step, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={step.num}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="relative flex w-full flex-col items-start p-4 text-left transition-colors hover:bg-zinc-900/60"
            >
              <div className="flex w-full items-center justify-between">
                <span
                  className="font-mono text-xs font-semibold"
                  style={{ color: isActive ? accentColor : "#71717A" }}
                >
                  {step.num}
                </span>
                {isActive && (
                  <span className="text-[10px] font-mono uppercase text-zinc-500">
                    {paused ? "Paused" : "Active"}
                  </span>
                )}
              </div>
              <div className="mt-1 text-sm font-semibold text-zinc-100">{step.title}</div>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">{step.description}</p>
              {isActive && (
                <motion.div
                  key={`bar-${activeIndex}-${paused}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: paused ? 1 : 1 }}
                  transition={{ duration: paused ? 0.2 : stepIntervalMs / 1000, ease: "linear" }}
                  className="absolute bottom-0 left-0 right-0 h-0.5 origin-left"
                  style={{ backgroundColor: accentColor }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Right stage */}
      <div className="relative flex min-h-[240px] flex-col justify-between bg-zinc-900/30 p-6">
        <div className="flex items-center justify-between font-mono text-[11px] text-zinc-500">
          <span>{productName.toUpperCase()} · TOUR</span>
          <span style={{ color: accentColor }}>{current.previewLabel}</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.num}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="my-4 rounded-xl border border-zinc-800 bg-zinc-950 p-5"
          >
            <div className="text-3xl font-bold tracking-tight" style={{ color: accentColor }}>
              {current.stat}
            </div>
            <div className="mt-2 font-mono text-xs text-zinc-300">{current.detail}</div>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center gap-2">
          {TOUR_STEPS.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="h-1.5 rounded-full transition-all"
              style={{
                width: idx === activeIndex ? 28 : 8,
                backgroundColor: idx === activeIndex ? accentColor : "#3F3F46"
              }}
              aria-label={`Jump to step ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
