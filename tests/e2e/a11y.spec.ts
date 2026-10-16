import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const ROUTES = [
  "/",
  "/collections",
  "/collections/doors",
  "/products/fiber-door-dm-721",
  "/collections/sofas",
  "/credits",
  "/projects",
  "/bespoke",
  "/about",
  "/materials",
  "/journal",
  "/journal/measuring-a-door-opening",
  "/contact",
];

for (const route of ROUTES) {
  test(`no serious accessibility violations: ${route}`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(route);
    await page.waitForLoadState("networkidle");
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).exclude("nextjs-portal").analyze();
    const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(serious.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target.join(" ")).join(" | ")}`)).toEqual([]);
  });
}

test("enquiry dialog is keyboard accessible and labelled", async ({ page }) => {
  await page.goto("/products/fiber-door-dm-713");
  await page.locator("[data-enquiry='product']").first().focus();
  await page.keyboard.press("Enter");
  const dialog = page.getByRole("dialog", { name: "Fiber Door DM-713" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Tab");
  expect(await page.evaluate(() => !!document.activeElement?.closest("dialog"))).toBe(true);
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});
