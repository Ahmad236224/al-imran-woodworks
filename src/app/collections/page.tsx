import type { Metadata } from "next";
import Link from "next/link";
import { Plate } from "@/components/ui/Plate";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { categoryHref, getCategories, getProductsByCategory } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/seo";
import { cn } from "@/lib/cn";

export const metadata: Metadata = pageMetadata({
  title: "Collections — Doors, Kitchens, Wardrobes, Beds, Sofas & More",
  description:
    "The nine Al-Imran Wood Works collections: doors, kitchen cabinets, wardrobes, beds, sofas, dewan, study tables, tables and LCD cabinets. All made to order in Lahore.",
  path: "/collections",
});

/** Row rhythm on the 12-column grid: 1 wide · 2 · 3 · 2 · 1 wide. */
const SPANS = [
  { cls: "md:col-span-12", aspect: "aspect-[4/5] md:aspect-[21/9]", sizes: "100vw" },
  { cls: "md:col-span-7", aspect: "aspect-[4/5] md:aspect-[4/3]", sizes: "(min-width: 768px) 58vw, 100vw" },
  { cls: "md:col-span-5 md:mt-[clamp(3rem,2rem+6vw,9rem)]", aspect: "aspect-[4/5]", sizes: "(min-width: 768px) 42vw, 100vw" },
  { cls: "md:col-span-4", aspect: "aspect-[3/4]", sizes: "(min-width: 768px) 33vw, 100vw" },
  { cls: "md:col-span-4 md:mt-[clamp(2rem,1rem+4vw,6rem)]", aspect: "aspect-[3/4]", sizes: "(min-width: 768px) 33vw, 100vw" },
  { cls: "md:col-span-4", aspect: "aspect-[3/4]", sizes: "(min-width: 768px) 33vw, 100vw" },
  { cls: "md:col-span-5", aspect: "aspect-[4/5]", sizes: "(min-width: 768px) 42vw, 100vw" },
  { cls: "md:col-span-7 md:mt-[clamp(3rem,2rem+6vw,9rem)]", aspect: "aspect-[4/5] md:aspect-[4/3]", sizes: "(min-width: 768px) 58vw, 100vw" },
  { cls: "md:col-span-12", aspect: "aspect-[4/5] md:aspect-[21/9]", sizes: "100vw" },
];

export default function CollectionsPage() {
  const categories = getCategories();
  const total = categories.reduce((n, c) => n + getProductsByCategory(c.slug).length, 0);

  return (
    <>
      <section aria-labelledby="collections-title" className="pt-[calc(var(--header-h)+1rem)]">
        <div className="shell">
          <Breadcrumbs items={[{ label: "Collections", href: "/collections" }]} />
          <div className="mt-[clamp(2rem,1rem+4vw,5rem)] flex flex-wrap items-end justify-between gap-6">
            <h1 id="collections-title" className="display-hero text-[clamp(2.4rem,0.3rem+10.4vw,12.5rem)]">
              <span className="rise-line">
                <span>Collections</span>
              </span>
            </h1>
            <p className="index fade-in pb-3 text-graphite" style={{ ["--d" as string]: "0.5s" }}>
              ({String(categories.length).padStart(2, "0")} collections · {total} designs · made to order)
            </p>
          </div>
        </div>
      </section>

      <section aria-label="All collections" className="section-tight">
        <ul className="shell grid-editorial gap-y-[clamp(2rem,1.2rem+2.5vw,3.5rem)]">
          {categories.map((c, i) => {
            const span = SPANS[i % SPANS.length]!;
            const n = getProductsByCategory(c.slug).length;
            return (
              <li key={c.slug} id={c.slug} className={cn("col-span-4", span.cls)}>
                <Link href={categoryHref(c.slug)} className="group block">
                  <Plate media={c.hero} aspect={span.aspect} sizes={span.sizes} zoom reveal="mask" priority={i === 0} />
                  <div className="mt-3 flex items-baseline justify-between gap-4">
                    <h2 className="text-[clamp(1.4rem,1rem+1.6vw,2.5rem)] font-semibold uppercase leading-none tracking-[-0.045em]">
                      <span className="link-reveal">{c.name}</span>
                    </h2>
                    <span className="index shrink-0 text-graphite">
                      ({c.index}) · {String(n).padStart(2, "0")}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
