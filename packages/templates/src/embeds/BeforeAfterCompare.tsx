"use client";

import React, { useState } from "react";
import { motion } from "motion/react";

export interface BeforeAfterCompareProps {
  productName?: string;
  beforeLabel?: string;
  afterLabel?: string;
  accentColor?: string;
}

export const BeforeAfterCompare: React.FC<BeforeAfterCompareProps> = ({
  productName = "Frame Foundry",
  beforeLabel = "Generic AI Slop",
  afterLabel = "Crafted Brand System",
  accentColor = "#10B981"
}) => {
  const [position, setPosition] = useState(52);

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-4 text-zinc-100">
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="font-mono text-zinc-400">{productName} · DRAG TO COMPARE</span>
        <span className="font-mono" style={{ color: accentColor }}>
          {position}%
        </span>
      </div>

      <div className="relative h-56 w-full overflow-hidden rounded-xl border border-zinc-800 select-none">
        {/* AFTER Layer (Base — aligned right for clean default split) */}
        <div
          className="absolute inset-0 flex flex-col justify-between p-5"
          style={{
            background: `linear-gradient(135deg, #0D1110 0%, #09090B 60%, ${accentColor}1F 100%)`
          }}
        >
          <div className="flex items-center justify-end gap-2">
            <span className="hidden font-mono text-[10px] text-zinc-400 sm:inline">
              60fps · crisp
            </span>
            <span
              className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
              style={{ backgroundColor: `${accentColor}24`, color: accentColor }}
            >
              {afterLabel}
            </span>
          </div>
          <div className="ml-auto max-w-[46%] text-right">
            <div className="text-lg font-bold tracking-tight text-white sm:text-xl">
              Studio typography
            </div>
            <div className="mt-1 text-xs text-zinc-400">
              High-contrast surfaces &amp; calm spring motion.
            </div>
          </div>
        </div>

        {/* BEFORE Layer (Clipped — aligned left for clean default split) */}
        <motion.div
          className="absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-purple-950 via-zinc-900 to-fuchsia-950 p-5"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <div className="flex items-center justify-start">
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] font-medium text-purple-200">
              {beforeLabel}
            </span>
          </div>
          <div className="max-w-[44%]">
            <div className="text-lg font-normal text-purple-200/80 sm:text-xl">
              Default template
            </div>
            <div className="mt-1 text-xs text-purple-300/60">
              Cluttered purple gradients &amp; static shots.
            </div>
          </div>
        </motion.div>

        {/* Divider handle */}
        <div
          className="pointer-events-none absolute bottom-0 top-0 z-10 w-0.5 bg-white/80"
          style={{ left: `${position}%` }}
        >
          <div
            className="absolute left-1/2 top-1/2 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-900 text-xs font-bold text-zinc-950 shadow-lg"
            style={{ backgroundColor: accentColor }}
          >
            ↔
          </div>
        </div>

        {/* Accessible range control */}
        <input
          type="range"
          min={8}
          max={92}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Compare before and after"
          className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
    </div>
  );
};
