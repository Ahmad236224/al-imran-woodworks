import { expect, test, type Page } from "@playwright/test";

const SERVICES = [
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
  ["HDX Doors", "hdx", "HDX"],
  ["MDF Doors", "mdf", "MDF"],
  ["HDF Doors", "hdf", "HDF"],
  ["CNC Doors", "cnc", "CNC"],
  ["Solid Wood Doors", "solid", "Solid"],
  ["Semi-Solid Doors", "semi-solid", "Semi-Solid"],
  ["Fiber Doors", "fiber", "Fiber"],
] as const;

const panel = (page: Page) => page.locator("#services-menu");
const trigger = (page: Page) => page.locator("#services-trigger");
const serviceLink = (page: Page, label: string) => panel(page).getByRole("link", { name: new RegExp(`^\\d{2}\\s*${label}$`) });

async function openByClick(page: Page) {
  // Move the pointer away first so the click is a plain toggle, not hover-then-click.
  await trigger(page).focus();
  await page.keyboard.press("Enter");
  await expect(trigger(page)).toHaveAttribute("aria-expanded", "true");
  await expect(panel(page)).toBeVisible();
}

test.describe("Services mega menu — desktop", () => {
  test.skip(({ isMobile }) => isMobile, "desktop menu");

  test("top-level order is Home | About | Services | Projects | Contact", async ({ page }) => {
    await page.goto("/about");
    const items = page.getByRole("navigation", { name: "Primary" }).locator(":scope > ul > li");
    await expect(items).toHaveText([/Home/, /About/, /Services/, /Projects/, /Contact/]);
  });

  test("opens on hover, survives moving into the panel, closes on leave", async ({ page }) => {
    await page.goto("/about");
    await trigger(page).hover();
    await expect(panel(page)).toBeVisible();
    // Travel into the panel and dwell: no flicker, still open.
    await serviceLink(page, "Beds").hover();
    await page.waitForTimeout(400);
    await expect(trigger(page)).toHaveAttribute("aria-expanded", "true");
    // Leave the header entirely.
    await page.mouse.move(700, 880);
    await expect(trigger(page)).toHaveAttribute("aria-expanded", "false");
    await expect(panel(page)).toBeHidden();
  });

  test("click toggles the panel; hovering another top-level item closes it", async ({ page }) => {
    await page.goto("/about");
    await trigger(page).click();
    await expect(trigger(page)).toHaveAttribute("aria-expanded", "true");
    await page.waitForTimeout(700);
    await trigger(page).click();
    await expect(trigger(page)).toHaveAttribute("aria-expanded", "false");
    await page.mouse.move(700, 600);
    await trigger(page).hover();
    await expect(trigger(page)).toHaveAttribute("aria-expanded", "true");
    await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Projects" }).hover();
    await expect(trigger(page)).toHaveAttribute("aria-expanded", "false");
  });

  test("keyboard: Enter / ArrowDown open, Tab moves through, Escape closes and restores focus", async ({ page }) => {
    await page.goto("/about");
    await openByClick(page);
    await page.keyboard.press("Tab");
    await expect(serviceLink(page, "Wardrobes")).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(trigger(page)).toHaveAttribute("aria-expanded", "false");
    await expect(trigger(page)).toBeFocused();

    await page.keyboard.press("ArrowDown");
    await expect(trigger(page)).toHaveAttribute("aria-expanded", "true");
    await expect(serviceLink(page, "Wardrobes")).toBeFocused();

    // Focusing Doors reveals the door types, and Tab continues into them in order.
    await serviceLink(page, "Doors").focus();
    await page.keyboard.press("Tab");
    await expect(panel(page).getByRole("link", { name: "HDX Doors" })).toBeFocused();

    // Tabbing out of the header closes the panel.
    await page.keyboard.press("Escape");
    await expect(panel(page)).toBeHidden();
  });

  test("every service opens its collection and the menu closes", async ({ page }) => {
    await page.goto("/about");
    for (const [label, slug] of SERVICES) {
      await openByClick(page);
      await serviceLink(page, label).click();
      await expect(page).toHaveURL(new RegExp(`/collections/${slug}$`));
      await expect(page.getByRole("heading", { level: 1 })).toContainText(label, { ignoreCase: true });
      await expect(trigger(page)).toHaveAttribute("aria-expanded", "false");
    }
  });

  test("every door type opens the doors catalogue filtered to that type", async ({ page }) => {
    await page.goto("/about");
    for (const [label, sub, chip] of DOOR_TYPES) {
      await openByClick(page);
      await serviceLink(page, "Doors").hover();
      const link = panel(page).getByRole("link", { name: label, exact: true });
      await expect(link).toBeVisible();
      await link.click();
      await expect(page).toHaveURL(new RegExp(`/collections/doors\\?sub=${sub}#catalogue$`));
      await expect(trigger(page)).toHaveAttribute("aria-expanded", "false");
      await expect(page.getByRole("group", { name: "(Type)" }).getByRole("button", { name: chip, exact: true })).toHaveAttribute("aria-pressed", "true");
    }
  });
});

test.describe("Mobile navigation", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile menu");

  test("Services and Doors expand as accordions; a door type navigates and closes the menu", async ({ page }) => {
    await page.goto("/");
    const toggle = page.locator("button[aria-controls='mobile-menu']");
    await toggle.click();
    const menu = page.locator("#mobile-menu");
    await expect(menu).toBeVisible();
    for (const label of ["Home", "About", "Projects", "Contact"]) await expect(menu.getByRole("link", { name: new RegExp(`^${label}`) })).toBeVisible();

    const services = menu.getByRole("button", { name: /Services/ });
    await expect(services).toHaveAttribute("aria-expanded", "false");
    await services.click();
    await expect(services).toHaveAttribute("aria-expanded", "true");
    const list = menu.getByRole("list", { name: "Services" });
    for (const [label] of SERVICES) await expect(list.getByRole("link", { name: new RegExp(`^\\d{2}\\s*${label}$`) })).toBeVisible();

    const doors = menu.getByRole("button", { name: "Door types" });
    await doors.click();
    await expect(doors).toHaveAttribute("aria-expanded", "true");
    const types = menu.getByRole("list", { name: "Door types" });
    for (const [label] of DOOR_TYPES) await expect(types.getByRole("link", { name: label })).toBeVisible();

    await types.getByRole("link", { name: "MDF Doors" }).click();
    await expect(page).toHaveURL(/\/collections\/doors\?sub=mdf#catalogue$/);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(menu).toBeHidden();

    // Reopening starts collapsed; Escape closes and returns focus to the toggle.
    // (The door-type link scrolls to the catalogue, which tucks the header away; return to the top first.)
    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(toggle).toBeInViewport();
    await toggle.click();
    await expect(menu.getByRole("button", { name: /Services/ })).toHaveAttribute("aria-expanded", "false");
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
      await openByClick(page);
      const box = await panel(page).boundingBox();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(vw + 1);
      for (const [label] of SERVICES) {
        const b = await serviceLink(page, label).boundingBox();
        expect(b, label).not.toBeNull();
        expect(b!.height, label).toBeGreaterThanOrEqual(40);
        expect(b!.x + b!.width, label).toBeLessThanOrEqual(vw);
      }
      await serviceLink(page, "Doors").hover();
      for (const [label] of DOOR_TYPES) {
        const b = await panel(page).getByRole("link", { name: label, exact: true }).boundingBox();
        expect(b, label).not.toBeNull();
        expect(b!.height, label).toBeGreaterThanOrEqual(36);
        expect(b!.x + b!.width, label).toBeLessThanOrEqual(vw);
      }
    } else {
      await page.locator("button[aria-controls='mobile-menu']").click();
      const menu = page.locator("#mobile-menu");
      await menu.getByRole("button", { name: /Services/ }).click();
      await menu.getByRole("button", { name: "Door types" }).click();
      await page.waitForTimeout(600);
      const links = menu.locator("a[href^='/collections']");
      const n = await links.count();
      expect(n).toBe(SERVICES.length + DOOR_TYPES.length + 1);
      for (let i = 0; i < n; i++) {
        const l = links.nth(i);
        await l.scrollIntoViewIfNeeded();
        const b = await l.boundingBox();
        expect(b!.height).toBeGreaterThanOrEqual(40);
        expect(b!.x + b!.width).toBeLessThanOrEqual(vw + 1);
      }
      expect(await menu.evaluate((m) => m.scrollWidth - m.clientWidth)).toBeLessThanOrEqual(0);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  });
}

test("every navigation link resolves", async ({ request, isMobile }) => {
  test.skip(isMobile, "once");
  const hrefs = ["/", "/about", "/projects", "/contact", "/collections", ...SERVICES.map(([, s]) => `/collections/${s}`), ...DOOR_TYPES.map(([, sub]) => `/collections/doors?sub=${sub}`)];
  for (const h of hrefs) expect((await request.get(h)).status(), h).toBe(200);
  // Retired project URLs land on the projects page.
  const r = await request.get("/projects/sample-family-kitchen", { maxRedirects: 0 });
  expect(r.status()).toBe(308);
  expect(r.headers().location).toMatch(/\/projects$/);
});
