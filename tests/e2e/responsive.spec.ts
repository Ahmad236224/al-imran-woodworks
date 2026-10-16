import { expect, test } from "@playwright/test";

const WIDTHS = [320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920];
const ROUTES = [
  "/",
  "/collections",
  "/collections/doors",
  "/products/fiber-door-dm-721",
  "/products/double-entrance-door",
  "/collections/sofas",
  "/collections/dewan",
  "/bespoke",
  "/about",
  "/materials",
  "/journal",
  "/journal/choosing-an-entrance-door",
  "/contact",
  "/projects",
];
const SHOTS = process.env.REVIEW_SHOTS === "1";

for (const width of WIDTHS) {
  test(`no horizontal overflow, clipped headings or tiny targets at ${width}px`, async ({ page }) => {
    test.setTimeout(300_000);
    await page.setViewportSize({ width, height: width < 768 ? 844 : 900 });
    for (const route of ROUTES) {
      await page.goto(route);
      const report = await page.evaluate(() => {
        const vw = document.documentElement.clientWidth;
        const overflow = document.documentElement.scrollWidth - vw;
        const clipped = Array.from(document.querySelectorAll("h1, h2"))
          .filter((h) => !h.closest("[aria-hidden=true], .rail"))
          .filter((h) => {
            const r = h.getBoundingClientRect();
            return r.width > 0 && (r.right > vw + 1 || h.scrollWidth > h.clientWidth + 2);
          })
          .map((h) => h.textContent?.slice(0, 40));
        const smallTargets = Array.from(document.querySelectorAll("main button, main .btn, header button"))
          .filter((b) => {
            const r = b.getBoundingClientRect();
            return r.width > 0 && r.height > 0 && (r.height < 24 || r.width < 24);
          })
          .map((b) => b.textContent?.slice(0, 30));
        return { overflow, clipped, smallTargets };
      });
      expect(report.overflow, `${route} @${width}`).toBeLessThanOrEqual(0);
      expect(report.clipped, `${route} @${width}`).toEqual([]);
      expect(report.smallTargets, `${route} @${width}`).toEqual([]);
      if (SHOTS) await page.screenshot({ path: `tests/e2e/__screenshots__/review/${width}${route.replace(/\//g, "_") || "_home"}.png`, fullPage: true });
    }
  });
}
