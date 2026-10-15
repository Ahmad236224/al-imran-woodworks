import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Plate } from "@/components/ui/Plate";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { AccentHeadline } from "@/components/collections/AccentHeadline";
import { CategoryListing, CategoryListingFallback } from "@/components/collections/CategoryListing";
import { categoryHref, getCategories, getCategory, getProductsByCategory } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/seo";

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

export default async function CategoryPage({ params }: Params) {
  const { category: slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const products = getProductsByCategory(category.slug);
  const subOptions = category.subcategories.map((s) => ({ slug: s.slug, name: s.name }));
  const listedSubs = category.subcategories.filter((s) => products.some((p) => p.subcategory === s.slug));
  const others = getCategories().filter((c) => c.slug !== category.slug);
  const path = categoryHref(category.slug);

  return (
    <>
      {/* 01 — Hero ------------------------------------------------------------ */}
      <section aria-labelledby="category-title" className="relative overflow-hidden bg-ivory pb-[var(--section-y-tight)] pt-[calc(var(--header-h)+clamp(2rem,1rem+4vw,5rem))]">
        <span
          aria-hidden="true"
          className="numeral pointer-events-none absolute -right-[0.06em] top-[calc(var(--header-h)-0.12em)] select-none text-[clamp(14rem,8rem+30vw,38rem)] leading-none text-parchment/70 lg:right-[38%]"
        >
          {category.letter}
        </span>
        <div className="shell relative">
          <Breadcrumbs items={[{ label: "Collections", href: "/collections" }, { label: category.navLabel, href: path }]} />
          <div className="grid-editorial mt-10 gap-y-12 md:mt-14">
            <div className="col-span-4 md:col-span-7 lg:col-span-6">
              <SectionLabel index={category.letter} className="text-walnut">
                Collection {category.letter}
              </SectionLabel>
              <h1 id="category-title" className="display-l mt-6">
                {category.name}
              </h1>
              <p className="display-s mt-6 max-w-[30rem] text-stone-ink" data-reveal="up">
                <AccentHeadline text={category.headline} />
              </p>
              <p className="lead measure mt-8">{category.intro}</p>
              <div className="mt-10 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
                <a href="#catalogue" className="btn btn-solid">
                  View the designs
                  <ArrowRight className="size-4 rotate-90" strokeWidth={1.25} aria-hidden="true" />
                </a>
                <EnquiryButton request={{ context: "category", categoryName: category.name, path }} variant="outline" label="Ask about this collection" />
              </div>
            </div>
            <div className="col-span-4 md:col-span-5 md:col-start-8 lg:col-start-8">
              <Plate media={category.hero} aspect="aspect-[4/5]" sizes="(min-width: 768px) 40vw, 100vw" priority />
              <p className="meta mt-4 flex items-center justify-between text-stone-ink">
                <span>
                  Collection <span className="numeral text-charcoal">{category.letter}</span> · {category.navLabel}
                </span>
                <span>
                  <span className="numeral text-charcoal">{products.length}</span> {products.length === 1 ? "design" : "designs"}
                </span>
              </p>
            </div>
          </div>

          <div className="grid-editorial mt-[clamp(3.5rem,2rem+5vw,7rem)] gap-y-8 border-t border-charcoal/15 pt-10">
            <p className="eyebrow col-span-4 text-walnut md:col-span-3">Our approach</p>
            {category.body.map((para, i) => (
              <p key={i} className="col-span-4 text-[1.0625rem] leading-[1.8] text-charcoal md:col-span-4" data-reveal="up" data-reveal-delay={String(i * 0.1)}>
                {para}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* 02 — Catalogue ------------------------------------------------------- */}
      <section id="catalogue" aria-labelledby="catalogue-title" className="section scroll-mt-[var(--header-h)] bg-gallery">
        <div className="shell">
          <div className="grid-editorial mb-12 gap-y-6 md:mb-16">
            <div className="col-span-4 md:col-span-7">
              <SectionLabel index="01" className="text-walnut">
                The catalogue
              </SectionLabel>
              <h2 id="catalogue-title" className="display-m mt-5">
                {category.navLabel}, <em className="italic text-walnut">in detail.</em>
              </h2>
            </div>
            <p className="col-span-4 self-end text-[0.9375rem] leading-relaxed text-stone-ink md:col-span-4 md:col-start-9">
              Every design is made to order. Choose a starting point, then refine the size, finish and hardware with us.
            </p>
          </div>
          <Suspense fallback={<CategoryListingFallback products={products} subcategories={subOptions} />}>
            <CategoryListing products={products} subcategories={subOptions} categoryName={category.navLabel} />
          </Suspense>
        </div>
      </section>

      {/* 03 — What each covers ------------------------------------------------ */}
      {listedSubs.length > 1 && (
        <section aria-labelledby="overview-title" className="section bg-parchment">
          <div className="shell grid-editorial gap-y-12">
            <div className="col-span-4 md:col-span-4">
              <div className="md:sticky md:top-[calc(var(--header-h)+2rem)]">
                <SectionLabel index="02" className="text-walnut">
                  The range
                </SectionLabel>
                <h2 id="overview-title" className="display-m mt-5">
                  What each <em className="italic text-walnut">covers.</em>
                </h2>
                <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-stone-ink">A short guide to the families within {category.navLabel.toLowerCase()}. Select one to filter the catalogue.</p>
              </div>
            </div>
            <ol className="col-span-4 border-t border-charcoal/20 md:col-span-7 md:col-start-6">
              {listedSubs.map((s, i) => {
                const n = products.filter((p) => p.subcategory === s.slug).length;
                return (
                  <li key={s.slug} className="border-b border-charcoal/20">
                    <Link href={`${path}?sub=${s.slug}#catalogue`} className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 py-6 md:grid-cols-[3.5rem_1fr_auto] md:py-7">
                      <span className="numeral text-[0.95rem] text-stone-ink">{String(i + 1).padStart(2, "0")}</span>
                      <span className="min-w-0">
                        <span className="title block transition-colors duration-500 group-hover:text-walnut">{s.name}</span>
                        <span className="mt-1.5 block text-[0.9375rem] leading-relaxed text-stone-ink">{s.summary}</span>
                      </span>
                      <span className="meta flex items-center gap-3 text-stone-ink">
                        <span className="hidden xs:inline">
                          <span className="numeral text-charcoal">{n}</span> {n === 1 ? "design" : "designs"}
                        </span>
                        <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.25} aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>
      )}

      {/* 04 — Enquiry band ---------------------------------------------------- */}
      <section data-tone="dark" aria-labelledby="category-cta" className="on-dark section-tight relative isolate overflow-hidden bg-ebony text-ivory">
        <Plate media="material-ebony" fill sizes="100vw" drawing={false} hideLabel className="-z-10 opacity-40" />
        <div className="shell grid-editorial items-end gap-y-10">
          <div className="col-span-4 md:col-span-7">
            <p className="eyebrow text-bronze-light">Made to order</p>
            <h2 id="category-cta" className="display-m mt-5">
              Tell us about the space. <em className="italic text-bronze-light">We will draw the rest.</em>
            </h2>
          </div>
          <div className="col-span-4 md:col-span-4 md:col-start-9">
            <p className="text-[0.9375rem] leading-relaxed text-mist">
              Send a photograph, a sketch or your measurements on WhatsApp. We will talk through design, materials and finishes for your {category.navLabel.toLowerCase()}.
            </p>
            <EnquiryButton className="mt-8 w-full xs:w-auto" request={{ context: "category", categoryName: category.name, path }} variant="light" />
          </div>
        </div>
      </section>

      {/* 05 — Other collections ----------------------------------------------- */}
      <section aria-labelledby="other-title" className="section bg-ivory">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel index="03" className="text-walnut">
                Continue
              </SectionLabel>
              <h2 id="other-title" className="display-s mt-4">
                Other collections
              </h2>
            </div>
            <Link href="/collections" className="eyebrow link-line inline-flex min-h-11 items-center">
              All collections
            </Link>
          </div>
          <ul className="rail -mx-[var(--gutter)] mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-2 [scroll-padding-inline:var(--gutter)] md:mx-0 md:grid md:grid-cols-5 md:gap-[clamp(1rem,0.6rem+1.6vw,2rem)] md:overflow-visible md:px-0">
            {others.map((c) => (
              <li key={c.slug} className="w-[62vw] max-w-[16rem] shrink-0 snap-start md:w-auto md:max-w-none">
                <Link href={categoryHref(c.slug)} className="group block">
                  <Plate media={c.hero} aspect="aspect-[3/4]" sizes="(min-width: 768px) 18vw, 62vw" zoom hideLabel />
                  <p className="mt-4 flex items-baseline gap-3">
                    <span className="numeral text-[1.25rem] text-walnut">{c.letter}</span>
                    <span className="title text-[1.2rem] leading-snug">
                      <span className="link-reveal">{c.navLabel}</span>
                    </span>
                  </p>
                  <p className="meta mt-1 text-stone-ink">{c.headline}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
