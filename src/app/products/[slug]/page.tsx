import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { JsonLd } from "@/components/ui/JsonLd";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import type { EnquiryRequest } from "@/components/enquiry/EnquiryProvider";
import { AccentHeadline } from "@/components/collections/AccentHeadline";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductGallery } from "@/components/products/ProductGallery";
import { StickyEnquiryBar } from "@/components/products/StickyEnquiryBar";
import { categoryHref, getCategory, getProduct, getProducts, getRelatedProducts, getSubcategory, productHref, productTitle } from "@/lib/catalogue";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { business } from "@/config/site";
import { resolveMedia } from "@/data/assets";
import type { DimensionStatus, Product } from "@/types/catalogue";

interface Params {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getProducts().map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return pageMetadata({ title: product.seo.title, description: product.seo.description, path: productHref(product.slug) });
}

const CONFIRMED_LATER = "Confirmed at consultation";

const DIMENSIONS: Record<DimensionStatus, string> = {
  "made-to-measure": "Made to measure",
  "standard-sizes": "Standard sizes",
  "to-be-confirmed": CONFIRMED_LATER,
};

const STEPS = [
  { title: "Consultation", text: "Share photographs, measurements or drawings on WhatsApp, and tell us how the space is used." },
  { title: "Design discussion", text: "We talk through proportion, pattern and detail, and agree what the piece needs to do." },
  { title: "Material selection", text: "Choose the material, finish and hardware with reference samples and photographs." },
  { title: "Quotation", text: "A written quotation for the agreed design, based on the confirmed sizes and specification." },
  { title: "Production", text: "Once approved, the piece is made to order in our workshop." },
];

function productSchema(product: Product, categoryName: string) {
  const images = product.gallery
    .map(resolveMedia)
    .filter((a) => (a.status === "original" || a.status === "stock") && a.src)
    .map((a) => absoluteUrl(a.src!));
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: productTitle(product),
    description: [product.shortDescription, ...product.description].join(" "),
    ...(product.modelNumber ? { sku: product.modelNumber, mpn: product.modelNumber } : {}),
    brand: { "@type": "Brand", name: business.name },
    category: categoryName,
    url: absoluteUrl(productHref(product.slug)),
    ...(images.length ? { image: images } : {}),
  };
}

function ListBlock({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h3 className="eyebrow text-walnut">{title}</h3>
      <ul className="mt-5 border-t border-charcoal/15">
        {items.map((item) => (
          <li key={item} className="flex gap-4 border-b border-charcoal/15 py-3.5 text-[0.9375rem] leading-relaxed">
            <span aria-hidden="true" className="mt-[0.8em] inline-block h-px w-3 shrink-0 bg-walnut" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function ProductPage({ params }: Params) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = getCategory(product.category);
  if (!category) notFound();

  const sub = getSubcategory(category, product.subcategory);
  const related = getRelatedProducts(product, 3);
  const title = productTitle(product);
  const path = productHref(product.slug);
  const isModel = Boolean(product.modelNumber);

  const request: EnquiryRequest = {
    context: "product",
    productName: product.name,
    modelNumber: product.modelNumber ?? undefined,
    path,
    finishOptions: product.enquiry.finishes,
    sizeOptions: product.enquiry.sizes,
    askQuantity: product.enquiry.askQuantity,
  };

  const details: { term: string; value: string; note?: string; pending?: boolean }[] = [
    { term: "Range", value: product.kind === "model" ? "Catalogue model" : "Made to order" },
    { term: "Material", value: product.material ?? CONFIRMED_LATER, pending: !product.material },
    { term: "Finish", value: product.finish ?? CONFIRMED_LATER, pending: !product.finish },
    {
      term: "Dimensions",
      value: DIMENSIONS[product.dimensions.status],
      note: product.dimensions.note,
      pending: product.dimensions.status === "to-be-confirmed",
    },
  ];
  if (product.leadTime) details.push({ term: "Lead time", value: product.leadTime });
  if (product.warranty) details.push({ term: "Warranty", value: product.warranty });

  return (
    <>
      {/* Showroom ---------------------------------------------------------------- */}
      <section aria-labelledby="product-title" className="bg-ivory pb-[var(--section-y-tight)] pt-[calc(var(--header-h)+clamp(1.5rem,1rem+2vw,3rem))]">
        <div className="shell">
          <Breadcrumbs
            items={[
              { label: "Collections", href: "/collections" },
              { label: category.navLabel, href: categoryHref(category.slug) },
              { label: title, href: path },
            ]}
          />
          <div className="grid-editorial mt-8 gap-y-12 md:mt-12">
            <div className="col-span-4 md:col-span-7">
              <ProductGallery images={product.gallery} title={title} />
            </div>

            <div className="col-span-4 md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9">
              <div className="md:sticky md:top-[calc(var(--header-h)+1.5rem)]">
                <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-1 text-walnut">
                  <Link href={categoryHref(category.slug)} className="link-reveal">
                    <span className="numeral mr-2 text-[0.8rem] tracking-normal">{category.letter}</span>
                    {category.navLabel}
                  </Link>
                  {sub && (
                    <>
                      <span aria-hidden="true" className="inline-block h-px w-5 bg-current opacity-50" />
                      <Link href={`${categoryHref(category.slug)}?sub=${sub.slug}#catalogue`} className="link-reveal">
                        {sub.name}
                      </Link>
                    </>
                  )}
                </p>

                <h1 id="product-title" className="mt-6">
                  {isModel ? (
                    <>
                      <span className="title block text-stone-ink">{product.name}</span>
                      <span className="mt-4 block">
                        <span className="eyebrow block text-stone-ink">Model</span>
                        <span className="numeral display-xl mt-2 block">{product.modelNumber}</span>
                      </span>
                    </>
                  ) : (
                    <AccentHeadline text={product.name} className="display-l block" />
                  )}
                </h1>

                <p className="lead mt-7 text-charcoal">{product.shortDescription}</p>

                <div id="primary-enquiry" className="mt-9 flex flex-col gap-3">
                  <EnquiryButton request={request} className="w-full" />
                  <EnquiryButton
                    request={{ ...request }}
                    variant="outline"
                    icon="arrow"
                    label="Discuss customisation"
                    className="w-full"
                  />
                </div>
                <p className="meta mt-4 text-stone-ink">Opens a message with this {isModel ? "model" : "design"} already referenced. Nothing is sent until you choose.</p>

                <dl className="mt-10 border-t border-charcoal/20">
                  {details.map((d) => (
                    <div key={d.term} className="grid grid-cols-[7rem_1fr] gap-x-4 border-b border-charcoal/15 py-4">
                      <dt className="eyebrow pt-[0.2rem] text-stone-ink">{d.term}</dt>
                      <dd className="text-[0.9375rem] leading-relaxed">
                        <span className={d.pending ? "font-serif text-[1.1rem] italic text-walnut" : "text-charcoal"}>{d.value}</span>
                        {d.note && <span className="meta mt-1.5 block text-stone-ink">{d.note}</span>}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About the design ---------------------------------------------------------- */}
      <section aria-labelledby="about-title" className="section bg-gallery">
        <div className="shell grid-editorial gap-y-14">
          <div className="col-span-4 md:col-span-6 lg:col-span-5 lg:col-start-2">
            <SectionLabel index="01" className="text-walnut">
              About this design
            </SectionLabel>
            <h2 id="about-title" className="display-m mt-5">
              {isModel ? (
                <>
                  Model <span className="numeral">{product.modelNumber}</span>, <em className="italic text-walnut">in brief.</em>
                </>
              ) : (
                <>
                  Shaped around <em className="italic text-walnut">the space.</em>
                </>
              )}
            </h2>
            <div className="prose-craft mt-8" data-reveal="up">
              {product.description.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <div className="col-span-4 space-y-12 md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-8 md:pt-16">
            <ListBlock title="Features" items={product.features} />
            <ListBlock title="Customisation options" items={product.customisation} />
            <ListBlock title="Variations" items={product.variations} />
          </div>
        </div>
      </section>

      {/* How commissioning works ---------------------------------------------------- */}
      <section data-tone="dark" data-sticky-hide aria-labelledby="process-title" className="on-dark section bg-ebony text-ivory">
        <div className="shell">
          <div className="grid-editorial gap-y-8">
            <div className="col-span-4 md:col-span-7">
              <SectionLabel index="02" className="text-bronze-light">
                How commissioning works
              </SectionLabel>
              <h2 id="process-title" className="display-m mt-5">
                Five quiet steps, <em className="italic text-bronze-light">from first message to workshop.</em>
              </h2>
            </div>
          </div>
          <ol className="mt-[clamp(3rem,2rem+3vw,5rem)] grid grid-cols-1 border-t border-ivory/15 sm:grid-cols-2 lg:grid-cols-5">
            {STEPS.map((s, i) => (
              <li key={s.title} className="border-b border-ivory/15 py-8 sm:pr-8 lg:border-b-0 lg:border-r lg:px-6 lg:py-10 lg:first:pl-0 lg:last:border-r-0" data-reveal="up" data-reveal-delay={String(i * 0.08)}>
                <span className="numeral text-[2.5rem] leading-none text-bronze-light">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="title mt-6">{s.title}</h3>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-mist">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <p className="max-w-xl text-[0.9375rem] leading-relaxed text-mist">Start with the first step whenever you are ready. A photograph of the space is often enough.</p>
            <EnquiryButton request={request} variant="light" label={isModel ? `Enquire about ${product.modelNumber}` : "Begin a consultation"} />
          </div>
        </div>
      </section>

      {/* Related designs -------------------------------------------------------------- */}
      {related.length > 0 && (
        <section aria-labelledby="related-title" className="section bg-ivory">
          <div className="shell">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <SectionLabel index="03" className="text-walnut">
                  Related designs
                </SectionLabel>
                <h2 id="related-title" className="display-m mt-5">
                  You may also <em className="italic text-walnut">consider.</em>
                </h2>
              </div>
              <Link href={categoryHref(category.slug)} className="eyebrow link-line inline-flex min-h-11 items-center gap-2">
                All {category.navLabel.toLowerCase()}
                <ArrowRight className="size-3.5" strokeWidth={1.25} aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-12 grid grid-cols-1 gap-x-[clamp(1rem,0.6rem+1.6vw,2rem)] gap-y-14 xs:grid-cols-2 lg:grid-cols-3 lg:[&>*:nth-child(2)]:mt-16">
              {related.map((p) => (
                <li key={p.slug} data-reveal="up">
                  <ProductCard product={p} subcategoryName={category.subcategories.find((s) => s.slug === p.subcategory)?.name ?? getCategory(p.category)?.navLabel} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <StickyEnquiryBar anchorId="primary-enquiry" title={title} modelNumber={product.modelNumber} request={request} />
      <JsonLd data={productSchema(product, category.name)} />
    </>
  );
}
