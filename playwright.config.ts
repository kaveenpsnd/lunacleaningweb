import { defineConfig, devices } from "@playwright/test";

const PORT = 3000;

// E2E tests run against the static export in ./out (run `npm run build` first),
// which is exactly what gets deployed to Cloudflare Pages.
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI ? [["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: "on-first-retry",
    // Most tests check content and behaviour, so they run without animation, as visitors who
    // prefer reduced motion see the site. tests/e2e/motion.spec.ts turns motion back on.
    contextOptions: { reducedMotion: "reduce" },
  },
  projects: [
    { name: "desktop-chrome", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile-chrome", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `npx serve out -l ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
  },
});
