import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Plate } from "@/components/ui/Plate";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Rail } from "@/components/ui/Rail";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import { business } from "@/config/site";
import { productHref, productTitle } from "@/lib/catalogue";
import type { Product } from "@/types/catalogue";
import type { MediaRef } from "@/data/assets";

/* 05 — Bespoke Living ------------------------------------------------------------- */
export function BespokeLiving() {
  const items = [
    { media: "living-kitchen" as const, title: "Kitchens & cabinetry", href: "/collections/kitchens", caption: "Planned around how you cook, store and gather." },
    { media: "living-wardrobe" as const, title: "Wardrobes & dressing", href: "/collections/wardrobes", caption: "Storage drawn to the wall and what goes inside it." },
    { media: "living-media" as const, title: "Living & media walls", href: "/collections/living", caption: "Joinery that frames the screen and hides the clutter." },
  ];
  return (
    <section aria-labelledby="living-title" className="section overflow-hidden bg-ivory">
      <div className="shell grid-editorial gap-y-12">
        <div className="col-span-4 md:col-span-6" data-reveal="up">
          <SectionLabel index="05" className="text-walnut">
            Bespoke Living
          </SectionLabel>
          <h2 id="living-title" className="display-l mt-8">
            From the threshold, <em className="text-walnut">inward.</em>
          </h2>
        </div>
        <p className="lead col-span-4 self-end text-stone-ink md:col-span-5 md:col-start-8" data-reveal="fade">
          The care we give an entrance carries through the house: kitchens, wardrobes, bedrooms and living rooms, made to fit the rooms they are for.
        </p>

        {/* asymmetric collage */}
        <Link href={items[0]!.href} className="group col-span-4 md:col-span-7 md:mt-8" data-reveal="mask">
          <Plate media={items[0]!.media} aspect="aspect-[3/2]" sizes="(min-width: 768px) 58vw, 100vw" zoom parallax={0.08} />
          <CollageCaption title={items[0]!.title} caption={items[0]!.caption} />
        </Link>
        <Link href={items[1]!.href} className="group col-span-4 md:col-span-4 md:col-start-9 md:mt-40" data-reveal="mask">
          <Plate media={items[1]!.media} aspect="aspect-[4/5]" sizes="(min-width: 768px) 33vw, 100vw" zoom />
          <CollageCaption title={items[1]!.title} caption={items[1]!.caption} />
        </Link>
        <Link href={items[2]!.href} className="group col-span-4 md:col-span-4 md:col-start-4 md:-mt-24" data-reveal="mask">
          <Plate media={items[2]!.media} aspect="aspect-[4/5]" sizes="(min-width: 768px) 33vw, 100vw" zoom />
          <CollageCaption title={items[2]!.title} caption={items[2]!.caption} />
        </Link>
        <div className="col-span-4 flex items-end md:col-span-4 md:col-start-9" data-reveal="fade">
          <p className="max-w-xs text-stone-ink">
            Every commission starts with a conversation about the room, then the drawings, then the materials.{" "}
            <Link href="/bespoke" className="link-line text-charcoal">
              How bespoke works
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

function CollageCaption({ title, caption }: { title: string; caption: string }) {
  return (
    <div className="mt-5 flex items-start justify-between gap-6">
      <div>
        <h3 className="title">{title}</h3>
        <p className="meta mt-1 text-stone-ink">{caption}</p>
      </div>
      <ArrowUpRight className="mt-1 size-5 shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.25} aria-hidden="true" />
    </div>
  );
}

/* 06 — Featured Designs ------------------------------------------------------------ */
export function FeaturedDesigns({ products }: { products: Product[] }) {
  return (
    <section aria-labelledby="featured-title" className="section bg-parchment">
      <div className="shell">
        <div className="grid-editorial gap-y-6">
          <div className="col-span-4 md:col-span-6" data-reveal="up">
            <SectionLabel index="06" className="text-walnut">
              Featured Designs
            </SectionLabel>
            <h2 id="featured-title" className="display-m mt-8">
              From the catalogue <em className="text-walnut">and the drawing board.</em>
            </h2>
          </div>
          <p className="col-span-4 self-end text-stone-ink md:col-span-4 md:col-start-9" data-reveal="fade">
            Catalogued models are listed by their model number, exactly as they appear in our range. Made-to-order designs are sized and finished for each project.
          </p>
        </div>
        <Rail label="Featured designs" className="mt-10">
          {products.map((p) => (
            <Link key={p.slug} href={productHref(p.slug)} data-rail-item className="group w-[78vw] shrink-0 snap-start xs:w-[58vw] md:w-[34vw] lg:w-[24vw]">
              <Plate media={p.gallery[0]!} aspect="aspect-[4/5]" sizes="(min-width: 1024px) 24vw, (min-width: 768px) 34vw, 78vw" zoom />
              <div className="mt-5 flex items-start justify-between gap-4 border-t border-charcoal/15 pt-4">
                <div className="min-w-0">
                  {p.modelNumber ? (
                    <>
                      <p className="eyebrow text-walnut">{p.name}</p>
                      <p className="numeral mt-2 text-[2rem] leading-none">{p.modelNumber}</p>
                    </>
                  ) : (
                    <>
                      <p className="eyebrow text-walnut">Made to order</p>
                      <p className="title mt-2">{productTitle(p)}</p>
                    </>
                  )}
                </div>
                <ArrowUpRight className="mt-1 size-5 shrink-0 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.25} aria-hidden="true" />
              </div>
            </Link>
          ))}
        </Rail>
        <div className="mt-12 flex justify-start">
          <Link href="/collections" className="btn btn-outline">
            View all collections <ArrowRight className="size-4" strokeWidth={1.25} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* 07 — Materials and Detail ------------------------------------------------------------ */
export function MaterialsDetail() {
  const swatches: { media: MediaRef; name: string; note: string }[] = [
    { media: "material-walnut", name: "Deep walnut tones", note: "Rich and quiet; suits entrances and libraries." },
    { media: "material-teak", name: "Warm teak tones", note: "Golden warmth for doors and living spaces." },
    { media: "material-oak", name: "Pale oak tones", note: "Light, calm surfaces for kitchens and bedrooms." },
    { media: "material-ebony", name: "Lacquered dark", note: "A near-black finish for architectural contrast." },
  ];
  return (
    <section data-tone="dark" aria-labelledby="materials-title" className="on-dark section bg-espresso text-ivory">
      <div className="shell grid-editorial gap-y-12">
        <div className="col-span-4 md:col-span-5 lg:col-span-4" data-reveal="up">
          <SectionLabel index="07" className="text-bronze-light">
            Materials &amp; Detail
          </SectionLabel>
          <h2 id="materials-title" className="display-m mt-8">
            Chosen with you, <em className="text-bronze-light">explained honestly.</em>
          </h2>
          <p className="mt-8 text-mist">
            Solid wood, semi-solid construction, MDF, fiber and PVC each suit different openings, budgets and climates. Surfaces range from lacquer and paint to melamine and laminate. We will walk you through what each means in daily use.
          </p>
          <Link href="/materials" className="eyebrow link-line mt-10 inline-flex items-center gap-2 text-ivory">
            Materials &amp; finishes <ArrowRight className="size-3.5" strokeWidth={1.25} aria-hidden="true" />
          </Link>
        </div>
        <ul className="col-span-4 grid grid-cols-2 gap-x-4 gap-y-10 md:col-span-7 md:col-start-6 md:grid-cols-4 md:gap-x-5 lg:col-span-7 lg:col-start-6">
          {swatches.map((s, i) => (
            <li key={s.name} data-reveal="up" data-reveal-delay={String(i * 0.08)} className={i % 2 ? "md:mt-16" : undefined}>
              <Plate media={s.media} aspect="aspect-[3/5]" sizes="(min-width: 768px) 15vw, 45vw" hideLabel />
              <p className="title mt-4 text-[1.15rem]">{s.name}</p>
              <p className="meta mt-1 text-mist">{s.note}</p>
            </li>
          ))}
        </ul>
        <p className="col-span-4 text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-mist/70 md:col-span-7 md:col-start-6">
          Swatches are generated material studies for tone only. Ask us for physical samples of current finishes.
        </p>
      </div>
    </section>
  );
}

/* 09 — The Bespoke Process ---------------------------------------------------------------- */
const PROCESS = [
  { title: "Consultation", body: "Tell us about the space, the piece and how you live. Photographs, measurements and references all help." },
  { title: "Design discussion", body: "We talk through proportion, layout and detail, and develop the design together." },
  { title: "Material selection", body: "Construction, timber or board, surface finish and hardware, chosen for the room and your budget." },
  { title: "Quotation", body: "A clear quotation for the agreed design, with the specification written down." },
  { title: "Production", body: "The piece is made in our workshop to the agreed drawings and finish." },
  { title: "Handover", body: "Delivery and fitting arrangements are agreed with your quotation." },
];

export function Process() {
  return (
    <section aria-labelledby="process-title" className="section bg-gallery">
      <div className="shell">
        <div className="grid-editorial gap-y-6">
          <div className="col-span-4 md:col-span-6" data-reveal="up">
            <SectionLabel index="09" className="text-walnut">
              The Bespoke Process
            </SectionLabel>
            <h2 id="process-title" className="display-m mt-8">
              Six considered steps, <em className="text-walnut">one conversation.</em>
            </h2>
          </div>
        </div>
        <ol className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-6 lg:gap-x-6">
          {PROCESS.map((s, i) => (
            <li key={s.title} className="relative border-t border-charcoal/20 pt-6" data-reveal="up" data-reveal-delay={String(i * 0.07)}>
              <span aria-hidden="true" className="absolute -top-px left-0 h-px w-10 bg-walnut" />
              <p className="numeral text-[2.5rem] leading-none text-walnut">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="title mt-6">{s.title}</h3>
              <p className="meta mt-3 text-stone-ink">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14">
          <Link href="/bespoke" className="eyebrow link-line inline-flex items-center gap-2">
            Bespoke services <ArrowRight className="size-3.5" strokeWidth={1.25} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* 10 — Final conversion ---------------------------------------------------------------------- */
export function FinalCta() {
  return (
    <section data-tone="dark" aria-labelledby="cta-title" className="on-dark relative isolate overflow-hidden bg-ebony text-ivory">
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-[42%] md:block" aria-hidden="true">
        <Plate media="contact-door" fill sizes="42vw" hideLabel />
        <div className="absolute inset-0 bg-gradient-to-r from-ebony via-ebony/60 to-ebony/10" />
      </div>
      <div className="shell section grid-editorial gap-y-10">
        <div className="col-span-4 md:col-span-8">
          <SectionLabel index="10" className="text-bronze-light">
            Begin a project
          </SectionLabel>
          <h2 id="cta-title" className="display-xl mt-8" data-reveal="up">
            Begin with a <em className="text-bronze-light">conversation.</em>
          </h2>
          <p className="lead mt-8 max-w-xl text-mist" data-reveal="fade">
            Send a photograph of the space, a sketch or a reference you love. We will reply on WhatsApp to talk through design, materials and next steps.
          </p>
          <div className="mt-10 flex flex-col gap-3 xs:flex-row xs:flex-wrap" data-reveal="fade" data-reveal-delay="0.1">
            <EnquiryButton request={{ context: "general", path: "/" }} variant="light" label="Discuss on WhatsApp" />
            <a href={business.social.instagram.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              See our work on Instagram <ArrowUpRight className="size-4" strokeWidth={1.25} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
