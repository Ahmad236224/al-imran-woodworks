// Usage: node scripts/shot.mjs <path> <outfile> [width=1440] [height=900] [full=0] [scrollY=0]
// Screenshots a route and reports console errors + horizontal overflow.
import { chromium } from "@playwright/test";
const [path = "/", out = "shot.png", w = "1440", h = "900", full = "0", scrollY = "0"] = process.argv.slice(2);
const base = process.env.BASE_URL || "http://localhost:3100";
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: +w, height: +h }, deviceScaleFactor: 1 });
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));
await page.goto(base + path, { waitUntil: "networkidle", timeout: 120000 });
if (+scrollY) {
  await page.evaluate((y) => window.scrollTo(0, y), +scrollY);
  await page.waitForTimeout(1200);
}
if (full === "1") {
  // walk the page so scroll reveals fire, then return to top
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1500);
}
await page.waitForTimeout(3200);
const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
await page.screenshot({ path: out, fullPage: full === "1" });
console.log(JSON.stringify({ path, w: +w, overflow, errors }));
await browser.close();
