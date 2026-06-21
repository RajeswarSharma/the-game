import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    exclude: ["**/node_modules/**", "**/.git/**", "**/e2e/**", "apps/web/e2e/**"],
    watch: false,
    passWithNoTests: true
  }
});
