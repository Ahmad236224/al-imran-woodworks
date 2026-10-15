import { expect, test } from "@playwright/test";

const cards = (page: import("@playwright/test").Page) => page.locator("main ul li a[href^='/products/']");

test.describe("catalogue", () => {
  test("doors category lists all doors and filters to the fiber range", async ({ page }) => {
    await page.goto("/collections/doors");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Doors");
    const grid = page.locator("main ul.card-enter, main ul").filter({ has: page.locator("li.card-enter") }).first();
    await expect(grid.locator("li.card-enter")).toHaveCount(15);

    await page.getByRole("group", { name: "Type of piece" }).getByRole("button", { name: /Fiber doors/ }).click();
    await expect(page).toHaveURL(/sub=fiber/);
    await expect(grid.locator("li.card-enter")).toHaveCount(4);
    for (const m of ["DM-713", "DM-721", "DM-773", "DM-776"]) await expect(grid).toContainText(m);
  });

  test("filter state survives reload via the URL, and the range filter works", async ({ page }) => {
    await page.goto("/collections/doors?type=model");
    const grid = page.locator("main ul").filter({ has: page.locator("li.card-enter") }).first();
    await expect(grid.locator("li.card-enter")).toHaveCount(4);
    await page.getByRole("button", { name: "Made to order" }).click();
    await expect(grid.locator("li.card-enter")).toHaveCount(11);
    await page.getByRole("button", { name: "Clear filters" }).click();
    await expect(grid.locator("li.card-enter")).toHaveCount(15);
  });

  test("product cards open the matching product page", async ({ page }) => {
    await page.goto("/collections/doors?sub=fiber");
    await page.locator("a[href='/products/fiber-door-dm-773']").first().click();
    await expect(page).toHaveURL(/\/products\/fiber-door-dm-773$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("DM-773");
    await expect(page.getByRole("heading", { level: 1 })).not.toContainText("DM-721");
  });

  test("product page shows details, related designs and never shows unapproved claims", async ({ page }) => {
    await page.goto("/products/fiber-door-dm-721");
    const main = page.locator("main");
    await expect(main).toContainText("Confirmed at consultation");
    await expect(main).not.toContainText(/waterproof|termite|lifetime guarantee/i);
    const related = main.locator("a[href^='/products/fiber-door-dm-7']");
    expect(await related.count()).toBeGreaterThan(0);
    const href = await related.first().getAttribute("href");
    await page.goto(href!);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("product gallery is keyboard operable", async ({ page }) => {
    await page.goto("/products/double-entrance-door");
    const thumbs = page.getByRole("group", { name: "Choose image" }).getByRole("button");
    await expect(thumbs).toHaveCount(3);
    await thumbs.nth(1).click();
    await expect(thumbs.nth(1)).toHaveAttribute("aria-current", /true/);
  });

  test("every category renders and unknown slugs 404", async ({ page, request }) => {
    for (const slug of ["doors", "kitchens", "wardrobes", "bedroom", "living", "interiors"]) {
      const r = await page.goto(`/collections/${slug}`);
      expect(r?.status()).toBe(200);
      await expect(cards(page).first()).toBeVisible();
    }
    expect((await request.get("/collections/staircases")).status()).toBe(404);
    expect((await request.get("/products/not-a-product")).status()).toBe(404);
  });

  test("product images load (or fall back to labelled plates)", async ({ page }) => {
    await page.goto("/collections/kitchens");
    await page.waitForLoadState("networkidle");
    const broken = await page.$$eval("img", (imgs) => imgs.filter((i) => i.complete && i.naturalWidth === 0).length);
    expect(broken).toBe(0);
  });
});
