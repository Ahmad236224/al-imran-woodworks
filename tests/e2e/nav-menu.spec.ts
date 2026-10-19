import { expect, test, type Page } from "@playwright/test";

const PRODUCTS = [
  ["Wardrobes", "wardrobes"],
  ["Kitchen Cabinets", "kitchen-cabinets"],
  ["Beds", "beds"],
  ["Sofas", "sofas"],
  ["Dewan", "dewan"],
  ["Study Tables", "study-tables"],
  ["Tables", "tables"],
  ["Doors", "doors"],
  ["LCD Cabinets", "lcd-cabinets"],
] as const;

const DOOR_TYPES = [
  ["HDX", "hdx"],
  ["MDF", "mdf"],
  ["HDF", "hdf"],
  ["CNC", "cnc"],
  ["Solid", "solid"],
  ["Semi-Solid", "semi-solid"],
  ["Fiber", "fiber"],
] as const;

const panel = (page: Page) => page.locator("#products-menu");
const trigger = (page: Page) => page.locator("#products-trigger");
const productLink = (page: Page, label: string) => panel(page).getByRole("link", { name: label, exact: true });

async function openPanel(page: Page) {
  await trigger(page).click();
  await expect(trigger(page)).toHaveAttribute("aria-expanded", "true");
  await expect(panel(page)).toBeVisible();
}

test.describe("Products menu — desktop", () => {
  test.skip(({ isMobile }) => isMobile, "desktop menu");

  test("top-level order is Home | Products | About | Contact", async ({ page }) => {
    await page.goto("/about");
    const items = page.getByRole("navigation", { name: "Primary" }).locator(":scope > ul > li");
    await expect(items).toHaveText([/Home/, /Products/, /About/, /Contact/]);
  });

  test("opens on click only: hovering does nothing, click toggles, outside click closes", async ({ page }) => {
    await page.goto("/about");
    await trigger(page).hover();
    await page.waitForTimeout(400);
    await expect(trigger(page)).toHaveAttribute("aria-expanded", "false");
    await openPanel(page);
    await trigger(page).click();
    await expect(trigger(page)).toHaveAttribute("aria-expanded", "false");
    await openPanel(page);
    await page.mouse.click(700, 880);
    await expect(panel(page)).toBeHidden();
  });

  test("keyboard: Enter opens, Tab moves into the panel, Escape closes and restores focus", async ({ page }) => {
    await page.goto("/about");
    await trigger(page).focus();
    await page.keyboard.press("Enter");
    await expect(trigger(page)).toHaveAttribute("aria-expanded", "true");
    await page.keyboard.press("Tab");
    await expect(productLink(page, "Wardrobes")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(trigger(page)).toHaveAttribute("aria-expanded", "false");
    await expect(trigger(page)).toBeFocused();
  });

  test("every product category opens in one click and the panel closes", async ({ page }) => {
    await page.goto("/about");
    for (const [label, slug] of PRODUCTS) {
      await openPanel(page);
      await productLink(page, label).click();
      await expect(page).toHaveURL(new RegExp(`/collections/${slug}$`));
      await expect(page.getByRole("heading", { level: 1 })).toContainText(label, { ignoreCase: true });
      await expect(trigger(page)).toHaveAttribute("aria-expanded", "false");
    }
  });
});

test.describe("Mobile navigation", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile menu");

  test("all nine products are listed directly (no accordions) and navigate", async ({ page }) => {
    await page.goto("/");
    const toggle = page.locator("button[aria-controls='mobile-menu']");
    await toggle.click();
    const menu = page.locator("#mobile-menu");
    await expect(menu).toBeVisible();
    for (const label of ["Home", "Products", "About", "Contact"]) await expect(menu.getByRole("link", { name: label, exact: true })).toBeVisible();
    await expect(menu.locator("button[aria-expanded]")).toHaveCount(0);

    const list = menu.getByRole("list", { name: "Products" });
    for (const [label] of PRODUCTS) await expect(list.getByRole("link", { name: label, exact: true })).toBeAttached();

    await list.getByRole("link", { name: "Doors", exact: true }).click();
    await expect(page).toHaveURL(/\/collections\/doors$/);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(menu).toBeHidden();

    // Escape closes and returns focus to the toggle.
    await toggle.click();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(toggle).toBeFocused();
  });
});

for (const width of [320, 375, 390, 768, 1024, 1440]) {
  test(`navigation fits and every item is reachable at ${width}px`, async ({ page, isMobile }) => {
    test.skip(isMobile, "viewport sweep runs once, on the desktop project");
    await page.setViewportSize({ width, height: width < 768 ? 844 : 900 });
    await page.goto("/collections");
    const vw = width;

    if (width >= 1024) {
      await openPanel(page);
      for (const [label] of PRODUCTS) {
        const b = await productLink(page, label).boundingBox();
        expect(b, label).not.toBeNull();
        expect(b!.height, label).toBeGreaterThanOrEqual(44);
        expect(b!.x + b!.width, label).toBeLessThanOrEqual(vw);
      }
    } else {
      await page.locator("button[aria-controls='mobile-menu']").click();
      const menu = page.locator("#mobile-menu");
      await expect(menu).toBeVisible();
      await expect(menu).toHaveCSS("opacity", "1");
      const links = menu.locator("a[href^='/collections']");
      expect(await links.count()).toBe(PRODUCTS.length + 1);
      for (let i = 0; i < (await links.count()); i++) {
        const l = links.nth(i);
        await l.scrollIntoViewIfNeeded();
        const b = await l.boundingBox();
        expect(b!.height).toBeGreaterThanOrEqual(44);
        expect(b!.x + b!.width).toBeLessThanOrEqual(vw + 1);
      }
      expect(await menu.evaluate((m) => m.scrollWidth - m.clientWidth)).toBeLessThanOrEqual(0);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  });
}

test("every door type filter is one tap on the doors page", async ({ page, isMobile }) => {
  test.skip(isMobile, "once");
  await page.goto("/collections/doors");
  const types = page.getByRole("group", { name: "Type" });
  for (const [label, sub] of DOOR_TYPES) {
    const tile = types.getByRole("button", { name: label, exact: true });
    await tile.click();
    await expect(page).toHaveURL(new RegExp(`/collections/doors\\?sub=${sub}$`));
    await expect(tile).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#catalogue a[href^='/products/']").first()).toBeVisible();
  }
});

test("every navigation link resolves", async ({ request, isMobile }) => {
  test.skip(isMobile, "once");
  const hrefs = ["/", "/about", "/projects", "/contact", "/collections", ...PRODUCTS.map(([, s]) => `/collections/${s}`), ...DOOR_TYPES.map(([, sub]) => `/collections/doors?sub=${sub}`)];
  for (const h of hrefs) expect((await request.get(h)).status(), h).toBe(200);
  // /products (the menu's name for the catalogue) lands on the index.
  const p = await request.get("/products", { maxRedirects: 0 });
  expect(p.headers().location).toMatch(/\/collections$/);
  // Retired project URLs land on the projects page.
  const r = await request.get("/projects/sample-family-kitchen", { maxRedirects: 0 });
  expect(r.status()).toBe(308);
  expect(r.headers().location).toMatch(/\/projects$/);
});
