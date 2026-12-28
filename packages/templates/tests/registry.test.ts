import { describe, expect, it } from "vitest";
import { TEMPLATES } from "@reelkit/templates";
import { REGISTRY_INDEX, REGISTRY_ITEMS_BY_SLUG } from "@reelkit/templates/registry";

describe("@reelkit/templates registry", () => {
  it("contains exactly 12 templates (8 free MIT, 4 pro)", () => {
    expect(TEMPLATES.length).toBe(12);
    expect(REGISTRY_INDEX.total).toBe(12);
    expect(REGISTRY_INDEX.freeCount).toBe(8);
    expect(REGISTRY_INDEX.proCount).toBe(4);
    expect(REGISTRY_INDEX.name).toBe("Frame Foundry");
    expect(REGISTRY_INDEX.namespace).toBe("@framefoundry");
    expect(REGISTRY_INDEX.homepage).toBe("https://framefoundrypc.com");
    expect(REGISTRY_INDEX.items.length).toBe(12);
  });

  it("never leaks source code in the public catalog index", () => {
    const serialized = JSON.stringify(REGISTRY_INDEX);
    expect(serialized).not.toContain("useCurrentFrame(");
    expect(serialized).not.toContain("<AnimatePresence");
    expect(serialized).not.toContain('"files"');
    for (const entry of REGISTRY_INDEX.items) {
      expect("files" in entry).toBe(false);
    }
  });

  it("compiles valid shadcn CLI 3.0 registry-item JSON for every template", () => {
    for (const tpl of TEMPLATES) {
      const item = REGISTRY_ITEMS_BY_SLUG[tpl.slug];
      expect(item, `Missing compiled item for ${tpl.slug}`).toBeDefined();
      expect(item.$schema).toBe("https://ui.shadcn.com/schema/registry-item.json");
      expect(item.name).toBe(tpl.slug);
      expect(item.type).toBe("registry:component");
      expect(item.dependencies.length).toBeGreaterThan(0);
      expect(item.files.length).toBe(1);
      expect(item.files[0].path).toContain(`components/framefoundry/${tpl.slug}.tsx`);
      expect(item.files[0].content.trim().length).toBeGreaterThan(100);
      expect(item.meta.tier).toBe(tpl.tier);
      expect(item.meta.format).toBe(tpl.format);
    }
  });

  it("validates every template defaultProps against its Zod schema", () => {
    for (const tpl of TEMPLATES) {
      expect(() => tpl.propsSchema.parse(tpl.defaultProps)).not.toThrow();
    }
  });

  it("includes at least 3 unique, schema-valid examples for every template (36+ total)", () => {
    let totalExamples = 0;
    for (const tpl of TEMPLATES) {
      expect(tpl.examples.length).toBeGreaterThanOrEqual(3);
      const ids = new Set<string>();
      for (const ex of tpl.examples) {
        expect(ids.has(ex.id)).toBe(false);
        ids.add(ex.id);
        expect(() => tpl.propsSchema.parse(ex.props)).not.toThrow();
        totalExamples += 1;
      }
      const registryItem = REGISTRY_ITEMS_BY_SLUG[tpl.slug];
      expect(registryItem.meta.examples.length).toBe(tpl.examples.length);
      const snippet = tpl.usageSnippet(tpl.examples[0].props, tpl.examples[0].aspectRatio);
      expect(snippet.length).toBeGreaterThan(40);
    }
    expect(totalExamples).toBeGreaterThanOrEqual(36);
  });
});
