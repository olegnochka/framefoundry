#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import {
  generateRenderCommandTool,
  getTemplateSchemaTool,
  installTemplateTool,
  listTemplatesTool
} from "./tools.js";

const server = new McpServer({
  name: "framefoundry-mcp",
  version: "0.1.0"
});

server.tool(
  "list_templates",
  "List and filter Frame Foundry Remotion video templates and interactive web embeds.",
  {
    format: z.enum(["remotion", "embed"]).optional(),
    tier: z.enum(["free", "pro"]).optional(),
    query: z.string().optional()
  },
  async (args) => ({
    content: [{ type: "text", text: JSON.stringify(listTemplatesTool(args), null, 2) }]
  })
);

server.tool(
  "get_template_schema",
  "Return editable props, defaults, examples, dimensions, and install command for a Frame Foundry template slug.",
  {
    slug: z.string().min(1)
  },
  async (args) => ({
    content: [{ type: "text", text: JSON.stringify(getTemplateSchemaTool(args), null, 2) }]
  })
);

server.tool(
  "install_template",
  "Fetch a Frame Foundry template from the shadcn CLI 3.0 registry (requires FRAMEFOUNDRY_LICENSE_KEY for Pro templates).",
  {
    slug: z.string().min(1)
  },
  async (args) => ({
    content: [
      {
        type: "text",
        text: JSON.stringify(
          await installTemplateTool({
            slug: args.slug
          }),
          null,
          2
        )
      }
    ]
  })
);

server.tool(
  "generate_render_command",
  "Validate template props and emit a ready-to-run Remotion MP4 render command for 16:9, 1:1, or 9:16.",
  {
    slug: z.string().min(1),
    aspectRatio: z.enum(["16:9", "1:1", "9:16"]).optional(),
    outputPath: z.string().optional(),
    props: z.record(z.unknown()).optional()
  },
  async (args) => ({
    content: [
      {
        type: "text",
        text: JSON.stringify(generateRenderCommandTool(args), null, 2)
      }
    ]
  })
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error("Failed to start Frame Foundry MCP server:", err);
  process.exit(1);
});
