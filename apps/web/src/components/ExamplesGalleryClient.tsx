"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Film, Lock, MousePointerClick, Sparkles } from "lucide-react";
import {
  TEMPLATES,
  type TemplateExampleIndustry
} from "@reelkit/templates";
import { RemotionPreview } from "./RemotionPreview";

const INDUSTRIES: ("All" | TemplateExampleIndustry)[] = [
  "All",
  "AI & DevTools",
  "SaaS & Launch",
  "Fintech & Data",
  "Mobile & Social"
];

const PAGE_SIZE = 12;

export const ExamplesGalleryClient: React.FC = () => {
  const [industry, setIndustry] = useState<"All" | TemplateExampleIndustry>("All");
  const [templateSlug, setTemplateSlug] = useState<string>("all");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const allExamples = useMemo(() => {
    return TEMPLATES.flatMap((tpl) =>
      tpl.examples.map((example) => ({
        tpl,
        example,
        key: `${tpl.slug}:${example.id}`
      }))
    );
  }, []);

  const filtered = useMemo(() => {
    return allExamples.filter(({ tpl, example }) => {
      if (industry !== "All" && example.industry !== industry) return false;
      if (templateSlug !== "all" && tpl.slug !== templateSlug) return false;
      return true;
    });
  }, [allExamples, industry, templateSlug]);

  const shown = filtered.slice(0, visibleCount);
  const remaining = filtered.length - shown.length;

  return (
    <div className="mx-auto max-w-7xl px-6 py-14">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-zinc-800 pb-8 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
            Real-World Showcase
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {allExamples.length} live template examples
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-zinc-400 sm:text-base">
            Three curated industry presets for every Frame Foundry template across{" "}
            <span className="text-zinc-200">16:9</span>,{" "}
            <span className="text-zinc-200">1:1</span>, and{" "}
            <span className="text-zinc-200">9:16</span>. Open any example straight
            in Studio to edit copy, colors, and copy the React/Remotion usage snippet.
          </p>
        </div>
        <Link
          href="/#templates"
          className="inline-flex w-fit items-center rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2 text-xs font-medium text-zinc-100 transition hover:border-zinc-500"
        >
          Back to 12 Templates
        </Link>
      </div>

      {/* Filters */}
      <div className="mt-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2">
          {INDUSTRIES.map((ind) => {
            const count =
              ind === "All"
                ? allExamples.length
                : allExamples.filter((item) => item.example.industry === ind).length;
            const active = industry === ind;
            return (
              <button
                key={ind}
                type="button"
                onClick={() => {
                  setIndustry(ind);
                  setVisibleCount(PAGE_SIZE);
                }}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? "border-amber-500/60 bg-amber-500/15 text-amber-200"
                    : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-700 hover:text-zinc-100"
                }`}
              >
                <span>{ind}</span>
                <span className="font-mono text-[10px] opacity-75">{count}</span>
              </button>
            );
          })}
        </div>

        <label htmlFor="examples-template-filter" className="flex items-center gap-2 text-xs text-zinc-400">
          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
            Template
          </span>
          <select
            id="examples-template-filter"
            name="template"
            value={templateSlug}
            onChange={(e) => {
              setTemplateSlug(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-100 outline-none focus:border-amber-500/70"
          >
            <option value="all">All 12 Templates</option>
            {TEMPLATES.map((tpl) => (
              <option key={tpl.slug} value={tpl.slug}>
                {tpl.title} ({tpl.examples.length})
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Grid */}
      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {shown.map(({ tpl, example, key }) => {
          const Component = tpl.component;
          const accent =
            typeof example.props.accentColor === "string"
              ? example.props.accentColor
              : "#F59E0B";
          const href = `/templates/${tpl.slug}?example=${example.id}`;

          return (
            <article
              key={key}
              className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#111114] transition hover:border-zinc-700"
            >
              <div className="border-b border-zinc-800/80 bg-[#09090B] p-3">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-zinc-400">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: accent }}
                    />
                    {example.industry}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="rounded border border-zinc-800 bg-zinc-900 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                      {example.aspectRatio}
                    </span>
                    {tpl.tier === "pro" ? (
                      <span className="inline-flex items-center gap-1 rounded border border-amber-500/40 bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] text-amber-300">
                        <Lock className="h-2.5 w-2.5" />
                        Pro
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] text-emerald-300">
                        <Sparkles className="h-2.5 w-2.5" />
                        Free
                      </span>
                    )}
                  </div>
                </div>

                {tpl.format === "remotion" ? (
                  <RemotionPreview
                    component={Component}
                    inputProps={example.props}
                    durationInFrames={tpl.durationInFrames}
                    fps={tpl.fps}
                    aspectRatio={example.aspectRatio}
                    controls={false}
                    autoPlay={false}
                    loop
                  />
                ) : (
                  <div className="min-h-[210px] overflow-hidden rounded-xl">
                    <Component {...example.props} />
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col justify-between gap-4 p-4">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="font-display text-sm font-semibold text-white">
                        {example.label}
                      </h2>
                      <p className="mt-0.5 inline-flex items-center gap-1 font-mono text-[10px] text-zinc-500">
                        {tpl.format === "remotion" ? (
                          <Film className="h-2.5 w-2.5" />
                        ) : (
                          <MousePointerClick className="h-2.5 w-2.5" />
                        )}
                        {tpl.title}
                      </p>
                    </div>
                    <Link
                      href={href}
                      aria-label={`Open ${example.label} example in Studio`}
                      className="rounded-lg border border-zinc-800 bg-zinc-900 p-1.5 text-zinc-400 transition hover:border-zinc-600 hover:text-white"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                    {example.description}
                  </p>
                </div>

                <Link
                  href={href}
                  className="inline-flex w-full items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-100 transition hover:border-amber-500/60 hover:bg-amber-500/10 hover:text-amber-200"
                >
                  Open in Studio →
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {remaining > 0 && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            className="rounded-xl border border-zinc-700 bg-zinc-900 px-6 py-2.5 text-xs font-semibold text-zinc-100 transition hover:border-amber-500/60 hover:text-amber-200"
          >
            Load {Math.min(PAGE_SIZE, remaining)} more examples ({remaining} remaining)
          </button>
        </div>
      )}
    </div>
  );
};
