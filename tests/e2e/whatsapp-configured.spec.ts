import { expect, test } from "@playwright/test";

// Server :3200 runs with the reserved fictional number +1 555-555-0100. Links are inspected, never opened.
test.use({ baseURL: "http://localhost:3200" });

test("configured number produces a correctly encoded wa.me hand-off", async ({ page }) => {
  await page.goto("/products/fiber-door-dm-721");
  await page.getByRole("button", { name: /Enquire on WhatsApp/i }).first().click();
  const sheet = page.getByRole("dialog");
  await sheet.getByRole("group", { name: "Dimensions" }).getByRole("button", { name: /Custom/ }).click();
  await sheet.getByLabel("Anything else").fill("Need 2 doors & frames — 7 ft × 3 ft");
  const link = sheet.getByTestId("whatsapp-link");
  await expect(link).toHaveAttribute("target", "_blank");
  const href = (await link.getAttribute("href"))!;
  expect(href.startsWith("https://wa.me/15555550100?text=")).toBe(true);
  const text = new URL(href).searchParams.get("text")!;
  expect(text).toContain("I'm interested in Al-Imran Wood Works Fiber Door DM-721.");
  expect(text).toContain("Dimensions: Custom — I will share measurements");
  expect(text).toContain("Additional requirements: Need 2 doors & frames — 7 ft × 3 ft");
  expect(text).toMatch(/http:\/\/localhost:3200\/products\/fiber-door-dm-721$/);
  // the raw href must be encoded: no bare spaces, ampersands or newlines inside the text parameter
  expect(href.split("?text=")[1]).not.toMatch(/[ &\n]/);
});
