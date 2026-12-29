import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export type AspectRatioPreset = "16:9" | "1:1" | "9:16";
export type TemplateFormat = "remotion" | "embed";
export type TemplateTier = "free" | "pro";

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

interface EditableField {
  key: string;
  label: string;
  type: "text" | "color" | "textarea" | "number" | "select";
  min?: number;
  max?: number;
  step?: number;
}

interface TemplateExampleEntry {
  id: string;
  label: string;
  industry: string;
  description: string;
  aspectRatio: AspectRatioPreset;
  props: Record<string, unknown>;
}

interface CatalogEntry {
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
  editableFields: EditableField[];
  examples: TemplateExampleEntry[];
  defaultProps: Record<string, unknown>;
}

interface CatalogIndex {
  name: string;
  namespace: string;
  homepage: string;
  version: string;
  total: number;
  freeCount: number;
  proCount: number;
  items: CatalogEntry[];
}

interface RegistryItemJson {
  dependencies: string[];
  files: { path: string; type: string; content: string }[];
  meta: { tier: TemplateTier };
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getRegistryDistDir(): string {
  // Works from both src/ (Vitest) and dist/ (compiled Node binary)
  return path.resolve(__dirname, "..", "..", "templates", "dist", "registry");
}

function loadCatalogIndex(): CatalogIndex {
  const indexPath = path.join(getRegistryDistDir(), "index.json");
  if (!fs.existsSync(indexPath)) {
    throw new Error(
      `Compiled registry index not found at ${indexPath}. Run "npm run build:registry" first.`
    );
  }
  return JSON.parse(fs.readFileSync(indexPath, "utf8")) as CatalogIndex;
}

function findEntryBySlug(slug: string): CatalogEntry | undefined {
  return loadCatalogIndex().items.find((item) => item.name === slug);
}

function loadLocalFreeRegistryItem(slug: string): RegistryItemJson | null {
  const itemPath = path.join(getRegistryDistDir(), "items", `${slug}.json`);
  if (!fs.existsSync(itemPath)) return null;
  const parsed = JSON.parse(fs.readFileSync(itemPath, "utf8")) as RegistryItemJson;
  if (parsed.meta?.tier !== "free") return null;
  return parsed;
}

export interface ListTemplatesInput {
  format?: TemplateFormat;
  tier?: TemplateTier;
  query?: string;
}

export function listTemplatesTool(input: ListTemplatesInput = {}) {
  const q = input.query?.trim().toLowerCase();
  const catalog = loadCatalogIndex();

  const matches = catalog.items
    .filter((t) => {
      if (input.format && t.format !== input.format) return false;
      if (input.tier && t.tier !== input.tier) return false;
      if (q) {
        const haystack = [
          t.name,
          t.title,
          t.tagline,
          t.description,
          t.category,
          ...t.tags
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    })
    .map((t) => ({
      slug: t.name,
      title: t.title,
      tagline: t.tagline,
      tier: t.tier,
      format: t.format,
      category: t.category,
      fps: t.fps,
      durationInFrames: t.durationInFrames,
      installCommand: t.installCommand
    }));

  return {
    total: matches.length,
    templates: matches
  };
}

export function getTemplateSchemaTool(input: { slug: string }) {
  const tpl = findEntryBySlug(input.slug);
  if (!tpl) {
    return {
      ok: false as const,
      error: `Template "${input.slug}" not found.`
    };
  }

  return {
    ok: true as const,
    slug: tpl.name,
    title: tpl.title,
    tier: tpl.tier,
    format: tpl.format,
    fps: tpl.fps,
    durationInFrames: tpl.durationInFrames,
    defaultAspectRatio: tpl.defaultAspectRatio,
    supportedAspectRatios: ASPECT_DIMENSIONS,
    dependencies: tpl.dependencies,
    editableFields: tpl.editableFields,
    examples: tpl.examples,
    defaultProps: tpl.defaultProps,
    installCommand: tpl.installCommand
  };
}

export interface InstallTemplateOptions {
  slug: string;
  licenseKey?: string;
  registryUrl?: string;
  fetchImpl?: typeof fetch;
}

export async function installTemplateTool(options: InstallTemplateOptions) {
  const tpl = findEntryBySlug(options.slug);
  if (!tpl) {
    return {
      ok: false as const,
      status: 404,
      error: `Template "${options.slug}" not found.`
    };
  }

  const baseUrl = (
    options.registryUrl ??
    process.env.FRAMEFOUNDRY_REGISTRY_URL ??
    process.env.REELKIT_REGISTRY_URL ??
    "https://framefoundrypc.com"
  ).replace(/\/$/, "");
  const licenseKey =
    options.licenseKey ??
    process.env.FRAMEFOUNDRY_LICENSE_KEY ??
    process.env.REELKIT_LICENSE_KEY;
  const fetchFn = options.fetchImpl ?? fetch;

  const headers: Record<string, string> = {
    Accept: "application/json"
  };
  if (licenseKey) {
    headers.Authorization = `Bearer ${licenseKey}`;
  }

  try {
    const response = await fetchFn(`${baseUrl}/r/${tpl.name}.json`, {
      method: "GET",
      headers
    });

    if (response.status === 401) {
      const body = (await response.json().catch(() => ({}))) as {
        error?: string;
        upgradeUrl?: string;
      };
      return {
        ok: false as const,
        status: 401,
        error:
          body.error ??
          `Pro license key required to install "${tpl.name}". Set FRAMEFOUNDRY_LICENSE_KEY.`,
        upgradeUrl: body.upgradeUrl ?? `${baseUrl}/#pricing`
      };
    }

    if (response.ok) {
      const item = (await response.json()) as {
        files: { path: string; content: string }[];
        dependencies: string[];
      };
      return {
        ok: true as const,
        status: 200,
        slug: tpl.name,
        tier: tpl.tier,
        dependencies: item.dependencies,
        files: item.files,
        installCommand: tpl.installCommand
      };
    }
  } catch {
    // Offline fallback ONLY for Free MIT templates. Pro templates never bypass server check.
    if (tpl.tier === "free") {
      const localItem = loadLocalFreeRegistryItem(tpl.name);
      if (localItem) {
        return {
          ok: true as const,
          status: 200,
          offlineFallback: true,
          slug: tpl.name,
          tier: tpl.tier,
          dependencies: localItem.dependencies,
          files: localItem.files,
          installCommand: tpl.installCommand
        };
      }
    }
  }

  if (tpl.tier === "pro" && !licenseKey) {
    return {
      ok: false as const,
      status: 401,
      error: `Pro license key required to install "${tpl.name}". Set FRAMEFOUNDRY_LICENSE_KEY.`,
      upgradeUrl: `${baseUrl}/#pricing`
    };
  }

  return {
    ok: false as const,
    status: 503,
    error: `Unable to reach Frame Foundry registry at ${baseUrl}.`
  };
}

function validateProps(
  fields: EditableField[],
  props: Record<string, unknown>
): string[] {
  const issues: string[] = [];
  for (const field of fields) {
    const val = props[field.key];
    if (field.type === "color") {
      if (typeof val !== "string" || !/^#[0-9a-fA-F]{6}$/.test(val)) {
        issues.push(`${field.key}: Expected 6-digit hex color`);
      }
    } else if (field.type === "number") {
      if (typeof val !== "number" || !Number.isFinite(val)) {
        issues.push(`${field.key}: Expected finite number`);
      } else if (field.min !== undefined && val < field.min) {
        issues.push(`${field.key}: Must be >= ${field.min}`);
      } else if (field.max !== undefined && val > field.max) {
        issues.push(`${field.key}: Must be <= ${field.max}`);
      }
    } else if (field.type === "text" || field.type === "textarea") {
      if (typeof val !== "string") {
        issues.push(`${field.key}: Expected string`);
      }
    }
  }
  return issues;
}

export function generateRenderCommandTool(input: {
  slug: string;
  aspectRatio?: AspectRatioPreset;
  outputPath?: string;
  props?: Record<string, unknown>;
}) {
  const tpl = findEntryBySlug(input.slug);
  if (!tpl) {
    return {
      ok: false as const,
      error: `Template "${input.slug}" not found.`
    };
  }

  if (tpl.format === "embed") {
    return {
      ok: true as const,
      format: "embed" as const,
      note: `"${tpl.name}" is an interactive motion/react web embed, not a Remotion video. Install and render it directly in your React/Next.js page.`,
      installCommand: tpl.installCommand
    };
  }

  const mergedProps = { ...tpl.defaultProps, ...(input.props ?? {}) };
  const issues = validateProps(tpl.editableFields, mergedProps);
  if (issues.length > 0) {
    return {
      ok: false as const,
      error: "Invalid input props.",
      issues
    };
  }

  const ratio: AspectRatioPreset = input.aspectRatio ?? tpl.defaultAspectRatio;
  const dims = ASPECT_DIMENSIONS[ratio];
  const output = input.outputPath ?? `out/${tpl.name}.mp4`;
  const propsJson = JSON.stringify(mergedProps);
  const command = `npx remotion render src/index.ts ${tpl.name} ${output} --width=${dims.width} --height=${dims.height} --props='${propsJson}'`;

  return {
    ok: true as const,
    format: "remotion" as const,
    slug: tpl.name,
    aspectRatio: ratio,
    width: dims.width,
    height: dims.height,
    fps: tpl.fps,
    durationInFrames: tpl.durationInFrames,
    props: mergedProps,
    command
  };
}
