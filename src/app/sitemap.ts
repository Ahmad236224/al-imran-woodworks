import type { MetadataRoute } from "next";
import { getCategories, getProducts } from "@/lib/catalogue";
import { getArticles, getProjects } from "@/lib/content";
import { absoluteUrl } from "@/lib/seo";

/** Published, indexable routes only. Sample projects (noindex) are excluded. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const statics = ["/", "/collections", "/projects", "/bespoke", "/materials", "/about", "/journal", "/contact"];
  return [
    ...statics.map((p) => ({ url: absoluteUrl(p), lastModified: now, changeFrequency: "monthly" as const, priority: p === "/" ? 1 : 0.8 })),
    ...getCategories().map((c) => ({ url: absoluteUrl(`/collections/${c.slug}`), lastModified: now, priority: 0.8 })),
    ...getProducts().map((p) => ({ url: absoluteUrl(`/products/${p.slug}`), lastModified: now, priority: 0.7 })),
    ...getProjects()
      .filter((p) => p.status === "documented")
      .map((p) => ({ url: absoluteUrl(`/projects/${p.slug}`), lastModified: now, priority: 0.6 })),
    ...getArticles().map((a) => ({ url: absoluteUrl(`/journal/${a.slug}`), lastModified: new Date(a.date), priority: 0.5 })),
  ];
}
