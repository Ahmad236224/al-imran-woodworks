import { describe, expect, it, vi } from "vitest";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { articles } from "@/data/journal";

vi.mock("@/data/cms-snapshot.json", () => ({
  default: {
    categories: [{ slug: "beds", intro: "Edited in WordPress.", seo: { title: "Beds from WordPress" } }],
    products: [
      { slug: "wp-bed", name: "WP Bed", category: "beds", subcategory: "beds", shortDescription: "From WordPress." },
      { slug: "orphan", name: "Orphan", category: "not-a-collection" },
    ],
    articles: [],
  },
}));

const { withCmsArticles, withCmsCategories, withCmsProducts } = await import("@/data/cms");

describe("WordPress content merge", () => {
  it("lays WordPress text over a collection and keeps its facets and photos", () => {
    const beds = withCmsCategories(categories).find((c) => c.slug === "beds")!;
    const original = categories.find((c) => c.slug === "beds")!;
    expect(beds.intro).toBe("Edited in WordPress.");
    expect(beds.seo).toEqual({ title: "Beds from WordPress", description: original.seo.description });
    expect(beds.subcategories).toBe(original.subcategories);
    expect(beds.hero).toBe(original.hero);
    expect(beds.name).toBe(original.name);
  });

  it("uses WordPress products, fills defaults and drops unknown collections", () => {
    const list = withCmsProducts(products);
    expect(list.map((p) => p.slug)).toEqual(["wp-bed"]);
    const [bed] = list;
    expect(bed).toMatchObject({ id: "aiw-wp-bed", kind: "commission", publication: "published", material: null, drawing: categories.find((c) => c.slug === "beds")!.drawing });
    expect(bed!.enquiry.askQuantity).toBe(false);
    expect(bed!.gallery[0]!.status).toBe("placeholder");
  });

  it("falls back to the static articles when WordPress has none", () => {
    expect(withCmsArticles(articles)).toBe(articles);
  });
});
