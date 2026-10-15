import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Plate } from "@/components/ui/Plate";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { ChapterPlate, ChapterText } from "@/components/collections/CollectionChapter";
import { categoryHref, getCategories, getModelProducts, getProductsByCategory, productHref } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/seo";
import { labelPlaceholders } from "@/config/site";
import type { Category } from "@/types/catalogue";

export const metadata: Metadata = pageMetadata({
  title: "Collections — Doors, Kitchens, Wardrobes & Interior Woodwork",
  description:
    "Explore the Al-Imran Wood Works catalogue: entrance and interior doors, the DM fiber door range, kitchens, wardrobes, bedroom and living furniture, and interior woodwork. All made to order.",
  path: "/collections",
});

export default function CollectionsPage() {
  const categories = getCategories();
  const count = (c: Category) => getProductsByCategory(c.slug).length;
  const models = getModelProducts();
  const [a, b, c, d, e, f] = categories;
  const total = categories.reduce((n, cat) => n + count(cat), 0);

  return (
    <>
      {/* Hero + index ---------------------------------------------------------- */}
      <section aria-labelledby="collections-title" className="bg-ivory pb-[var(--section-y-tight)] pt-[calc(var(--header-h)+clamp(2rem,1rem+4vw,5rem))]">
        <div className="shell">
          <Breadcrumbs items={[{ label: "Collections", href: "/collections" }]} />
          <div className="grid-editorial mt-10 gap-y-10 md:mt-14">
            <div className="col-span-4 md:col-span-8">
              <SectionLabel index="00" className="text-walnut">
                The catalogue
              </SectionLabel>
              <h1 id="collections-title" className="display-xl mt-7">
                <span className="rise-line" style={{ ["--i" as string]: 0 }}>
                  <span>Six collections.</span>
                </span>
                <span className="rise-line" style={{ ["--i" as string]: 1 }}>
                  <span className="italic text-walnut">One discipline.</span>
                </span>
              </h1>
            </div>
            <div className="col-span-4 self-end md:col-span-4 md:col-start-9">
              <p className="lead fade-in" style={{ ["--d" as string]: "0.5s" }}>
                From the front door to the last cabinet, everything we make is drawn to the room it belongs to and built to order.
              </p>
              <p className="meta fade-in mt-5 text-stone-ink" style={{ ["--d" as string]: "0.65s" }}>
                <span className="numeral text-charcoal">{categories.length}</span> collections · <span className="numeral text-charcoal">{total}</span> designs ·{" "}
                <span className="numeral text-charcoal">{models.length}</span> catalogue models
              </p>
            </div>
          </div>

          <nav aria-label="Collection index" className="mt-[clamp(3.5rem,2rem+5vw,7rem)]">
            <ol className="border-t border-charcoal/20">
              {categories.map((cat, i) => (
                <li key={cat.slug} className="fade-in border-b border-charcoal/20" style={{ ["--d" as string]: `${0.7 + i * 0.06}s` }}>
                  <Link
                    href={categoryHref(cat.slug)}
                    className="group grid grid-cols-[2.25rem_1fr_auto] items-center gap-x-4 py-5 md:grid-cols-[4rem_minmax(0,5fr)_minmax(0,4fr)_6rem_2rem] md:gap-x-8 md:py-6"
                  >
                    <span className="numeral text-[1.6rem] leading-none text-walnut md:text-[2rem]">{cat.letter}</span>
                    <span className="display-s min-w-0 transition-transform duration-700 ease-craft group-hover:translate-x-2">{cat.name}</span>
                    <span className="hidden font-serif text-[1.15rem] italic text-stone-ink md:block">{cat.headline}</span>
                    <span className="meta hidden text-right text-stone-ink md:block">
                      <span className="numeral text-charcoal">{count(cat)}</span> {count(cat) === 1 ? "design" : "designs"}
                    </span>
                    <ArrowUpRight
                      className="size-5 justify-self-end text-charcoal transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.25}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {/* A — large plate left, text right, on ebony ------------------------------ */}
      {a && (
        <section id={a.slug} data-tone="dark" aria-label={a.name} className="on-dark section bg-ebony text-ivory">
          <div className="shell grid-editorial items-end gap-y-12">
            <ChapterPlate category={a} aspect="aspect-[4/5]" sizes="(min-width: 768px) 55vw, 100vw" parallax={0.1} tone="dark" className="col-span-4 md:col-span-7" />
            <ChapterText category={a} count={count(a)} tone="dark" className="col-span-4 md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9" />
          </div>
        </section>
      )}

      {/* B — text left, wide plate right, dropped ------------------------------- */}
      {b && (
        <section id={b.slug} aria-label={b.name} className="section bg-ivory">
          <div className="shell grid-editorial gap-y-12">
            <ChapterText category={b} count={count(b)} className="order-2 col-span-4 md:order-1 md:col-span-5 lg:col-span-4" />
            <ChapterPlate category={b} aspect="aspect-[3/2]" sizes="(min-width: 768px) 55vw, 100vw" className="order-1 col-span-4 md:order-2 md:col-span-7 md:col-start-6 md:mt-[clamp(4rem,2rem+8vw,12rem)]" />
          </div>
        </section>
      )}

      {/* C + D — a pair, asymmetric, on parchment -------------------------------- */}
      {(c || d) && (
        <section aria-label="Wardrobes and bedroom furniture" className="section bg-parchment">
          <div className="shell grid-editorial gap-y-20">
            {c && (
              <div id={c.slug} className="col-span-4 md:col-span-6">
                <ChapterPlate category={c} aspect="aspect-[4/5]" sizes="(min-width: 768px) 46vw, 100vw" />
                <ChapterText category={c} count={count(c)} compact className="mt-10" />
              </div>
            )}
            {d && (
              <div id={d.slug} className="col-span-4 md:col-span-5 md:col-start-8 md:mt-[clamp(6rem,3rem+14vw,18rem)]">
                <ChapterPlate category={d} aspect="aspect-[3/4]" sizes="(min-width: 768px) 38vw, 100vw" />
                <ChapterText category={d} count={count(d)} compact className="mt-10" />
              </div>
            )}
          </div>
        </section>
      )}

      {/* The DM fiber range ------------------------------------------------------ */}
      {models.length > 0 && (
        <section data-tone="dark" aria-labelledby="models-title" className="on-dark section relative isolate overflow-hidden bg-espresso text-ivory">
          <div className="shell">
            <div className="grid-editorial gap-y-8">
              <div className="col-span-4 md:col-span-6">
                <SectionLabel index="A" className="text-bronze-light">
                  Catalogue models
                </SectionLabel>
                <h2 id="models-title" className="display-l mt-6">
                  The DM <em className="italic text-bronze-light">fiber range.</em>
                </h2>
              </div>
              <div className="col-span-4 self-end md:col-span-4 md:col-start-9">
                <p className="text-[1rem] leading-[1.75] text-mist">
                  Our fiber doors are catalogued by model number, exactly as they appear in our product material. Quote the number on WhatsApp and we will confirm finishes, sizes and frame options.
                </p>
                <Link href={`${categoryHref("doors")}?sub=fiber#catalogue`} className="eyebrow link-line mt-6 inline-flex min-h-11 items-center gap-2 text-ivory">
                  See fiber doors
                </Link>
              </div>
            </div>

            <ul className="mt-[clamp(3rem,2rem+4vw,6rem)] grid grid-cols-2 gap-x-[clamp(1rem,0.6rem+1.6vw,2rem)] gap-y-12 md:grid-cols-4">
              {models.map((m, i) => {
                const media = m.gallery[0];
                return (
                  <li key={m.slug} className={i % 2 === 1 ? "mt-10 md:mt-16" : undefined} data-reveal="up" data-reveal-delay={String(i * 0.08)}>
                    <Link href={productHref(m.slug)} className="group block" aria-label={`${m.name}, model ${m.modelNumber ?? ""}`}>
                      {media && <Plate media={media} aspect="aspect-[3/5]" sizes="(min-width: 768px) 22vw, 46vw" zoom hideLabel />}
                      <div className="mt-5 flex items-end justify-between gap-3 border-t border-ivory/15 pt-4">
                        <div>
                          <p className="eyebrow text-bronze-light">{m.name}</p>
                          <p className="numeral mt-2 text-[clamp(1.6rem,1.1rem+1.8vw,2.6rem)] leading-none">{m.modelNumber}</p>
                        </div>
                        <ArrowUpRight className="mb-1 size-4 shrink-0 text-mist transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ivory" strokeWidth={1.25} aria-hidden="true" />
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
            {labelPlaceholders && <p className="meta mt-12 text-mist">Illustrations shown while catalogue photography is prepared.</p>}
          </div>
        </section>
      )}

      {/* E — wide plate with an overlapping caption block ------------------------ */}
      {e && (
        <section id={e.slug} aria-label={e.name} className="section bg-gallery">
          <div className="shell">
            <ChapterPlate category={e} aspect="aspect-[4/5] md:aspect-[16/9]" sizes="(min-width: 768px) 90vw, 100vw" caption={false} />
            <div className="grid-editorial">
              <div className="relative col-span-4 bg-gallery pt-10 md:col-span-6 md:col-start-6 md:-mt-[clamp(6rem,3rem+8vw,12rem)] md:p-12 md:pb-0 lg:col-span-5 lg:col-start-7">
                <ChapterText category={e} count={count(e)} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* F — text left, plate right, on ebony ----------------------------------- */}
      {f && (
        <section id={f.slug} data-tone="dark" aria-label={f.name} className="on-dark section bg-ebony text-ivory">
          <div className="shell grid-editorial items-center gap-y-12">
            <ChapterText category={f} count={count(f)} tone="dark" className="order-2 col-span-4 md:order-1 md:col-span-5 lg:col-span-4 lg:col-start-2" />
            <ChapterPlate category={f} aspect="aspect-[4/5]" sizes="(min-width: 768px) 45vw, 100vw" tone="dark" className="order-1 col-span-4 md:order-2 md:col-span-6 md:col-start-7" />
          </div>
        </section>
      )}

      {/* Bespoke band ------------------------------------------------------------ */}
      <section aria-labelledby="bespoke-title" className="section bg-parchment">
        <div className="shell grid-editorial gap-y-10">
          <div className="col-span-4 md:col-span-7">
            <SectionLabel className="text-walnut">
              Beyond the catalogue
            </SectionLabel>
            <h2 id="bespoke-title" className="display-l mt-6">
              Not in the catalogue? <em className="italic text-walnut">Not a problem.</em>
            </h2>
          </div>
          <div className="col-span-4 self-end md:col-span-4 md:col-start-9">
            <p className="text-[1rem] leading-[1.75] text-charcoal">
              Every collection is a starting point. Bring a drawing, a photograph or simply the room, and we will work out the piece with you — proportion, material and finish.
            </p>
            <div className="mt-8 flex flex-col gap-3 xs:flex-row xs:flex-wrap">
              <EnquiryButton request={{ context: "bespoke", path: "/collections" }} label="Discuss a commission" />
              <Link href="/bespoke" className="btn btn-outline">
                How bespoke works
                <ArrowRight className="size-4" strokeWidth={1.25} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
