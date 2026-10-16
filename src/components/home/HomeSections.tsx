import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Plate } from "@/components/ui/Plate";
import { Rail } from "@/components/ui/Rail";
import { EnquiryButton } from "@/components/enquiry/EnquiryButton";
import type { MediaRef } from "@/data/assets";
import type { Subcategory } from "@/types/catalogue";
import { business } from "@/config/site";
import { cn } from "@/lib/cn";

/** "(03)" — the catalogue index that marks every chapter. */
export function Index({ n, className }: { n: string; className?: string }) {
  return <span className={cn("index", className)}>({n})</span>;
}

/** Small uppercase link with a drawing underline and an arrow. */
function ChapterLink({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <Link href={href} className={cn("eyebrow group inline-flex min-h-11 items-center gap-2", className)}>
      <span className="link-reveal py-1">{children}</span>
      <ArrowRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.25} aria-hidden="true" />
    </Link>
  );
}

/* 02 — MODERN / TRADITIONAL ----------------------------------------------------------- */
export function TwoWorlds({ modern, traditional }: { modern: MediaRef; traditional: MediaRef }) {
  const sides = [
    { n: "01", title: "Modern", href: "/collections/sofas?sub=modern", media: modern, note: "Contemporary sofas" },
    { n: "02", title: "Traditional", href: "/collections/sofas?sub=traditional", media: traditional, note: "Carved wooden sofa sets" },
  ];
  return (
    <section aria-label="Modern and traditional" className="pt-[clamp(0.5rem,0.3rem+0.6vw,1rem)]">
      <div className="grid gap-[clamp(0.5rem,0.3rem+0.6vw,1rem)] px-[clamp(0.5rem,0.3rem+0.6vw,1rem)] md:grid-cols-2">
        {sides.map((s, i) => (
          <Link
            key={s.title}
            href={s.href}
            data-tone="dark"
            className={cn(
              "group relative block overflow-hidden text-bone",
              "aspect-[4/5] md:aspect-auto md:h-[min(92svh,64rem)]",
              i === 1 && "max-md:ml-[14%]",
            )}
          >
            <Plate media={s.media} fill sizes="(min-width: 768px) 50vw, 90vw" zoom reveal="mask" hideLabel />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,23,22,.4)_0%,rgba(23,23,22,0)_22%,rgba(23,23,22,0)_55%,rgba(23,23,22,.6)_100%)]" />
            <div className="absolute inset-x-0 top-0 flex justify-between p-[clamp(1rem,0.6rem+1.2vw,2rem)]">
              <Index n={s.n} className="text-bone/85" />
              <span className="index text-bone/85">{s.note}</span>
            </div>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-[clamp(1rem,0.6rem+1.2vw,2rem)]">
              <h2 className="display-xl text-[clamp(2.2rem,0.2rem+5.2vw,7.5rem)]">{s.title}</h2>
              <span className="mb-[0.6em] grid size-11 shrink-0 place-items-center border border-bone/40 transition-colors duration-500 group-hover:border-bone group-hover:bg-bone group-hover:text-ink">
                <ArrowUpRight className="size-4" strokeWidth={1.25} aria-hidden="true" />
                <span className="sr-only">View {s.note.toLowerCase()}</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* 03 — DOORS -------------------------------------------------------------------------------- */
export interface DoorFrame {
  style: Subcategory;
  media: MediaRef;
}

export function DoorsChapter({ frames, types }: { frames: DoorFrame[]; types: Subcategory[] }) {
  return (
    <section data-tone="dark" aria-labelledby="doors-title" className="on-dark mt-[clamp(0.5rem,0.3rem+0.6vw,1rem)] bg-ink py-[clamp(4.5rem,2.5rem+8vw,10rem)] text-bone">
      <div className="shell">
        <div className="grid-editorial items-end gap-y-6">
          <div className="col-span-4 md:col-span-8">
            <Index n="03" className="text-blush" />
            <h2 id="doors-title" className="display-hero mt-5 text-[clamp(4rem,1rem+15vw,15rem)]" data-reveal="up">
              Doors
            </h2>
          </div>
          <div className="col-span-4 md:col-span-4 md:pb-4" data-reveal="fade">
            <p className="max-w-xs text-[0.9375rem] leading-relaxed text-ash">Nine constructions. Eight styles. The first thing anyone touches.</p>
            <ChapterLink href="/collections/doors" className="mt-4 text-bone">
              The complete doors catalogue
            </ChapterLink>
          </div>
        </div>

        <Rail label="Door styles" tone="dark" className="mt-[clamp(2.5rem,1.5rem+3vw,4.5rem)]">
          {frames.map((f, i) => (
            <Link
              key={f.style.slug}
              href={`/collections/doors?style=${f.style.slug}`}
              data-rail-item
              className={cn(
                "group w-[72vw] shrink-0 snap-start xs:w-[52vw] md:w-[30vw] lg:w-[22vw]",
                i % 2 === 1 && "md:mt-[clamp(2rem,1rem+4vw,6rem)]",
              )}
            >
              <Plate media={f.media} aspect="aspect-[3/5]" sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 72vw" zoom hideLabel />
              <div className="mt-3 flex items-baseline justify-between gap-3 border-t border-bone/15 pt-3">
                <span className="title">{f.style.name}</span>
                <Index n={String(i + 1).padStart(2, "0")} className="text-ash" />
              </div>
            </Link>
          ))}
        </Rail>

        <nav aria-label="Door types" className="mt-[clamp(3rem,2rem+3vw,5rem)] border-t border-bone/15 pt-6">
          <p className="index text-ash">(Construction)</p>
          <ul className="mt-4 flex flex-wrap gap-x-[clamp(1.25rem,0.8rem+1.6vw,2.75rem)] gap-y-2">
            {types.map((t) => (
              <li key={t.slug}>
                <Link
                  href={`/collections/doors?sub=${t.slug}`}
                  className="text-[clamp(1.5rem,1rem+1.9vw,2.75rem)] font-medium uppercase tracking-[-0.04em] text-bone/45 transition-colors duration-500 hover:text-bone"
                >
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}

/* 04 — KITCHENS ------------------------------------------------------------------------------ */
export function KitchensChapter({ media }: { media: MediaRef }) {
  return (
    <section aria-labelledby="kitchens-title" className="pt-[clamp(4.5rem,2.5rem+8vw,10rem)]">
      <div className="shell mb-5 flex items-end justify-between gap-6">
        <div className="flex items-baseline gap-4">
          <Index n="04" className="text-oxblood" />
          <h2 id="kitchens-title" className="display-m">
            Kitchens
          </h2>
        </div>
        <ChapterLink href="/collections/kitchen-cabinets">Kitchen cabinets</ChapterLink>
      </div>
      <Link href="/collections/kitchen-cabinets" className="group block px-[clamp(0.5rem,0.3rem+0.6vw,1rem)]" aria-label="Kitchen cabinets collection">
        <Plate media={media} aspect="aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/9]" sizes="100vw" zoom reveal="mask" parallax={0.1} />
      </Link>
    </section>
  );
}

/* 05 — WARDROBES ----------------------------------------------------------------------------- */
export function WardrobesChapter({ images }: { images: [MediaRef, MediaRef, MediaRef, MediaRef] }) {
  const [a, b, c, d] = images;
  return (
    <section aria-labelledby="wardrobes-title" className="section">
      <div className="shell">
        <div className="grid-editorial gap-y-[clamp(0.75rem,0.4rem+1.4vw,1.5rem)]">
          <Link href="/collections/wardrobes" className="group col-span-4 md:col-span-6 md:row-span-2" aria-label="Wardrobes — fitted wardrobe">
            <Plate media={a} aspect="aspect-[4/5]" sizes="(min-width: 768px) 50vw, 100vw" zoom reveal="mask" />
          </Link>
          <div className="col-span-4 flex flex-col justify-between gap-6 md:col-span-5 md:col-start-8">
            <div>
              <Index n="05" className="text-oxblood" />
              <h2 id="wardrobes-title" className="display-xl mt-4 text-[clamp(2.25rem,0.2rem+5vw,6.25rem)]" data-reveal="up">
                Wardrobes
              </h2>
            </div>
            <div className="grid grid-cols-5 gap-[clamp(0.75rem,0.4rem+1.4vw,1.5rem)]">
              <Link href="/collections/wardrobes" className="group col-span-3" aria-label="Wardrobes — dressing storage">
                <Plate media={b} aspect="aspect-[4/5]" sizes="(min-width: 768px) 25vw, 60vw" zoom reveal="mask" />
              </Link>
              <Link href="/collections/wardrobes" className="group col-span-2 self-end" aria-label="Wardrobes — interior">
                <Plate media={c} aspect="aspect-[3/4]" sizes="(min-width: 768px) 16vw, 40vw" zoom reveal="mask" />
              </Link>
            </div>
          </div>
          <div className="col-span-4 flex items-end justify-between gap-6 md:col-span-5 md:col-start-8">
            <ChapterLink href="/collections/wardrobes">Fitted & dressing</ChapterLink>
            <Link href="/collections/wardrobes" className="group w-1/2" aria-label="Wardrobes — detail">
              <Plate media={d} aspect="aspect-[3/2]" sizes="(min-width: 768px) 20vw, 50vw" zoom reveal="mask" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* 06 — FURNITURE ----------------------------------------------------------------------------- */
export interface FurnitureTile {
  name: string;
  href: string;
  index: string;
  media: MediaRef;
}

export function FurnitureChapter({ tiles }: { tiles: FurnitureTile[] }) {
  return (
    <section aria-labelledby="furniture-title" className="bg-bone-2 py-[clamp(4.5rem,2.5rem+8vw,10rem)]">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Index n="06" className="text-oxblood" />
            <h2 id="furniture-title" className="display-l mt-4" data-reveal="up">
              Furniture, made to the room.
            </h2>
          </div>
          <ChapterLink href="/collections">All nine collections</ChapterLink>
        </div>

        <ul className="mt-[clamp(2.5rem,1.5rem+3vw,4.5rem)] grid grid-cols-2 gap-x-[clamp(0.75rem,0.4rem+1.4vw,1.5rem)] gap-y-[clamp(2rem,1.2rem+2.5vw,3.5rem)] md:grid-cols-3">
          {tiles.map((t, i) => (
            <li key={t.href} className={cn(i % 3 === 1 && "md:translate-y-[clamp(2rem,1rem+4vw,6rem)]", i % 2 === 1 && "max-md:translate-y-10")}>
              <Link href={t.href} className="group block">
                <Plate media={t.media} aspect={i % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/5]"} sizes="(min-width: 768px) 32vw, 48vw" zoom reveal="mask" />
                <div className="mt-3 flex items-baseline justify-between gap-3">
                  <h3 className="text-[clamp(1.05rem,0.9rem+0.7vw,1.6rem)] font-medium uppercase tracking-[-0.03em]">{t.name}</h3>
                  <Index n={t.index} className="text-graphite" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
        <div className="h-[clamp(2rem,1rem+4vw,6rem)]" aria-hidden="true" />
      </div>
    </section>
  );
}

/* 07 — WOOD DETAILS --------------------------------------------------------------------------- */
export function DetailsChapter({ details }: { details: { label: string; media: MediaRef }[] }) {
  const [hero, ...rest] = details as [(typeof details)[number], ...typeof details];
  return (
    <section data-tone="dark" aria-labelledby="details-title" className="on-dark bg-ink py-[clamp(4.5rem,2.5rem+8vw,10rem)] text-bone">
      <div className="shell">
        <div className="grid-editorial gap-y-[clamp(0.75rem,0.4rem+1.4vw,1.5rem)]">
          <div className="col-span-4 md:col-span-4">
            <Index n="07" className="text-blush" />
            <h2 id="details-title" className="display-m mt-4" data-reveal="up">
              In the grain,
              <br />
              the carving,
              <br />
              the finish.
            </h2>
          </div>
          <figure className="col-span-4 md:col-span-8 md:row-span-2">
            <Plate media={hero.media} aspect="aspect-[4/5] md:aspect-[16/11]" sizes="(min-width: 768px) 66vw, 100vw" reveal="mask" />
            <figcaption className="index mt-2 text-ash">{hero.label}</figcaption>
          </figure>
          <ul className="col-span-4 grid grid-cols-2 gap-[clamp(0.75rem,0.4rem+1.4vw,1.5rem)] self-end md:col-span-4">
            {rest.slice(0, 4).map((d) => (
              <li key={d.label}>
                <figure>
                  <Plate media={d.media} aspect="aspect-square" sizes="(min-width: 768px) 16vw, 48vw" reveal="mask" />
                  <figcaption className="index mt-2 text-ash">{d.label}</figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* 08 — ABOUT ----------------------------------------------------------------------------------- */
export function AboutChapter({ media }: { media: MediaRef }) {
  return (
    <section aria-labelledby="about-title" className="section">
      <div className="shell grid-editorial items-end gap-y-8">
        <div className="col-span-4 md:col-span-7">
          <Plate media={media} aspect="aspect-[4/5] md:aspect-[5/4]" sizes="(min-width: 768px) 58vw, 100vw" reveal="mask" parallax={0.08} />
        </div>
        <div className="col-span-4 md:col-span-4 md:col-start-9">
          <Index n="08" className="text-oxblood" />
          <h2 id="about-title" className="display-s mt-4">
            {business.name}
          </h2>
          {business.ceo && (
            <p className="mt-6 border-t border-ink/15 pt-4">
              <span className="index block text-graphite">(CEO)</span>
              <span className="title mt-1 block">{business.ceo}</span>
            </p>
          )}
          {business.location.city && (
            <p className="mt-4 border-t border-ink/15 pt-4">
              <span className="index block text-graphite">(Workshop)</span>
              <span className="title mt-1 block">
                {business.location.city}, {business.location.country}
              </span>
            </p>
          )}
          <ChapterLink href="/about" className="mt-8">
            About the workshop
          </ChapterLink>
        </div>
      </div>
    </section>
  );
}

/* 09 — CONTACT --------------------------------------------------------------------------------- */
export function ContactChapter({ media }: { media: MediaRef }) {
  return (
    <section data-tone="dark" aria-labelledby="contact-title" className="relative isolate overflow-hidden bg-ink text-bone">
      <div className="absolute inset-0 -z-10">
        <Plate media={media} fill sizes="100vw" hideLabel parallax={0.12} />
        <div aria-hidden="true" className="absolute inset-0 bg-ink/55" />
      </div>
      <div className="shell flex min-h-[min(92svh,60rem)] flex-col justify-between py-[clamp(2rem,1.5rem+2vw,3.5rem)]">
        <Index n="09" className="text-blush" />
        <div>
          <h2 id="contact-title" className="display-hero text-[clamp(2.3rem,0.4rem+10.2vw,11rem)]" data-reveal="up">
            Start with
            <br />a photograph.
          </h2>
          <div className="mt-[clamp(1.5rem,1rem+2vw,2.75rem)] flex flex-wrap items-center gap-x-8 gap-y-5">
            <EnquiryButton request={{ context: "general", path: "/" }} label="Enquire on WhatsApp" variant="solid" />
            <p className="max-w-xs text-[0.9375rem] text-bone/80">Send a picture of the room, a sketch or a measurement. We reply on WhatsApp.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
