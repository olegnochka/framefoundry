"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Loader2, ShieldCheck } from "lucide-react";
import { BRAND } from "@/config/brand";

export const PricingSection: React.FC = () => {
  const [loadingTier, setLoadingTier] = useState<"solo" | "team" | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleCheckout(tier: "solo" | "team") {
    setError(null);
    setLoadingTier(tier);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tier })
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        setError(data.error ?? "Unable to start checkout.");
        return;
      }
      window.location.href = data.url;
    } catch {
      setError("Network error starting checkout.");
    } finally {
      setLoadingTier(null);
    }
  }

  return (
    <section id="pricing" className="mx-auto max-w-7xl px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber-400">
          One-Time License · No Subscription
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Pay once. Ship every launch forever.
        </h2>
        <p className="mt-3 text-sm text-zinc-400">
          Merchant-of-record checkout via <span className="text-zinc-200">Lemon Squeezy</span> (global VAT/tax handled automatically) with switchable <span className="text-zinc-200">Stripe</span> adapter.
        </p>
      </div>

      {error && (
        <div className="mx-auto mt-6 max-w-lg rounded-xl border border-rose-500/40 bg-rose-500/10 px-4 py-2.5 text-center text-xs text-rose-200">
          {error}
        </div>
      )}

      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        {/* Free Tier */}
        <div className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#111114] p-7">
          <div>
            <div className="font-display text-lg font-semibold text-white">
              {BRAND.pricing.free.name}
            </div>
            <p className="mt-1 text-xs text-zinc-400">{BRAND.pricing.free.subtitle}</p>
            <div className="mt-6 flex items-baseline gap-2">
              <span className="font-display text-4xl font-bold text-white">
                {BRAND.pricing.free.price}
              </span>
              <span className="text-xs text-zinc-500">forever</span>
            </div>
            <ul className="mt-6 space-y-3 text-xs text-zinc-300">
              {BRAND.pricing.free.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
          <Link
            href="/#templates"
            className="mt-8 inline-flex w-full items-center justify-center rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-100 transition hover:border-zinc-500 hover:bg-zinc-800"
          >
            Browse Free Templates
          </Link>
        </div>

        {/* Pro Solo */}
        <div className="relative flex flex-col justify-between rounded-2xl border border-amber-500/60 bg-gradient-to-b from-amber-500/[0.08] to-[#111114] p-7 shadow-2xl shadow-amber-950/20">
          <span className="absolute -top-3 left-6 rounded-full bg-amber-500 px-3 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-950">
            Most Popular · Early Bird
          </span>
          <div>
            <div className="font-display text-lg font-semibold text-white">
              {BRAND.pricing.solo.name}
            </div>
            <p className="mt-1 text-xs text-zinc-400">{BRAND.pricing.solo.subtitle}</p>
            <div className="mt-6 flex items-baseline gap-2.5">
              <span className="font-display text-4xl font-bold text-white">
                {BRAND.pricing.solo.earlyBirdPrice}
              </span>
              <span className="text-sm text-zinc-500 line-through">
                {BRAND.pricing.solo.price}
              </span>
              <span className="text-xs text-zinc-400">one-time</span>
            </div>
            <ul className="mt-6 space-y-3 text-xs text-zinc-200">
              {BRAND.pricing.solo.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
          <button
            type="button"
            disabled={loadingTier !== null}
            onClick={() => handleCheckout("solo")}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-amber-400 disabled:opacity-60"
          >
            {loadingTier === "solo" && <Loader2 className="h-4 w-4 animate-spin" />}
            Get Pro Solo — {BRAND.pricing.solo.earlyBirdPrice}
          </button>
        </div>

        {/* Pro Team */}
        <div className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-[#111114] p-7">
          <div>
            <div className="font-display text-lg font-semibold text-white">
              {BRAND.pricing.team.name}
            </div>
            <p className="mt-1 text-xs text-zinc-400">{BRAND.pricing.team.subtitle}</p>
            <div className="mt-6 flex items-baseline gap-2.5">
              <span className="font-display text-4xl font-bold text-white">
                {BRAND.pricing.team.earlyBirdPrice}
              </span>
              <span className="text-sm text-zinc-500 line-through">
                {BRAND.pricing.team.price}
              </span>
              <span className="text-xs text-zinc-400">one-time</span>
            </div>
            <ul className="mt-6 space-y-3 text-xs text-zinc-300">
              {BRAND.pricing.team.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
          <button
            type="button"
            disabled={loadingTier !== null}
            onClick={() => handleCheckout("team")}
            className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-100 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-white disabled:opacity-60"
          >
            {loadingTier === "team" && <Loader2 className="h-4 w-4 animate-spin" />}
            Get Pro Team — {BRAND.pricing.team.earlyBirdPrice}
          </button>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-center gap-2 text-xs text-zinc-500">
        <ShieldCheck className="h-4 w-4 text-emerald-400" />
        <span>
          Local sandbox mode uses <code className="font-mono text-zinc-300">ff_test_pro_solo_123</code> for instant end-to-end testing before live keys are connected.
        </span>
      </div>
    </section>
  );
};
