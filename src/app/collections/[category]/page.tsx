import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Plate } from "@/components/ui/Plate";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { CategoryGallery } from "@/components/collections/CategoryGallery";
import { CategoryListing, CategoryListingFallback, type Facet } from "@/components/collections/CategoryListing";
import { categoryHref, getCategories, getCategory, getProductsByCategory } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/seo";
import type { Category } from "@/types/catalogue";
import type { AssetId } from "@/data/assets";
import { cn } from "@/lib/cn";

interface Params {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return getCategories().map((c) => ({ category: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return pageMetadata({ title: category.seo.title, description: category.seo.description, path: categoryHref(category.slug) });
}

/** One photograph per door style for the doors page's style strip. */
const DOOR_STYLE_MEDIA: Record<string, AssetId> = {
  modern: "door-double",
  traditional: "door-heritage",
  carved: "door-carved",
  geometric: "door-geometric",
  panel: "door-panel",
  "double-entrance": "door-double-carved",
  flush: "door-flush",
  decorative: "door-lotus",
};

export default async function CategoryPage({ params }: Params) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const products = getProductsByCategory(category.slug);
  const path = categoryHref(category.slug);
  const facets: Facet[] = [
    { param: "sub", label: category.rangeLabel, options: category.subcategories.map(({ slug, name }) => ({ slug, name })) },
    ...(category.styles?.length ? [{ param: "style" as const, label: category.stylesLabel ?? "Style", options: category.styles.map(({ slug, name }) => ({ slug, name })) }] : []),
  ];
  const all = getCategories();
  const position = all.findIndex((c) => c.slug === category.slug);
  const next = all[(position + 1) % all.length]!;

  return (
    <>
      <CategoryHero category={category} count={products.length} path={path} />

      {/* Gallery ------------------------------------------------------------------- */}
      <section aria-label={`${category.name} gallery`} className="section-tight">
        <div className="shell">
          <CategoryGallery images={category.gallery} offset={position * 2} label={`${category.name} photographs`} />
        </div>
      </section>

      {category.slug === "doors" && <DoorIndex category={category} path={path} />}

      {/* Catalogue ------------------------------------------------------------------- */}
      <section id="catalogue" aria-labelledby="catalogue-title" className="scroll-mt-[var(--header-h)] pb-[var(--section-y-tight)] pt-[var(--section-y-tight)]">
        <div className="shell">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6 border-t border-ink/15 pt-6">
            <h2 id="catalogue-title" className="display-m">
              The {category.name.toLowerCase()} catalogue
            </h2>
            <EnquiryButton request={{ context: "category", categoryName: category.name, path }} variant="text" label="Ask about this collection" />
          </div>
          <Suspense fallback={<CategoryListingFallback products={products} facets={facets} />}>
            <CategoryListing products={products} facets={facets} categoryName={category.name} path={path} />
          </Suspense>
        </div>
      </section>

      {/* Next collection ------------------------------------------------------------- */}
      <section data-tone="dark" aria-labelledby="next-title" className="relative isolate overflow-hidden bg-ink text-bone">
        <Link href={categoryHref(next.slug)} className="group block">
          <div className="absolute inset-0 -z-10">
            <Plate media={next.hero} fill sizes="100vw" hideLabel zoom />
            <div aria-hidden="true" className="absolute inset-0 bg-ink/50 transition-colors duration-700 group-hover:bg-ink/35" />
          </div>
          <div className="shell flex min-h-[min(70svh,40rem)] flex-col justify-between py-[clamp(1.5rem,1rem+2vw,3rem)]">
            <p className="index text-bone/80">(Next collection — {next.index})</p>
            <div className="flex items-end justify-between gap-6">
              <h2 id="next-title" className="display-xl">
                {next.name}
              </h2>
              <span className="mb-[0.5em] grid size-12 shrink-0 place-items-center border border-bone/50 transition-colors duration-500 group-hover:bg-bone group-hover:text-ink">
                <ArrowRight className="size-4" strokeWidth={1.25} aria-hidden="true" />
              </span>
            </div>
          </div>
        </Link>
      </section>
    </>
  );
}

/* Hero ------------------------------------------------------------------------------------ */
function CategoryHero({ category, count, path }: { category: Category; count: number; path: string }) {
  const crumbs = [{ label: "Collections", href: "/collections" }, { label: category.name, href: path }];
  const meta = (
    <p className="index flex gap-4 opacity-80">
      <span>({category.index})</span>
      <span>
        {String(count).padStart(2, "0")} {count === 1 ? "design" : "designs"}
      </span>
    </p>
  );

  // Sofas: both worlds, side by side and equal.
  if (category.slug === "sofas") {
    const sides = [
      { name: "Modern", href: `${path}?sub=modern#catalogue`, media: category.hero },
      { name: "Traditional", href: `${path}?sub=traditional#catalogue`, media: category.heroSecond ?? category.hero },
    ];
    return (
      <section data-tone="dark" aria-labelledby="category-title" className="relative bg-ink pt-[calc(var(--header-h)+0.5rem)] text-bone">
        <div className="shell pb-3">
          <Breadcrumbs items={crumbs} tone="dark" />
        </div>
        <div className="grid h-[calc(100svh-var(--header-h)-2.75rem)] min-h-[34rem] grid-rows-2 md:grid-cols-2 md:grid-rows-1">
          {sides.map((s, i) => (
            <Link key={s.name} href={s.href} className="group relative block overflow-hidden">
              <Plate media={s.media} fill sizes="(min-width: 768px) 50vw, 100vw" priority={i === 0} zoom />
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,23,22,.35),rgba(23,23,22,0)_30%,rgba(23,23,22,0)_60%,rgba(23,23,22,.6))]" />
              <span className={cn("eyebrow absolute right-[clamp(1rem,0.6rem+1.2vw,2rem)] flex items-center gap-2 bg-ink/45 px-2.5 py-1.5 backdrop-blur-sm", "top-4")}>
                {s.name}
                <ArrowUpRight className="size-3.5" strokeWidth={1.25} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 pb-[clamp(1rem,0.6rem+1.2vw,2rem)]">
          <div className="shell">
            {meta}
            <h1 id="category-title" className="display-xl mt-3">
              {category.name}
            </h1>
          </div>
        </div>
        <p className="sr-only">{category.intro}</p>
      </section>
    );
  }

  const full = Number(category.index) % 2 === 1;
  if (full) {
    return (
      <section data-tone="dark" aria-labelledby="category-title" className="relative isolate h-[92svh] min-h-[34rem] overflow-hidden bg-ink text-bone">
        <div className="absolute inset-0 -z-10">
          <Plate media={category.hero} fill sizes="100vw" priority parallax={0.12} />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,23,22,.45),rgba(23,23,22,0)_30%,rgba(23,23,22,0)_50%,rgba(23,23,22,.7))]" />
        </div>
        <div className="shell flex h-full flex-col justify-between pb-[clamp(1.5rem,1rem+2vw,3rem)] pt-[calc(var(--header-h)+1rem)]">
          <Breadcrumbs items={crumbs} tone="dark" />
          <div className="grid-editorial items-end gap-y-6">
            <div className="col-span-4 md:col-span-8">
              {meta}
              <h1 id="category-title" className="display-xl mt-3">
                {category.name}
              </h1>
            </div>
            <div className="col-span-4 md:col-span-4">
              <p className="max-w-sm text-[0.9375rem] leading-relaxed text-bone/85">{category.intro}</p>
              <a href="#catalogue" className="eyebrow mt-4 inline-flex min-h-11 items-center gap-2">
                <span className="link-line">View the designs</span>
                <ArrowRight className="size-3.5 rotate-90" strokeWidth={1.25} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="category-title" className="pt-[calc(var(--header-h)+1rem)]">
      <div className="shell">
        <Breadcrumbs items={crumbs} />
        <div className="grid-editorial mt-8 items-end gap-y-8">
          <div className="col-span-4 md:col-span-5 md:pb-2">
            <div className="text-oxblood">{meta}</div>
            <h1 id="category-title" className="display-xl mt-3 break-words">
              {category.name}
            </h1>
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-graphite">{category.intro}</p>
            <a href="#catalogue" className="eyebrow mt-4 inline-flex min-h-11 items-center gap-2">
              <span className="link-line">View the designs</span>
              <ArrowRight className="size-3.5 rotate-90" strokeWidth={1.25} aria-hidden="true" />
            </a>
          </div>
          <div className={cn("col-span-4 md:col-span-7 md:col-start-6")}>
            <Plate media={category.hero} aspect="aspect-[4/5] md:aspect-[6/5]" sizes="(min-width: 768px) 58vw, 100vw" priority />
          </div>
        </div>
      </div>
    </section>
  );
}

/* Doors: browse by style (photographs) and by construction (nine types) ------------------------ */
function DoorIndex({ category, path }: { category: Category; path: string }) {
  const styles = category.styles ?? [];
  return (
    <section aria-labelledby="door-index-title" data-tone="dark" className="on-dark bg-ink py-[var(--section-y-tight)] text-bone">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="door-index-title" className="display-m">
            Browse by style
          </h2>
          <p className="index text-ash">({String(styles.length).padStart(2, "0")} styles)</p>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-x-[clamp(0.75rem,0.4rem+1.4vw,1.5rem)] gap-y-8 sm:grid-cols-4">
          {styles.map((s, i) => (
            <li key={s.slug} className={cn(i % 2 === 1 && "sm:translate-y-10")}>
              <Link href={`${path}?style=${s.slug}#catalogue`} className="group block">
                <Plate media={DOOR_STYLE_MEDIA[s.slug] ?? "door-hero-portrait"} aspect="aspect-[3/5]" sizes="(min-width: 640px) 24vw, 48vw" zoom hideLabel />
                <div className="mt-3 flex items-baseline justify-between gap-2 border-t border-bone/15 pt-2.5">
                  <h3 className="title">{s.name}</h3>
                  <span className="index text-ash">({String(i + 1).padStart(2, "0")})</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-[clamp(4rem,3rem+4vw,7rem)] grid-editorial gap-y-6">
          <h2 className="display-m col-span-4 md:col-span-4">By construction</h2>
          <ol className="col-span-4 border-t border-bone/15 md:col-span-8">
            {category.subcategories.map((t, i) => (
              <li key={t.slug} className="border-b border-bone/15">
                <Link href={`${path}?sub=${t.slug}#catalogue`} className="group grid grid-cols-[2.75rem_1fr_auto] items-baseline gap-x-4 py-4">
                  <span className="index text-ash">({String(i + 1).padStart(2, "0")})</span>
                  <span className="min-w-0">
                    <span className="block text-[clamp(1.25rem,1rem+1vw,1.9rem)] font-medium uppercase tracking-[-0.035em] transition-colors duration-500 group-hover:text-blush">{t.name}</span>
                    <span className="meta block text-ash">{t.summary}</span>
                  </span>
                  <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.25} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
