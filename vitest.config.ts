import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    environment: "node",
    include: [
      "packages/**/tests/**/*.test.ts",
      "apps/web/tests/**/*.test.ts"
    ],
    globals: true
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "apps/web/src"),
      "@reelkit/templates/registry": path.resolve(
        __dirname,
        "packages/templates/src/generated/registry-data.ts"
      ),
      "@reelkit/templates": path.resolve(
        __dirname,
        "packages/templates/src/index.ts"
      )
    }
  }
});
