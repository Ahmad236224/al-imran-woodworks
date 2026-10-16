import { expect, test } from "@playwright/test";

// Server :3100 has NO WhatsApp number — this is the site's real current state.
test.describe("WhatsApp enquiry — number pending", () => {
  test("product enquiry carries the product and model, and degrades safely", async ({ page }) => {
    await page.goto("/products/fiber-door-dm-721");
    await page.getByRole("button", { name: /Enquire on WhatsApp/i }).first().click();
    const sheet = page.getByRole("dialog");
    await expect(sheet).toBeVisible();
    await expect(sheet.getByRole("heading", { level: 2 })).toHaveText("Fiber Door DM-721");

    // optional selections flow into the message
    await sheet.getByRole("group", { name: "Preferred finish" }).getByRole("button").first().click();
    await sheet.getByRole("button", { name: "Increase quantity" }).click();
    await sheet.getByLabel("Project city").fill("Lahore");
    await sheet.getByText("Preview message").click();
    const preview = sheet.getByTestId("enquiry-preview");
    await expect(preview).toContainText("Al-Imran Wood Works Fiber Door DM-721");
    await expect(preview).toContainText("Category: Doors");
    await expect(preview).toContainText("Type: Fiber");
    await expect(preview).toContainText("Preferred finish:");
    await expect(preview).toContainText("Quantity: 2");
    await expect(preview).toContainText("Project city: Lahore");
    await expect(preview).toContainText("/products/fiber-door-dm-721");

    // no number → no wa.me link, a clear pending state and working alternatives
    await expect(sheet.getByTestId("whatsapp-pending")).toBeVisible();
    await expect(sheet.locator("a[href^='https://wa.me']")).toHaveCount(0);
    await expect(sheet.getByRole("link", { name: "Instagram" })).toHaveAttribute("href", /instagram\.com\/al_imranwoodworks123/);

    await page.keyboard.press("Escape");
    await expect(sheet).toBeHidden();
  });

  test("category and general entry points open with the right context", async ({ page }) => {
    await page.goto("/collections/kitchen-cabinets");
    await page.getByRole("button", { name: /Ask about this collection/i }).click();
    await expect(page.getByRole("dialog").getByRole("heading", { level: 2 })).toHaveText("Kitchen Cabinets");
    await page.keyboard.press("Escape");

    await page.goto("/");
    await page.locator("#contact-title").scrollIntoViewIfNeeded();
    await page.locator("section[aria-labelledby='contact-title']").getByRole("button", { name: /Enquire on WhatsApp/i }).click();
    await expect(page.getByRole("dialog").getByRole("heading", { level: 2 })).toHaveText("Your project");
  });

  test("CTAs fall back to /contact before hydration", async ({ page }) => {
    await page.goto("/products/fiber-door-dm-721");
    const href = await page.locator("[data-enquiry='product']").first().getAttribute("href");
    expect(href).toBe("/contact");
  });
});
