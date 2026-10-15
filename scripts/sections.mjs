// Usage: node scripts/sections.mjs <path> <outPrefix> [width] [height]
// Scrolls to each top-level <section> in #main and captures the viewport (sticky/scroll states render correctly).
import { chromium } from "@playwright/test";
const [path = "/", prefix = "sec", w = "1440", h = "900"] = process.argv.slice(2);
const base = process.env.BASE_URL || "http://localhost:3100";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: +w, height: +h } });
const errors = [];
page.on("pageerror", (e) => errors.push(String(e)));
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
await page.goto(base + path, { waitUntil: "networkidle", timeout: 120000 });
await page.waitForTimeout(2500);
const tops = await page.evaluate(() => Array.from(document.querySelectorAll("#main section")).filter((s) => !s.parentElement.closest("section")).map((s) => s.getBoundingClientRect().top + window.scrollY));
let i = 0;
for (const t of tops) {
  await page.evaluate((y) => window.scrollTo(0, y), Math.max(0, t - 0));
  await page.waitForTimeout(1700);
  await page.screenshot({ path: `${prefix}-${String(i++).padStart(2, "0")}.png` });
}
console.log(JSON.stringify({ sections: tops.length, errors }));
await browser.close();
