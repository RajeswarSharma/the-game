import { existsSync } from "node:fs";
import { resolve } from "node:path";

import { defineConfig, devices } from "@playwright/test";

const localBrowserLibraryPath = process.env.HOME
  ? resolve(process.env.HOME, ".cache/the-game/playwright-deps/root/usr/lib/x86_64-linux-gnu")
  : "";
const browserEnv =
  localBrowserLibraryPath && existsSync(localBrowserLibraryPath)
    ? {
        ...process.env,
        LD_LIBRARY_PATH: [localBrowserLibraryPath, process.env.LD_LIBRARY_PATH].filter(Boolean).join(":")
      }
    : process.env;

export default defineConfig({
  testDir: "apps/web/e2e",
  timeout: 30_000,
  expect: {
    timeout: 5_000
  },
  use: {
    baseURL: "http://127.0.0.1:5173",
    launchOptions: {
      env: browserEnv
    },
    trace: "on-first-retry"
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] }
    }
  ],
  webServer: {
    command: "npm run dev --workspace @the-game/web -- --host 127.0.0.1",
    url: "http://127.0.0.1:5173",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000
  }
});
