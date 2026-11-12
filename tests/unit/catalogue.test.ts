import { describe, expect, it } from "vitest";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { getCategories, getCategory, getModelProducts, getProduct, getProducts, getProductsByCategory, getRelatedProducts, productTitle } from "@/lib/catalogue";
import { resolveMedia } from "@/data/assets";
import { STOCK_PHOTOS } from "@/data/stock-photos";
import { existsSync } from "node:fs";
import { join } from "node:path";

const pub = (p: string) => join(process.cwd(), "public", p);

describe("catalogue integrity", () => {
  it("lists exactly the known DM fiber models, preserved verbatim", () => {
    expect(getModelProducts().map((p) => p.modelNumber).sort()).toEqual(
      ["DM-700", "DM-703", "DM-705", "DM-707", "DM-710", "DM-713", "DM-714", "DM-715", "DM-721", "DM-726", "DM-729", "DM-750", "DM-753", "DM-754", "DM-757", "DM-773", "DM-776", "DM-777", "DM-799"],
    );
    expect(productTitle(getProduct("fiber-door-dm-721")!)).toBe("Fiber Door DM-721");
  });

  it("publishes exactly the nine confirmed service categories", () => {
    expect(getCategories().map((c) => c.name)).toEqual([
      "Doors",
      "Kitchen Cabinets",
      "Wardrobes",
      "Beds",
      "Sofas",
      "Dewan",
      "Study Tables",
      "Tables",
      "LCD Cabinets",
    ]);
    for (const c of getCategories()) expect(getProductsByCategory(c.slug).length, c.slug).toBeGreaterThan(0);
  });

  it("supports every door type and door style from the brief, independently", () => {
    const doors = getCategory("doors")!;
    expect(doors.subcategories.map((s) => s.name)).toEqual(["HDX", "MDF", "HDF", "CNC", "Solid", "Semi-Solid", "Fiber", "PVC", "Ply"]);
    expect(doors.styles!.map((s) => s.name)).toEqual(["Modern", "Traditional", "Carved", "Geometric", "Panel", "Double Entrance", "Flush", "Decorative"]);
    const doorProducts = getProductsByCategory("doors");
    for (const t of doors.subcategories) expect(doorProducts.some((p) => p.subcategory === t.slug), t.slug).toBe(true);
    for (const s of doors.styles!) expect(doorProducts.some((p) => p.styles.includes(s.slug)), s.slug).toBe(true);
  });

  it("gives modern and traditional sofas equal standing", () => {
    const sofas = getProductsByCategory("sofas");
    expect(sofas.filter((p) => p.subcategory === "modern").length).toBe(sofas.filter((p) => p.subcategory === "traditional").length);
    expect(sofas.length).toBeGreaterThan(0);
  });

  it("never publishes unverified facets", () => {
    for (const c of getCategories()) for (const s of [...c.subcategories, ...(c.styles ?? [])]) expect(s.verification).not.toBe("unverified");
    for (const c of categories) for (const s of [...c.subcategories, ...(c.styles ?? [])]) if (s.verification === "unverified") expect(s.publication).toBe("draft");
  });

  it("every published product carries only published facets of a published category", () => {
    const cats = getCategories();
    for (const p of getProducts()) {
      const c = cats.find((x) => x.slug === p.category);
      expect(c, p.slug).toBeDefined();
      if (p.subcategory !== null) expect(c!.subcategories.some((s) => s.slug === p.subcategory), p.slug).toBe(true);
      for (const st of p.styles) expect(c!.styles?.some((s) => s.slug === st), `${p.slug}/${st}`).toBe(true);
      expect(p.subcategory !== null || p.styles.length > 0, p.slug).toBe(true);
    }
  });

  it("every category image resolves to an existing file", () => {
    for (const c of categories)
      for (const m of [c.hero, c.heroPortrait, c.heroSecond, ...c.gallery].filter((x) => x !== undefined)) {
        const a = resolveMedia(m);
        if (a.src) expect(existsSync(pub(a.src)), a.src).toBe(true);
      }
  });

  it("has unique ids and slugs", () => {
    expect(new Set(products.map((p) => p.slug)).size).toBe(products.length);
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length);
  });

  it("does not fabricate unverified commercial facts", () => {
    for (const p of products) {
      expect(p.leadTime, p.slug).toBeNull();
      expect(p.warranty, p.slug).toBeNull();
      expect(JSON.stringify(p)).not.toMatch(/\b(Rs\.?|PKR|price:)/i);
    }
  });

  it("keeps promotional claims out of rendered text", () => {
    for (const p of getModelProducts()) {
      const rendered = [p.shortDescription, ...p.description, ...p.features].join(" ").toLowerCase();
      for (const claim of p.claimsPendingApproval ?? []) expect(rendered).not.toContain(claim.toLowerCase());
      expect(rendered).not.toMatch(/waterproof|termite|lifetime|guarantee/);
    }
  });

  it("related products resolve to published products and never to themselves", () => {
    for (const p of getProducts()) {
      const rel = getRelatedProducts(p);
      expect(rel.length).toBeGreaterThan(0);
      rel.forEach((r) => {
        expect(r.slug).not.toBe(p.slug);
        expect(getProduct(r.slug)).toBeDefined();
      });
    }
  });

  it("every media reference resolves to an existing file", () => {
    for (const p of products)
      for (const m of p.gallery) {
        const a = resolveMedia(m);
        if (a.src) expect(existsSync(pub(a.src)), a.src).toBe(true);
      }
    for (const s of Object.values(STOCK_PHOTOS)) expect(existsSync(pub(s.src)), s.src).toBe(true);
  });

  it("DM models are not illustrated with stock photography", () => {
    for (const p of getModelProducts()) p.gallery.forEach((m) => expect(resolveMedia(m).status).not.toBe("stock"));
  });
});
