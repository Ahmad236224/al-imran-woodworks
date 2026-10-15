// Usage: node scripts/audit.mjs <outDir> <width> <height> <route...>
// For each route: HTTP status, console/page errors, horizontal overflow, broken images; saves a viewport + full-page screenshot.
import { chromium } from "@playwright/test";
const [outDir, w, h, ...routes] = process.argv.slice(2);
const base = process.env.BASE_URL || "http://localhost:3100";
const browser = await chromium.launch();
const results = [];
for (const route of routes) {
  const page = await browser.newPage({ viewport: { width: +w, height: +h } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 200)));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text().slice(0, 200)));
  const res = await page.goto(base + route, { waitUntil: "networkidle", timeout: 120000 });
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 90)); }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(1800);
  const info = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    wide: Array.from(document.querySelectorAll("body *")).filter((el) => { const r = el.getBoundingClientRect(); return r.right > document.documentElement.clientWidth + 1 && getComputedStyle(el).position !== "fixed" && !el.closest(".rail,[aria-hidden=true]"); }).slice(0, 3).map((el) => el.tagName + "." + String(el.className).slice(0, 60)),
    brokenImgs: Array.from(document.images).filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src).slice(0, 3),
    h1: Array.from(document.querySelectorAll("h1")).map((x) => x.textContent.trim().slice(0, 60)),
    title: document.title,
  }));
  const name = route.replace(/\//g, "_") || "_home";
  await page.screenshot({ path: `${outDir}/${name}-${w}.png` });
  await page.screenshot({ path: `${outDir}/${name}-${w}-full.png`, fullPage: true });
  results.push({ route, status: res.status(), ...info, errors });
  await page.close();
}
console.log(JSON.stringify(results, null, 1));
await browser.close();
