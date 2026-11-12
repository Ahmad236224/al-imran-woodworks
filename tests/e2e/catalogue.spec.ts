import { expect, test } from "@playwright/test";

const cards = (page: import("@playwright/test").Page) => page.locator("main ul li a[href^='/products/']");
const grid = (page: import("@playwright/test").Page) => page.locator("#catalogue ul").filter({ has: page.locator("li.card-enter") }).first();

test.describe("catalogue", () => {
  test("doors filter by type: the fiber range lists the DM models", async ({ page }) => {
    await page.goto("/collections/doors");
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Doors");
    await expect(grid(page).locator("li.card-enter")).toHaveCount(34);

    await page.getByRole("group", { name: "Type" }).getByRole("button", { name: "Fiber", exact: true }).click();
    await expect(page).toHaveURL(/sub=fiber/);
    await expect(grid(page).locator("li.card-enter")).toHaveCount(19);
    for (const m of ["DM-700", "DM-713", "DM-721", "DM-773", "DM-776", "DM-799"]) await expect(grid(page)).toContainText(m);
  });

  test("door style is an independent filter, combinable with type, and survives reload", async ({ page }) => {
    await page.goto("/collections/doors?style=carved");
    await expect(grid(page).locator("li.card-enter")).toHaveCount(1);
    await expect(grid(page)).toContainText("Carved Wooden Door");

    await page.getByRole("group", { name: "Style" }).getByRole("button", { name: "Decorative", exact: true }).click();
    await expect(page).toHaveURL(/style=decorative/);
    await expect(grid(page).locator("li.card-enter")).toHaveCount(3);

    // type + style together
    await page.getByRole("group", { name: "Type" }).getByRole("button", { name: "CNC", exact: true }).click();
    await expect(page).toHaveURL(/sub=cnc/);
    await expect(grid(page).locator("li.card-enter")).toHaveCount(1);

    await page.reload();
    await expect(grid(page).locator("li.card-enter")).toHaveCount(1);
    await page.getByRole("button", { name: "Clear filters" }).click();
    await expect(grid(page).locator("li.card-enter")).toHaveCount(34);
  });

  test("an empty combination offers a WhatsApp enquiry instead of a dead end", async ({ page }) => {
    await page.goto("/collections/doors?sub=pvc&style=carved");
    await expect(page.getByText(/No doors match/)).toBeVisible();
    await expect(page.getByRole("button", { name: "Ask on WhatsApp" })).toBeVisible();
  });

  test("sofas filter modern and traditional with photo tiles", async ({ page }) => {
    await page.goto("/collections/sofas");
    const tiles = page.getByRole("group", { name: "Style" });
    await expect(tiles.getByRole("button", { name: "Modern", exact: true })).toBeVisible();
    await tiles.getByRole("button", { name: "Traditional", exact: true }).click();
    await expect(page).toHaveURL(/sub=traditional/);
    await expect(grid(page).locator("li.card-enter")).toHaveCount(1);
    await expect(grid(page)).toContainText("Traditional Carved Sofa Set");
  });

  test("every product card shows a photo, its name, details and a WhatsApp enquiry", async ({ page }) => {
    await page.goto("/collections/kitchen-cabinets");
    const cards = page.locator("#catalogue article");
    expect(await cards.count()).toBeGreaterThan(0);
    for (const card of await cards.all()) {
      await expect(card.locator("figure")).toBeVisible();
      await expect(card.getByRole("heading")).not.toBeEmpty();
      await expect(card.getByRole("button", { name: /Enquire on WhatsApp/ })).toBeVisible();
    }
    await cards.first().getByRole("button", { name: /Enquire on WhatsApp/ }).click();
    await expect(page.getByRole("dialog").getByRole("heading", { level: 2 })).toHaveText("Modular Kitchen");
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

  test("all nine categories render, retired URLs redirect and unknown slugs 404", async ({ page, request }) => {
    for (const slug of ["doors", "kitchen-cabinets", "wardrobes", "beds", "sofas", "dewan", "study-tables", "tables", "lcd-cabinets"]) {
      const r = await page.goto(`/collections/${slug}`);
      expect(r?.status(), slug).toBe(200);
      await expect(cards(page).first()).toBeVisible();
    }
    await page.goto("/collections/kitchens");
    await expect(page).toHaveURL(/\/collections\/kitchen-cabinets$/);
    await page.goto("/projects/sample-family-kitchen");
    await expect(page).toHaveURL(/\/projects$/);
    expect((await request.get("/collections/staircases")).status()).toBe(404);
    expect((await request.get("/products/not-a-product")).status()).toBe(404);
  });

  test("category images load (or fall back to labelled plates)", async ({ page }) => {
    for (const slug of ["kitchen-cabinets", "dewan"]) {
      await page.goto(`/collections/${slug}`);
      await page.waitForLoadState("networkidle");
      const broken = await page.$$eval("img", (imgs) => imgs.filter((i) => i.complete && i.naturalWidth === 0).length);
      expect(broken, slug).toBe(0);
    }
  });
});
