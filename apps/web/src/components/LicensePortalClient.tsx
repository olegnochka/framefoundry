"use client";

import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, KeyRound, ShieldAlert } from "lucide-react";
import { BRAND } from "@/config/brand";
import { CopyButton } from "./CopyButton";

interface ValidationResponse {
  valid: boolean;
  provider?: string;
  tier?: string;
  error?: string;
}

export const LicensePortalClient: React.FC = () => {
  const searchParams = useSearchParams();
  const demoCheckout = searchParams.get("demoCheckout");
  const demoKey = searchParams.get("key") ?? "";
  const demoTier = searchParams.get("tier") ?? "solo";

  const [licenseKey, setLicenseKey] = useState(demoKey || "ff_test_pro_solo_123");
  const [result, setResult] = useState<ValidationResponse | null>(null);
  const [loading, setLoading] = useState(false);

  async function validate(keyToCheck: string) {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/license/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ licenseKey: keyToCheck })
      });
      const data = (await res.json()) as ValidationResponse;
      setResult(data);
      if (data.valid) {
        window.localStorage.setItem("framefoundry_license_key", keyToCheck.trim());
      }
    } catch {
      setResult({ valid: false, error: "Could not reach /api/license/validate." });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (demoCheckout === "success" && demoKey) {
      setLicenseKey(demoKey);
      void validate(demoKey);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [demoCheckout, demoKey]);

  const registryBaseUrl = `https://${BRAND.domain}`;

  const componentsJsonSnippet = `{
  "$schema": "https://ui.shadcn.com/schema.json",
  "registries": {
    "${BRAND.namespace}": {
      "url": "${registryBaseUrl}/r/{name}.json",
      "headers": {
        "Authorization": "Bearer \${FRAMEFOUNDRY_LICENSE_KEY}"
      }
    }
  }
}`;

  const envSnippet = `FRAMEFOUNDRY_LICENSE_KEY="${licenseKey.trim() || "ff_test_pro_solo_123"}"`;

  const mcpSnippet = `{
  "mcpServers": {
    "framefoundry": {
      "command": "npx",
      "args": ["-y", "${BRAND.mcpPackage}"],
      "env": {
        "FRAMEFOUNDRY_REGISTRY_URL": "${registryBaseUrl}",
        "FRAMEFOUNDRY_LICENSE_KEY": "${licenseKey.trim() || "ff_test_pro_solo_123"}"
      }
    }
  }
}`;

  return (
    <div className="mx-auto max-w-4xl px-6 py-16">
      <div className="text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-500/40 bg-amber-500/15 text-amber-300">
          <KeyRound className="h-6 w-6" />
        </div>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white">
          License Portal &amp; Registry Setup
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          Verify your Pro license key and generate ready-to-paste{" "}
          <code className="font-mono text-zinc-200">components.json</code> and MCP configs.
          Need help?{" "}
          <a
            href={`mailto:${BRAND.supportEmail}`}
            className="text-amber-400 underline decoration-amber-500/40 underline-offset-2"
          >
            {BRAND.supportEmail}
          </a>
        </p>
      </div>

      {demoCheckout === "success" && (
        <div className="mt-8 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-center text-xs text-emerald-200">
          <strong>Sandbox Checkout Complete ({demoTier.toUpperCase()})</strong> — Using local test key{" "}
          <code className="font-mono text-white">{demoKey}</code>. Connect Lemon Squeezy or Stripe in{" "}
          <code className="font-mono text-white">.env.local</code> for live payments.
        </div>
      )}

      <div className="mt-8 rounded-2xl border border-zinc-800 bg-[#111114] p-6">
        <label htmlFor="portal-license-key" className="block text-xs font-medium text-zinc-300">
          License Key
        </label>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row">
          <input
            id="portal-license-key"
            name="licenseKey"
            type="text"
            value={licenseKey}
            onChange={(e) => setLicenseKey(e.target.value)}
            placeholder="ff_test_pro_solo_123"
            className="flex-1 rounded-xl border border-zinc-700 bg-zinc-950 px-4 py-2.5 font-mono text-sm text-white outline-none focus:border-amber-500"
          />
          <button
            type="button"
            disabled={loading}
            onClick={() => void validate(licenseKey)}
            className="rounded-xl bg-amber-500 px-6 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-amber-400 disabled:opacity-60"
          >
            {loading ? "Validating..." : "Validate Key"}
          </button>
        </div>

        <p className="mt-2 text-[11px] text-zinc-500">
          Local dev keys: <code className="font-mono text-zinc-300">ff_test_pro_solo_123</code> (Solo) ·{" "}
          <code className="font-mono text-zinc-300">ff_test_pro_team_456</code> (Team)
        </p>

        {result && (
          <div
            className={`mt-4 flex items-center gap-2.5 rounded-xl border p-3.5 text-xs ${
              result.valid
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                : "border-rose-500/40 bg-rose-500/10 text-rose-200"
            }`}
          >
            {result.valid ? (
              <>
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>
                  Valid <strong>{result.tier?.toUpperCase()}</strong> license verified via{" "}
                  <code className="font-mono">{result.provider}</code>. Pro registry unlocked!
                </span>
              </>
            ) : (
              <>
                <ShieldAlert className="h-4 w-4 shrink-0 text-rose-400" />
                <span>{result.error ?? "Invalid license key."}</span>
              </>
            )}
          </div>
        )}
      </div>

      {/* Generated Config Cards */}
      <div className="mt-8 space-y-5">
        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#111114]">
          <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3">
            <span className="font-mono text-xs text-zinc-300">1. .env.local</span>
            <CopyButton text={envSnippet} />
          </div>
          <pre className="overflow-x-auto bg-[#09090B] p-4 font-mono text-xs text-emerald-300">
            <code>{envSnippet}</code>
          </pre>
        </div>

        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#111114]">
          <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3">
            <span className="font-mono text-xs text-zinc-300">2. components.json (shadcn CLI 3.0)</span>
            <CopyButton text={componentsJsonSnippet} />
          </div>
          <pre className="overflow-x-auto bg-[#09090B] p-4 font-mono text-xs text-zinc-200">
            <code>{componentsJsonSnippet}</code>
          </pre>
        </div>

        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#111114]">
          <div className="flex items-center justify-between border-b border-zinc-800 px-4 py-3">
            <span className="font-mono text-xs text-zinc-300">3. MCP Server Config (Claude Code / Cursor / Antigravity)</span>
            <CopyButton text={mcpSnippet} />
          </div>
          <pre className="overflow-x-auto bg-[#09090B] p-4 font-mono text-xs text-zinc-200">
            <code>{mcpSnippet}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};
