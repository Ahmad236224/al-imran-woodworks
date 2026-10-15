import { categories } from "@/data/categories";
import { products } from "@/data/products";
import type { Category, CategorySlug, Product, Subcategory } from "@/types/catalogue";

/**
 * Catalogue queries. Pages must read catalogue data through these helpers so that
 * draft / unverified records can never leak into rendered pages, links or the sitemap.
 */

const isPublished = <T extends { publication: string }>(x: T) => x.publication === "published";

export function getCategories(): Category[] {
  return categories.filter(isPublished).map((c) => ({ ...c, subcategories: c.subcategories.filter(isPublished) }));
}

export function getCategory(slug: string): Category | undefined {
  return getCategories().find((c) => c.slug === slug);
}

export function getProducts(): Product[] {
  const published = new Set(getCategories().flatMap((c) => c.subcategories.map((s) => `${c.slug}/${s.slug}`)));
  return products.filter((p) => isPublished(p) && published.has(`${p.category}/${p.subcategory}`));
}

export function getProduct(slug: string): Product | undefined {
  return getProducts().find((p) => p.slug === slug);
}

export function getProductsByCategory(slug: CategorySlug): Product[] {
  return getProducts().filter((p) => p.category === slug);
}

export function getFeaturedProducts(): Product[] {
  return getProducts().filter((p) => p.featured);
}

export function getModelProducts(): Product[] {
  return getProducts().filter((p) => p.kind === "model");
}

export function getSubcategory(category: Category, slug: string): Subcategory | undefined {
  return category.subcategories.find((s) => s.slug === slug);
}

/** Explicit related products first, then same subcategory, then same category. Max `limit`. */
export function getRelatedProducts(product: Product, limit = 3): Product[] {
  const all = getProducts().filter((p) => p.slug !== product.slug);
  const picked: Product[] = [];
  const add = (p: Product | undefined) => {
    if (p && !picked.some((x) => x.slug === p.slug) && picked.length < limit) picked.push(p);
  };
  product.related.forEach((slug) => add(all.find((p) => p.slug === slug)));
  all.filter((p) => p.subcategory === product.subcategory && p.category === product.category).forEach(add);
  all.filter((p) => p.category === product.category).forEach(add);
  return picked;
}

/** Display title, e.g. "Fiber Door DM-721" for model products. */
export function productTitle(p: Pick<Product, "name" | "modelNumber">): string {
  return p.modelNumber ? `${p.name} ${p.modelNumber}` : p.name;
}

export function categoryHref(slug: string) {
  return `/collections/${slug}`;
}

export function productHref(slug: string) {
  return `/products/${slug}`;
}
