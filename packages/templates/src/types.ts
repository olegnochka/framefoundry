import type { ComponentType } from "react";
import type { z } from "zod";

export type AspectRatioPreset = "16:9" | "1:1" | "9:16";

export const ASPECT_DIMENSIONS: Record<
  AspectRatioPreset,
  { width: number; height: number; label: string; usage: string }
> = {
  "16:9": {
    width: 1920,
    height: 1080,
    label: "16:9",
    usage: "YouTube, landing page & Product Hunt"
  },
  "1:1": {
    width: 1080,
    height: 1080,
    label: "1:1",
    usage: "X / Twitter & LinkedIn feed"
  },
  "9:16": {
    width: 1080,
    height: 1920,
    label: "9:16",
    usage: "Reels, Shorts & TikTok"
  }
};

export type TemplateTier = "free" | "pro";
export type TemplateFormat = "remotion" | "embed";

export type PropFieldType = "text" | "color" | "textarea" | "number" | "select";

export interface PropFieldDef {
  key: string;
  label: string;
  type: PropFieldType;
  options?: { label: string; value: string }[];
  min?: number;
  max?: number;
  step?: number;
  placeholder?: string;
}

export interface BrandInputProps {
  productName: string;
  tagline: string;
  accentColor: string;
}

export type TemplateExampleIndustry =
  | "AI & DevTools"
  | "SaaS & Launch"
  | "Fintech & Data"
  | "Mobile & Social";

export interface TemplateExample<
  TProps extends Record<string, unknown> = Record<string, unknown>
> {
  id: string;
  label: string;
  industry: TemplateExampleIndustry;
  description: string;
  aspectRatio: AspectRatioPreset;
  props: TProps;
}

export interface TemplateDefinition<TProps extends Record<string, unknown> = Record<string, unknown>> {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  tier: TemplateTier;
  format: TemplateFormat;
  category: string;
  tags: string[];
  fps: number;
  durationInFrames: number;
  defaultAspectRatio: AspectRatioPreset;
  dependencies: string[];
  sourceFile: string;
  registryTargetPath: string;
  propsSchema: z.ZodType<TProps>;
  defaultProps: TProps;
  editableFields: PropFieldDef[];
  examples: TemplateExample<TProps>[];
  component: ComponentType<TProps>;
  agentPrompt: (brand?: Partial<BrandInputProps>) => string;
  usageSnippet: (
    props: Record<string, unknown>,
    aspectRatio?: AspectRatioPreset
  ) => string;
}

export interface ShadcnRegistryFile {
  path: string;
  type: "registry:component";
  content: string;
}

export interface ShadcnRegistryItem {
  $schema: "https://ui.shadcn.com/schema/registry-item.json";
  name: string;
  type: "registry:component";
  title: string;
  description: string;
  dependencies: string[];
  files: ShadcnRegistryFile[];
  meta: {
    tier: TemplateTier;
    format: TemplateFormat;
    category: string;
    tags: string[];
    fps: number;
    durationInFrames: number;
    defaultAspectRatio: AspectRatioPreset;
    defaultProps: Record<string, unknown>;
    editableFields: PropFieldDef[];
    examples: TemplateExample<Record<string, unknown>>[];
    installCommand: string;
  };
}

export interface RegistryCatalogEntry {
  name: string;
  title: string;
  tagline: string;
  description: string;
  tier: TemplateTier;
  format: TemplateFormat;
  category: string;
  tags: string[];
  fps: number;
  durationInFrames: number;
  defaultAspectRatio: AspectRatioPreset;
  dependencies: string[];
  registryUrl: string;
  installCommand: string;
  editableFields: PropFieldDef[];
  examples: TemplateExample<Record<string, unknown>>[];
  defaultProps: Record<string, unknown>;
}

export interface RegistryCatalogIndex {
  name: string;
  namespace: string;
  homepage: string;
  version: string;
  total: number;
  freeCount: number;
  proCount: number;
  items: RegistryCatalogEntry[];
}
