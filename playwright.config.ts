import { defineConfig, devices } from "@playwright/test";

/**
 * E2E suite. Two servers:
 *  - :3100 — no WhatsApp number configured (the real current state: "pending" handling)
 *  - :3200 — a reserved fictional test number (+1 555-555-0100) to verify the configured hand-off.
 * No test ever navigates to wa.me; links are inspected, never followed.
 * Servers are production builds: `next dev` compiles routes on first request, which under parallel load
 * outlasts navigation timeouts and makes click-through tests flaky. Set E2E_DEV=1 to test against `next dev`.
 */
const serve = (port: number) =>
  process.env.E2E_DEV ? `npx next dev -p ${port}` : `npx next build && npx next start -p ${port}`;
export default defineConfig({
  testDir: "tests/e2e",
  timeout: 90_000,
  expect: { timeout: 15_000 },
  fullyParallel: true,
  workers: 3,
  retries: 0,
  reporter: [["list"]],
  use: { baseURL: "http://localhost:3100", trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] }, testIgnore: /responsive|whatsapp-configured/ },
  ],
  webServer: [
    {
      command: serve(3100),
      url: "http://localhost:3100",
      reuseExistingServer: true,
      timeout: 600_000,
      env: { NEXT_PUBLIC_WHATSAPP_NUMBER: "", NEXT_DIST_DIR: ".next-prod" },
    },
    {
      command: serve(3200),
      url: "http://localhost:3200",
      reuseExistingServer: true,
      timeout: 600_000,
      env: { NEXT_PUBLIC_WHATSAPP_NUMBER: "+1 555 555 0100", NEXT_DIST_DIR: ".next-wa" },
    },
  ],
});
