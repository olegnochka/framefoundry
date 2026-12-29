"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, SlidersHorizontal } from "lucide-react";
import {
  type AspectRatioPreset,
  type BrandInputProps,
  TEMPLATES
} from "@reelkit/templates";
import { ACCENT_SWATCHES } from "@/config/brand";
import { TemplateCard } from "./TemplateCard";

type FilterMode = "all" | "remotion" | "embed" | "free" | "pro";

export const ShowcaseCatalog: React.FC = () => {
  const [filter, setFilter] = useState<FilterMode>("all");
  const [aspectRatio, setAspectRatio] = useState<AspectRatioPreset>("16:9");
  const [ratioVersion, setRatioVersion] = useState(0);
  const [brandVersion, setBrandVersion] = useState(0);
  const [brand, setBrand] = useState<BrandInputProps>({
    productName: "Frame Foundry",
    tagline: "Launch videos your coding agent can actually ship.",
    accentColor: "#F59E0B"
  });

  const updateBrand = (patch: Partial<BrandInputProps>) => {
    setBrand((prev) => ({ ...prev, ...patch }));
    setBrandVersion((v) => v + 1);
  };

  const updateRatio = (next: AspectRatioPreset) => {
    setAspectRatio(next);
    setRatioVersion((v) => v + 1);
  };

  const filtered = useMemo(() => {
    return TEMPLATES.filter((t) => {
      if (filter === "remotion") return t.format === "remotion";
      if (filter === "embed") return t.format === "embed";
      if (filter === "free") return t.tier === "free";
      if (filter === "pro") return t.tier === "pro";
      return true;
    });
  }, [filter]);

  const totalExamples = useMemo(
    () => TEMPLATES.reduce((sum, t) => sum + t.examples.length, 0),
    []
  );

  const filterTabs: { id: FilterMode; label: string; count: number }[] = [
    { id: "all", label: "All", count: TEMPLATES.length },
    {
      id: "remotion",
      label: "Remotion Videos",
      count: TEMPLATES.filter((t) => t.format === "remotion").length
    },
    {
      id: "embed",
      label: "Web Embeds",
      count: TEMPLATES.filter((t) => t.format === "embed").length
    },
    {
      id: "free",
      label: "Free MIT",
      count: TEMPLATES.filter((t) => t.tier === "free").length
    },
    {
      id: "pro",
      label: "Pro",
      count: TEMPLATES.filter((t) => t.tier === "pro").length
    }
  ];

  return (
    <section id="templates" className="mx-auto max-w-7xl px-6 py-20">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
            Interactive Catalog
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            12 studio-grade templates. {totalExamples} live examples.
          </h2>
        </div>
        <div className="flex flex-col items-start gap-2 md:items-end">
          <p className="max-w-md text-sm text-zinc-400 md:text-right">
            Switch real-world example pills on any card, or customize globally below via{" "}
            <code className="font-mono text-zinc-200">@remotion/player</code> and{" "}
            <code className="font-mono text-zinc-200">motion/react</code>.
          </p>
          <Link
            href="/examples"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-400 transition hover:text-amber-300"
          >
            Browse all {totalExamples} examples gallery
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Global "Try Your Brand Live" bar */}
      <div className="mt-8 rounded-2xl border border-zinc-800 bg-[#111114] p-4 shadow-xl">
        <div className="mb-3 flex items-center gap-2 text-xs font-medium text-zinc-300">
          <SlidersHorizontal className="h-3.5 w-3.5 text-amber-400" />
          Try your brand live across all 12 previews
        </div>

        <div className="grid gap-3 md:grid-cols-[1fr_1.4fr_auto_auto]">
          <label htmlFor="rk-brand-name" className="flex flex-col gap-1">
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Product Name
            </span>
            <input
              id="rk-brand-name"
              name="productName"
              type="text"
              value={brand.productName}
              onChange={(e) => updateBrand({ productName: e.target.value })}
              placeholder="Acme AI"
              className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white outline-none transition focus:border-amber-500/70"
            />
          </label>

          <label htmlFor="rk-brand-tagline" className="flex flex-col gap-1">
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Tagline
            </span>
            <input
              id="rk-brand-tagline"
              name="tagline"
              type="text"
              value={brand.tagline}
              onChange={(e) => updateBrand({ tagline: e.target.value })}
              placeholder="Ship faster with motion"
              className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white outline-none transition focus:border-amber-500/70"
            />
          </label>

          <div className="flex flex-col gap-1">
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Accent
            </span>
            <div className="flex h-[38px] items-center gap-1.5 rounded-lg border border-zinc-800 bg-zinc-950 px-2">
              {ACCENT_SWATCHES.map((swatch) => (
                <button
                  key={swatch.hex}
                  type="button"
                  title={swatch.label}
                  onClick={() => updateBrand({ accentColor: swatch.hex })}
                  className={`h-5 w-5 rounded-full border transition ${
                    brand.accentColor.toLowerCase() === swatch.hex.toLowerCase()
                      ? "scale-110 border-white"
                      : "border-zinc-700 opacity-75 hover:opacity-100"
                  }`}
                  style={{ backgroundColor: swatch.hex }}
                />
              ))}
              <label
                htmlFor="rk-brand-accent"
                title="Custom hex color"
                className="relative ml-0.5 h-5 w-5 cursor-pointer overflow-hidden rounded-full border border-zinc-600"
                style={{ backgroundColor: brand.accentColor }}
              >
                <input
                  id="rk-brand-accent"
                  name="accentColor"
                  type="color"
                  aria-label="Custom accent color"
                  value={brand.accentColor}
                  onChange={(e) => updateBrand({ accentColor: e.target.value })}
                  className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                />
              </label>
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Ratio
            </span>
            <div className="flex h-[38px] items-center rounded-lg border border-zinc-800 bg-zinc-950 p-1">
              {(["16:9", "1:1", "9:16"] as AspectRatioPreset[]).map((ratio) => (
                <button
                  key={ratio}
                  type="button"
                  onClick={() => updateRatio(ratio)}
                  className={`rounded-md px-2.5 py-1 font-mono text-xs transition ${
                    aspectRatio === ratio
                      ? "bg-zinc-100 font-semibold text-zinc-950"
                      : "text-zinc-400 hover:text-white"
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Filter pills */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        {filterTabs.map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                active
                  ? "border-amber-500/60 bg-amber-500/15 text-amber-200"
                  : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
              }`}
            >
              <span>{tab.label}</span>
              <span className="font-mono text-[10px] opacity-75">{tab.count}</span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filtered.map((tpl) => (
          <TemplateCard
            key={tpl.slug}
            slug={tpl.slug}
            brand={brand}
            brandVersion={brandVersion}
            aspectRatio={aspectRatio}
            ratioVersion={ratioVersion}
          />
        ))}
      </div>
    </section>
  );
};
