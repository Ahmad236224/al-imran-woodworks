import { expect, test } from "@playwright/test";

const NAV = [
  ["Collections", "/collections"],
  ["Projects", "/projects"],
  ["Bespoke", "/bespoke"],
  ["Materials", "/materials"],
  ["About", "/about"],
  ["Journal", "/journal"],
  ["Contact", "/contact"],
] as const;

test.describe("primary navigation", () => {
  test("desktop nav reaches every section and the logo returns home", async ({ page, isMobile }) => {
    test.skip(isMobile, "desktop nav");
    await page.goto("/");
    for (const [label, href] of NAV) {
      await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${href}$`));
      await expect(page.locator("h1")).toBeVisible();
    }
    await page.getByRole("link", { name: /Al-Imran Wood Works — home/ }).first().click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("mobile menu opens, traps the page, closes with Escape and navigates", async ({ page, isMobile }) => {
    test.skip(!isMobile, "mobile menu");
    await page.goto("/");
    // Visible label swaps Menu ↔ Close, so locate the toggle by what it controls.
    const toggle = page.locator("button[aria-controls='mobile-menu']");
    await expect(toggle).toHaveAccessibleName("Menu");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(toggle).toHaveAccessibleName("Close");
    const menu = page.locator("#mobile-menu");
    await expect(menu).toBeVisible();
    await expect(page.locator("#main")).toHaveAttribute("inert", "");
    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("#main")).not.toHaveAttribute("inert", "");
    await toggle.click();
    await menu.getByRole("link", { name: /Bespoke/ }).click();
    await expect(page).toHaveURL(/\/bespoke$/);
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  test("breadcrumbs link back up the hierarchy", async ({ page }) => {
    await page.goto("/products/fiber-door-dm-721");
    const crumbs = page.getByRole("navigation", { name: "Breadcrumb" });
    await expect(crumbs.locator("[aria-current=page]")).toHaveText("Fiber Door DM-721");
    await crumbs.getByRole("link", { name: "Doors" }).click();
    await expect(page).toHaveURL(/\/collections\/doors/);
  });

  test("unknown routes render the designed 404", async ({ page }) => {
    const res = await page.goto("/this-does-not-exist");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("leads nowhere");
  });
});

test("no internal link leads to a missing page", async ({ page, request, isMobile }) => {
  test.skip(isMobile, "crawl once");
  test.setTimeout(240_000);
  const seeds = ["/", "/collections", "/collections/doors", "/products/double-entrance-door", "/projects", "/journal", "/about", "/bespoke", "/materials", "/contact"];
  const found = new Set<string>();
  for (const s of seeds) {
    await page.goto(s);
    const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href") || ""));
    hrefs.filter((h) => h.startsWith("/") && !h.startsWith("//")).forEach((h) => found.add(h.split("#")[0]!));
  }
  const bad: string[] = [];
  for (const href of found) {
    const r = await request.get(href);
    if (r.status() >= 400) bad.push(`${href} → ${r.status()}`);
  }
  expect(found.size).toBeGreaterThan(40);
  expect(bad).toEqual([]);
});
