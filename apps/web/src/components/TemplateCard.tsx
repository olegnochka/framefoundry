"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Film, Lock, MousePointerClick, Sparkles } from "lucide-react";
import {
  type AspectRatioPreset,
  type BrandInputProps,
  getTemplateBySlug
} from "@reelkit/templates";
import { CopyButton } from "./CopyButton";
import { RemotionPreview } from "./RemotionPreview";

export interface TemplateCardProps {
  slug: string;
  brand: BrandInputProps;
  brandVersion: number;
  aspectRatio: AspectRatioPreset;
  ratioVersion: number;
}

export const TemplateCard: React.FC<TemplateCardProps> = ({
  slug,
  brand,
  brandVersion,
  aspectRatio,
  ratioVersion
}) => {
  const tpl = getTemplateBySlug(slug);
  const [selectedExampleId, setSelectedExampleId] = useState<string | null>(null);
  const [useGlobalRatio, setUseGlobalRatio] = useState(true);

  useEffect(() => {
    if (brandVersion > 0) {
      setSelectedExampleId(null);
    }
  }, [brandVersion]);

  useEffect(() => {
    if (ratioVersion > 0) {
      setUseGlobalRatio(true);
    }
  }, [ratioVersion]);

  if (!tpl) return null;

  const activeExample = selectedExampleId
    ? tpl.examples.find((ex) => ex.id === selectedExampleId)
    : null;

  const mergedProps: Record<string, unknown> = activeExample
    ? { ...activeExample.props }
    : {
        ...tpl.defaultProps,
        productName: brand.productName || tpl.defaultProps.productName,
        accentColor: brand.accentColor || tpl.defaultProps.accentColor,
        ...("tagline" in tpl.defaultProps && brand.tagline
          ? { tagline: brand.tagline }
          : {})
      };

  const effectiveRatio: AspectRatioPreset =
    activeExample && !useGlobalRatio
      ? activeExample.aspectRatio
      : aspectRatio;

  const Component = tpl.component;
  const isPro = tpl.tier === "pro";
  const cliCmd = `npx shadcn@latest add @framefoundry/${tpl.slug}`;
  const seconds = (tpl.durationInFrames / tpl.fps).toFixed(0);
  const studioHref = activeExample
    ? `/templates/${tpl.slug}?example=${activeExample.id}`
    : `/templates/${tpl.slug}`;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-800/90 bg-[#111114] transition hover:border-zinc-700">
      {/* Live preview stage */}
      <div className="relative border-b border-zinc-800/80 bg-[#09090B] p-3">
        <div className="mb-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {isPro ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                <Lock className="h-2.5 w-2.5" />
                Pro
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                <Sparkles className="h-2.5 w-2.5" />
                Free MIT
              </span>
            )}

            <span className="inline-flex items-center gap-1 rounded-full border border-zinc-800 bg-zinc-900 px-2 py-0.5 font-mono text-[10px] text-zinc-400">
              {tpl.format === "remotion" ? (
                <>
                  <Film className="h-2.5 w-2.5" />
                  {seconds}s · {tpl.fps}fps
                </>
              ) : (
                <>
                  <MousePointerClick className="h-2.5 w-2.5" />
                  Web Embed
                </>
              )}
            </span>
          </div>

          <span className="font-mono text-[10px] text-zinc-500">{tpl.category}</span>
        </div>

        {tpl.format === "remotion" ? (
          <RemotionPreview
            component={Component}
            inputProps={mergedProps}
            durationInFrames={tpl.durationInFrames}
            fps={tpl.fps}
            aspectRatio={effectiveRatio}
            controls={false}
            autoPlay
            loop
          />
        ) : (
          <div className="min-h-[230px] overflow-hidden rounded-xl">
            <Component {...mergedProps} />
          </div>
        )}
      </div>

      {/* Card footer */}
      <div className="flex flex-1 flex-col justify-between gap-3 p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <Link
              href={studioHref}
              className="font-display text-base font-semibold text-white transition group-hover:text-amber-300"
            >
              {tpl.title}
            </Link>
            <Link
              href={studioHref}
              aria-label={`Open ${tpl.title} studio`}
              className="rounded-lg border border-zinc-800 bg-zinc-900 p-1.5 text-zinc-400 transition hover:border-zinc-600 hover:text-white"
            >
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-zinc-400">
            {activeExample ? activeExample.description : tpl.tagline}
          </p>

          {/* Interactive Example Switcher Pills */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="mr-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
              Examples:
            </span>
            {tpl.examples.map((ex) => {
              const active = selectedExampleId === ex.id;
              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => {
                    if (active) {
                      setSelectedExampleId(null);
                      setUseGlobalRatio(true);
                    } else {
                      setSelectedExampleId(ex.id);
                      setUseGlobalRatio(false);
                    }
                  }}
                  className={`rounded-full border px-2 py-0.5 text-[11px] transition ${
                    active
                      ? "border-amber-500/60 bg-amber-500/15 font-medium text-amber-200"
                      : "border-zinc-800 bg-zinc-950 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200"
                  }`}
                >
                  {ex.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-zinc-800/80 pt-3">
          <code className="truncate font-mono text-[11px] text-zinc-400">
            @framefoundry/{tpl.slug}
          </code>
          <div className="flex items-center gap-1.5">
            <CopyButton text={cliCmd} label="CLI" />
            <Link
              href={studioHref}
              className="inline-flex items-center rounded-lg bg-zinc-100 px-2.5 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-white"
            >
              Studio
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};
