import { expect, test } from "@playwright/test";

const ROUTES = ["/", "/collections", "/collections/doors", "/about", "/contact"];

test("reduced motion: all content is visible without scrolling", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const r of ROUTES) {
    await page.goto(r);
    const hidden = await page.$$eval("[data-reveal]", (els) => els.filter((e) => Number(getComputedStyle(e).opacity) < 0.99).length);
    expect(hidden, r).toBe(0);
    expect(await page.evaluate(() => document.documentElement.classList.contains("motion"))).toBe(false);
  }
});

test("full motion: nothing is left permanently hidden after scrolling, and no runtime errors", async ({ page }) => {
  test.setTimeout(180_000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  for (const r of ROUTES) {
    await page.goto(r);
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 400) {
        window.scrollTo(0, y);
        await new Promise((res) => setTimeout(res, 60));
      }
    });
    await page.waitForTimeout(2000);
    const hidden = await page.$$eval("[data-reveal]", (els) =>
      els.filter((e) => Number(getComputedStyle(e).opacity) < 0.99).map((e) => e.outerHTML.slice(0, 80)),
    );
    expect(hidden, r).toEqual([]);
  }
  expect(errors).toEqual([]);
});

test("client-side navigation keeps the page working and resets scroll", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto("/");
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.locator("footer").getByRole("link", { name: "Bespoke", exact: true }).click();
  await expect(page).toHaveURL(/\/bespoke$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeLessThan(50);
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  expect(errors).toEqual([]);
});
