import { describe, expect, it, vi } from "vitest";
import {
  generateRenderCommandTool,
  getTemplateSchemaTool,
  installTemplateTool,
  listTemplatesTool
} from "../src/tools";

describe("@reelkit/mcp tools", () => {
  it("lists and filters templates by tier, format, and keyword", () => {
    expect(listTemplatesTool().total).toBe(12);
    expect(listTemplatesTool({ tier: "free" }).total).toBe(8);
    expect(listTemplatesTool({ tier: "pro" }).total).toBe(4);
    expect(listTemplatesTool({ format: "embed" }).total).toBe(3);
    expect(listTemplatesTool({ query: "terminal" }).templates[0].slug).toBe(
      "terminal-cli-demo"
    );
  });

  it("returns schema details for valid slugs and error for unknown slugs", () => {
    const ok = getTemplateSchemaTool({ slug: "hero-launch-reveal" });
    expect(ok.ok).toBe(true);
    if (ok.ok) {
      expect(ok.defaultAspectRatio).toBe("16:9");
      expect(ok.editableFields.length).toBeGreaterThan(0);
      expect(ok.examples.length).toBe(3);
    }

    const missing = getTemplateSchemaTool({ slug: "does-not-exist" });
    expect(missing.ok).toBe(false);
  });

  it("installs free templates without auth and blocks pro templates without valid key", async () => {
    const freeFetch = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          dependencies: ["remotion", "zod"],
          files: [{ path: "components/framefoundry/hero-launch-reveal.tsx", content: "// free tsx" }]
        }),
        { status: 200 }
      )
    );
    const freeRes = await installTemplateTool({
      slug: "hero-launch-reveal",
      fetchImpl: freeFetch as unknown as typeof fetch
    });
    expect(freeRes.ok).toBe(true);

    const proBlockedFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({ error: "License required", upgradeUrl: "http://localhost:3000/#pricing" }), {
        status: 401
      })
    );
    const proBlocked = await installTemplateTool({
      slug: "saas-full-launch-trailer",
      fetchImpl: proBlockedFetch as unknown as typeof fetch
    });
    expect(proBlocked.ok).toBe(false);
    if (!proBlocked.ok) {
      expect(proBlocked.status).toBe(401);
    }

    const proOkFetch = vi.fn().mockResolvedValue(
      new Response(
        JSON.stringify({
          dependencies: ["remotion", "zod"],
          files: [{ path: "components/framefoundry/saas-full-launch-trailer.tsx", content: "// pro tsx" }]
        }),
        { status: 200 }
      )
    );
    const proOk = await installTemplateTool({
      slug: "saas-full-launch-trailer",
      licenseKey: "ff_test_pro_solo_123",
      registryUrl: "https://framefoundrypc.com",
      fetchImpl: proOkFetch as unknown as typeof fetch
    });
    expect(proOk.ok).toBe(true);
    expect(proOkFetch).toHaveBeenCalledWith(
      "https://framefoundrypc.com/r/saas-full-launch-trailer.json",
      expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: "Bearer ff_test_pro_solo_123"
        })
      })
    );
  });

  it("generates validated Remotion render commands and rejects invalid hex colors", () => {
    const ok = generateRenderCommandTool({
      slug: "hero-launch-reveal",
      aspectRatio: "9:16",
      props: { productName: "Nova", accentColor: "#10B981" }
    });
    expect(ok.ok).toBe(true);
    if (ok.ok && ok.format === "remotion") {
      expect(ok.width).toBe(1080);
      expect(ok.height).toBe(1920);
      expect(ok.command).toContain("--width=1080 --height=1920");
    }

    const bad = generateRenderCommandTool({
      slug: "hero-launch-reveal",
      props: { accentColor: "not-a-hex" }
    });
    expect(bad.ok).toBe(false);
  });
});
