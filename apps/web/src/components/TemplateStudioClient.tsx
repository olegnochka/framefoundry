"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Braces,
  Code2,
  Film,
  KeyRound,
  Lock,
  Sparkles,
  Terminal,
  Wand2
} from "lucide-react";
import {
  ASPECT_DIMENSIONS,
  type AspectRatioPreset,
  getTemplateBySlug
} from "@reelkit/templates";
import { CopyButton } from "./CopyButton";
import { RemotionPreview } from "./RemotionPreview";

type StudioTab = "cli" | "usage" | "code" | "prompt" | "render";

export const TemplateStudioClient: React.FC<{ slug: string }> = ({ slug }) => {
  const tpl = getTemplateBySlug(slug);
  const searchParams = useSearchParams();
  const exampleParam = searchParams.get("example");

  const initialExample =
    exampleParam && tpl
      ? tpl.examples.find((ex) => ex.id === exampleParam)
      : undefined;

  const [selectedExampleId, setSelectedExampleId] = useState<string | null>(
    initialExample?.id ?? null
  );
  const [propsState, setPropsState] = useState<Record<string, unknown>>(() => ({
    ...(initialExample?.props ?? tpl?.defaultProps ?? {})
  }));
  const [aspectRatio, setAspectRatio] = useState<AspectRatioPreset>(
    initialExample?.aspectRatio ?? tpl?.defaultAspectRatio ?? "16:9"
  );
  const [activeTab, setActiveTab] = useState<StudioTab>("usage");
  const [licenseKey, setLicenseKey] = useState("");
  const [sourceCode, setSourceCode] = useState<string | null>(null);
  const [codeError, setCodeError] = useState<string | null>(null);
  const [loadingCode, setLoadingCode] = useState(false);

  useEffect(() => {
    if (!tpl || !exampleParam) return;
    const match = tpl.examples.find((ex) => ex.id === exampleParam);
    if (match) {
      setSelectedExampleId(match.id);
      setPropsState({ ...match.props });
      setAspectRatio(match.aspectRatio);
    }
  }, [exampleParam, tpl]);

  useEffect(() => {
    const saved = window.localStorage.getItem("framefoundry_license_key");
    if (saved) {
      setLicenseKey(saved);
    }
  }, []);

  async function fetchSource(keyOverride?: string) {
    if (!tpl) return;
    setLoadingCode(true);
    setCodeError(null);
    try {
      const keyToUse = (keyOverride ?? licenseKey).trim();
      const headers: Record<string, string> = {};
      if (keyToUse) {
        headers.Authorization = `Bearer ${keyToUse}`;
      }
      const res = await fetch(`/r/${tpl.slug}.json`, { headers });
      const data = (await res.json()) as {
        files?: { content: string }[];
        error?: string;
      };
      if (!res.ok) {
        setSourceCode(null);
        setCodeError(data.error ?? "Pro license key required.");
        return;
      }
      if (data.files?.[0]?.content) {
        setSourceCode(data.files[0].content);
        if (keyToUse && tpl.tier === "pro") {
          window.localStorage.setItem("framefoundry_license_key", keyToUse);
        }
      }
    } catch {
      setCodeError("Failed to reach local registry endpoint.");
    } finally {
      setLoadingCode(false);
    }
  }

  useEffect(() => {
    if (!tpl) return;
    if (tpl.tier === "free") {
      void fetchSource("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug]);

  if (!tpl) {
    return (
      <div className="mx-auto max-w-4xl px-6 py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-white">
          Template not found
        </h1>
        <Link href="/" className="mt-4 inline-block text-sm text-amber-400 underline">
          Back to catalog
        </Link>
      </div>
    );
  }

  const Component = tpl.component;
  const dims = ASPECT_DIMENSIONS[aspectRatio];
  const cliCmd = `npx shadcn@latest add @framefoundry/${tpl.slug}`;
  const usageCode = tpl.usageSnippet(propsState, aspectRatio);
  const renderCmd =
    tpl.format === "remotion"
      ? `npx remotion render src/index.ts ${tpl.slug} out/${tpl.slug}.mp4 --width=${dims.width} --height=${dims.height} --props='${JSON.stringify(propsState)}'`
      : `// Web embed: render <${tpl.title.replace(/[^a-zA-Z0-9]/g, "")} /> inside any React/Next.js page\n${cliCmd}`;

  const promptText = tpl.agentPrompt({
    productName: String(propsState.productName ?? "Frame Foundry"),
    tagline: String(propsState.tagline ?? tpl.tagline),
    accentColor: String(propsState.accentColor ?? "#F59E0B")
  });

  const applyExample = (exampleId: string) => {
    const match = tpl.examples.find((ex) => ex.id === exampleId);
    if (!match) return;
    setSelectedExampleId(match.id);
    setPropsState({ ...match.props });
    setAspectRatio(match.aspectRatio);
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 border-b border-zinc-800 pb-6 md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-4 text-xs text-zinc-400">
            <Link
              href="/#templates"
              className="inline-flex items-center gap-1.5 transition hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to catalog
            </Link>
            <span className="text-zinc-700">/</span>
            <Link href="/examples" className="transition hover:text-amber-300">
              All 36 examples
            </Link>
          </div>
          <div className="mt-2 flex flex-wrap items-center gap-2.5">
            <h1 className="font-display text-3xl font-bold tracking-tight text-white">
              {tpl.title}
            </h1>
            {tpl.tier === "pro" ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/40 bg-amber-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase text-amber-300">
                <Lock className="h-3 w-3" />
                Pro
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase text-emerald-300">
                <Sparkles className="h-3 w-3" />
                Free MIT
              </span>
            )}
          </div>
          <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">
            {tpl.description}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <CopyButton text={cliCmd} label="Copy CLI" />
          {tpl.tier === "pro" && (
            <Link
              href="/#pricing"
              className="rounded-lg bg-amber-500 px-3.5 py-1.5 text-xs font-semibold text-zinc-950 transition hover:bg-amber-400"
            >
              Unlock Pro
            </Link>
          )}
        </div>
      </div>

      {/* Example Presets Strip */}
      <div className="mt-6">
        <div className="mb-2.5 flex items-center justify-between">
          <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            Example Presets ({tpl.examples.length})
          </span>
          <button
            type="button"
            onClick={() => {
              setSelectedExampleId(null);
              setPropsState({ ...tpl.defaultProps });
              setAspectRatio(tpl.defaultAspectRatio);
            }}
            className="font-mono text-[11px] text-zinc-500 transition hover:text-zinc-200"
          >
            Load default
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-3">
          {tpl.examples.map((ex) => {
            const active = selectedExampleId === ex.id;
            const accent =
              typeof ex.props.accentColor === "string"
                ? ex.props.accentColor
                : "#F59E0B";
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => applyExample(ex.id)}
                className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition ${
                  active
                    ? "border-amber-500/70 bg-amber-500/[0.07]"
                    : "border-zinc-800 bg-[#111114] hover:border-zinc-700"
                }`}
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="flex items-center gap-2 font-display text-sm font-semibold text-white">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: accent }}
                    />
                    {ex.label}
                  </span>
                  <span className="rounded border border-zinc-800 bg-zinc-950 px-1.5 py-0.5 font-mono text-[10px] text-zinc-400">
                    {ex.aspectRatio}
                  </span>
                </div>
                <span className="mt-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  {ex.industry}
                </span>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                  {ex.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Studio Stage + Props Inspector */}
      <div className="mt-8 grid gap-6 lg:grid-cols-[1.55fr_0.9fr]">
        <div className="space-y-4">
          {tpl.format === "remotion" && (
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                <Film className="h-3.5 w-3.5 text-amber-400" />
                <span>
                  {dims.width}×{dims.height} · {tpl.fps}fps ·{" "}
                  {(tpl.durationInFrames / tpl.fps).toFixed(1)}s
                </span>
              </div>
              <div className="inline-flex rounded-lg border border-zinc-800 bg-zinc-950 p-1">
                {(["16:9", "1:1", "9:16"] as AspectRatioPreset[]).map((ratio) => (
                  <button
                    key={ratio}
                    type="button"
                    onClick={() => setAspectRatio(ratio)}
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
          )}

          <div className="rounded-2xl border border-zinc-800 bg-[#0D0D10] p-4">
            {tpl.format === "remotion" ? (
              <RemotionPreview
                component={Component}
                inputProps={propsState}
                durationInFrames={tpl.durationInFrames}
                fps={tpl.fps}
                aspectRatio={aspectRatio}
                controls
                autoPlay
                loop
              />
            ) : (
              <div className="py-4">
                <Component {...propsState} />
              </div>
            )}
          </div>
        </div>

        {/* Live Props Editor */}
        <aside className="rounded-2xl border border-zinc-800 bg-[#111114] p-5">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
            <h2 className="font-display text-sm font-semibold text-white">
              Live Input Props
            </h2>
            <button
              type="button"
              onClick={() => {
                setSelectedExampleId(null);
                setPropsState({ ...tpl.defaultProps });
                setAspectRatio(tpl.defaultAspectRatio);
              }}
              className="font-mono text-[11px] text-zinc-400 hover:text-white"
            >
              Reset
            </button>
          </div>

          <div className="mt-4 space-y-4">
            {tpl.editableFields.map((field) => {
              const rawVal = propsState[field.key];
              const fieldId = `prop-${field.key}`;
              if (field.type === "color") {
                return (
                  <div key={field.key} className="space-y-1.5">
                    <label
                      htmlFor={fieldId}
                      className="block font-mono text-[11px] text-zinc-400"
                    >
                      {field.label}
                    </label>
                    <div className="flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-950 px-2.5 py-1.5">
                      <input
                        id={`${fieldId}-picker`}
                        name={`${field.key}Picker`}
                        type="color"
                        aria-label={`${field.label} color picker`}
                        value={String(rawVal ?? "#F59E0B")}
                        onChange={(e) =>
                          setPropsState((prev) => ({
                            ...prev,
                            [field.key]: e.target.value
                          }))
                        }
                        className="h-6 w-8 cursor-pointer rounded border-0 bg-transparent p-0"
                      />
                      <input
                        id={fieldId}
                        name={field.key}
                        type="text"
                        value={String(rawVal ?? "#F59E0B")}
                        onChange={(e) =>
                          setPropsState((prev) => ({
                            ...prev,
                            [field.key]: e.target.value
                          }))
                        }
                        className="w-full bg-transparent font-mono text-xs text-zinc-200 outline-none"
                      />
                    </div>
                  </div>
                );
              }

              if (field.type === "textarea") {
                return (
                  <label key={field.key} htmlFor={fieldId} className="block space-y-1.5">
                    <span className="font-mono text-[11px] text-zinc-400">
                      {field.label}
                    </span>
                    <textarea
                      id={fieldId}
                      name={field.key}
                      rows={2}
                      value={String(rawVal ?? "")}
                      onChange={(e) =>
                        setPropsState((prev) => ({
                          ...prev,
                          [field.key]: e.target.value
                        }))
                      }
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-white outline-none focus:border-amber-500/70"
                    />
                  </label>
                );
              }

              if (field.type === "number") {
                return (
                  <label key={field.key} htmlFor={fieldId} className="block space-y-1.5">
                    <span className="font-mono text-[11px] text-zinc-400">
                      {field.label}
                    </span>
                    <input
                      id={fieldId}
                      name={field.key}
                      type="number"
                      min={field.min}
                      max={field.max}
                      step={field.step ?? 1}
                      value={Number(rawVal ?? 0)}
                      onChange={(e) =>
                        setPropsState((prev) => ({
                          ...prev,
                          [field.key]: Number(e.target.value)
                        }))
                      }
                      className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 font-mono text-xs text-white outline-none focus:border-amber-500/70"
                    />
                  </label>
                );
              }

              return (
                <label key={field.key} htmlFor={fieldId} className="block space-y-1.5">
                  <span className="font-mono text-[11px] text-zinc-400">
                    {field.label}
                  </span>
                  <input
                    id={fieldId}
                    name={field.key}
                    type="text"
                    value={String(rawVal ?? "")}
                    onChange={(e) =>
                      setPropsState((prev) => ({
                        ...prev,
                        [field.key]: e.target.value
                      }))
                    }
                    className="w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-white outline-none focus:border-amber-500/70"
                  />
                </label>
              );
            })}
          </div>
        </aside>
      </div>

      {/* Bottom Code / Usage / CLI / Prompt / Render Tabs */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-zinc-800 bg-[#111114]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 px-4 py-3">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "usage", label: "Usage Example", icon: Braces },
                { id: "cli", label: "Install CLI", icon: Terminal },
                { id: "code", label: "Source Code", icon: Code2 },
                { id: "prompt", label: "Agent Prompt", icon: Wand2 },
                { id: "render", label: "Render MP4", icon: Film }
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    if (tab.id === "code" && !sourceCode && tpl.tier === "free") {
                      void fetchSource("");
                    }
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    activeTab === tab.id
                      ? "bg-zinc-100 text-zinc-950"
                      : "text-zinc-400 hover:bg-zinc-800 hover:text-zinc-100"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {activeTab === "usage" && <CopyButton text={usageCode} />}
          {activeTab === "cli" && <CopyButton text={cliCmd} />}
          {activeTab === "prompt" && <CopyButton text={promptText} />}
          {activeTab === "render" && <CopyButton text={renderCmd} />}
          {activeTab === "code" && sourceCode && <CopyButton text={sourceCode} />}
        </div>

        <div className="bg-[#09090B] p-5">
          {activeTab === "usage" && (
            <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-zinc-200">
              <code>{usageCode}</code>
            </pre>
          )}

          {activeTab === "cli" && (
            <pre className="overflow-x-auto font-mono text-xs text-emerald-300">
              <code>{cliCmd}</code>
            </pre>
          )}

          {activeTab === "prompt" && (
            <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-zinc-200">
              <code>{promptText}</code>
            </pre>
          )}

          {activeTab === "render" && (
            <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-amber-200">
              <code>{renderCmd}</code>
            </pre>
          )}

          {activeTab === "code" && (
            <>
              {sourceCode ? (
                <pre className="max-h-[480px] overflow-auto font-mono text-[11px] leading-relaxed text-zinc-200">
                  <code>{sourceCode}</code>
                </pre>
              ) : tpl.tier === "pro" ? (
                <div className="flex flex-col items-center gap-4 rounded-xl border border-amber-500/30 bg-amber-500/[0.04] px-6 py-10 text-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-500/40 bg-amber-500/15 text-amber-300">
                    <KeyRound className="h-5 w-5" />
                  </div>
                  <div className="max-w-md space-y-1">
                    <h3 className="font-display text-lg font-semibold text-white">
                      Pro template source is token-gated
                    </h3>
                    <p className="text-xs text-zinc-400">
                      Previewing is always free. Paste your license key below (in
                      local dev mode try{" "}
                      <code className="whitespace-nowrap font-mono text-amber-300">
                        ff_test_pro_solo_123
                      </code>
                      ) to unlock source via{" "}
                      <code className="whitespace-nowrap font-mono text-zinc-300">
                        /r/{tpl.slug}.json
                      </code>
                      .
                    </p>
                  </div>

                  <div className="flex w-full max-w-md gap-2">
                    <input
                      id="studio-license-key"
                      name="licenseKey"
                      aria-label="Pro license key"
                      type="text"
                      value={licenseKey}
                      onChange={(e) => setLicenseKey(e.target.value)}
                      placeholder="ff_test_pro_solo_123"
                      className="flex-1 rounded-lg border border-zinc-700 bg-zinc-950 px-3 py-2 font-mono text-xs text-white outline-none focus:border-amber-500"
                    />
                    <button
                      type="button"
                      onClick={() => void fetchSource()}
                      disabled={loadingCode}
                      className="rounded-lg bg-amber-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-amber-400 disabled:opacity-60"
                    >
                      {loadingCode ? "Checking..." : "Unlock"}
                    </button>
                  </div>

                  {codeError && (
                    <p className="text-xs text-rose-300">{codeError}</p>
                  )}
                </div>
              ) : (
                <div className="font-mono text-xs text-zinc-400">
                  {loadingCode
                    ? "Loading source from /r..."
                    : (codeError ?? "Click Unlock to load source.")}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
