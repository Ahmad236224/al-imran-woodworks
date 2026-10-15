import { describe, expect, it } from "vitest";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { getCategories, getModelProducts, getProduct, getProducts, getRelatedProducts, productTitle } from "@/lib/catalogue";
import { resolveMedia } from "@/data/assets";
import { STOCK_PHOTOS } from "@/data/stock-photos";
import { existsSync } from "node:fs";
import { join } from "node:path";

const pub = (p: string) => join(process.cwd(), "public", p);

describe("catalogue integrity", () => {
  it("lists exactly the four known DM fiber models, preserved verbatim", () => {
    expect(getModelProducts().map((p) => p.modelNumber).sort()).toEqual(["DM-713", "DM-721", "DM-773", "DM-776"]);
    expect(productTitle(getProduct("fiber-door-dm-721")!)).toBe("Fiber Door DM-721");
  });

  it("never publishes unverified subcategories", () => {
    for (const c of getCategories()) for (const s of c.subcategories) expect(s.verification).not.toBe("unverified");
    const drafts = categories.flatMap((c) => c.subcategories.filter((s) => s.verification === "unverified"));
    expect(drafts.length).toBeGreaterThan(0);
    drafts.forEach((s) => expect(s.publication).toBe("draft"));
  });

  it("every published product belongs to a published category/subcategory", () => {
    const cats = getCategories();
    for (const p of getProducts()) {
      const c = cats.find((x) => x.slug === p.category);
      expect(c, p.slug).toBeDefined();
      expect(c!.subcategories.some((s) => s.slug === p.subcategory), p.slug).toBe(true);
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
