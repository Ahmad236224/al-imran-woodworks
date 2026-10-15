import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Plate } from "@/components/ui/Plate";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { CollectionIndex } from "@/components/editorial/CollectionIndex";
import { ProcessSteps } from "@/components/editorial/ProcessSteps";
import { SocialLinks } from "@/components/editorial/SocialLinks";
import { ClosingCta } from "@/components/editorial/ClosingCta";
import { business } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Al-Imran Wood Works makes architectural doors, kitchens, wardrobes, furniture and interior woodwork. Our principles: proportion, material honesty, the threshold and work made to fit.",
  path: "/about",
});

const PRINCIPLES = [
  {
    numeral: "i",
    title: "Proportion",
    text: "A door, a cabinet or a wall of panelling is judged first by its proportions — its height against its width, the rhythm of its panels, the weight of its frame. We start there, before ornament and before finish.",
  },
  {
    numeral: "ii",
    title: "Material honesty",
    text: "Solid wood, semi-solid, MDF, fiber, PVC: each has a place, and each has limits. We will tell you plainly what a piece is made of and how it will behave, so the choice is yours and made with open eyes.",
  },
  {
    numeral: "iii",
    title: "The threshold",
    text: "The entrance is where a house introduces itself. We give it the attention it deserves — and carry the same care through every door, frame and surface beyond it.",
  },
  {
    numeral: "iv",
    title: "Made to fit",
    text: "Rooms are rarely square and never standard. Bespoke work is measured and made for its opening, its wall and its ceiling height, so it looks as though it was always there.",
  },
];

export default function AboutPage() {
  const city = business.location.city;
  const place = [business.location.city, business.location.country].filter(Boolean).join(", ");

  return (
    <>
      {/* 1 — Manifesto */}
      <section aria-labelledby="about-title" className="shell pb-[var(--section-y-tight)] pt-[calc(var(--header-h)+2rem)]">
        <Breadcrumbs items={[{ label: "About", href: "/about" }]} />
        <div className="grid-editorial mt-16 gap-y-10 md:mt-24">
          <div className="col-span-4 md:col-span-10">
            <p className="eyebrow fade-in flex items-center gap-3 text-walnut" style={{ ["--d" as string]: "0.1s" }}>
              <span aria-hidden="true" className="inline-block h-px w-8 bg-current" />
              About {business.name}
            </p>
            <h1 id="about-title" className="display-xl mt-6">
              <span className="rise-line" style={{ ["--i" as string]: 0 }}>
                <span>We make the parts</span>
              </span>
              <span className="rise-line" style={{ ["--i" as string]: 1 }}>
                <span>of a house you</span>
              </span>
              <span className="rise-line" style={{ ["--i" as string]: 2 }}>
                <span className="italic text-walnut">touch every day.</span>
              </span>
            </h1>
          </div>
          <div className="fade-in col-span-4 md:col-span-5 md:col-start-7" style={{ ["--d" as string]: "0.7s" }}>
            <p className="lead">
              Doors you open each morning. Kitchens you work in. Wardrobes, beds and tables that frame ordinary days. We design and make them in wood,
              with care for how they look, how they feel and how long they last.
            </p>
          </div>
        </div>
      </section>

      <div className="shell pb-[var(--section-y)]">
        <div className="grid-editorial">
          <div className="col-span-4 md:col-span-11 md:col-start-2">
            <Plate media="about-workshop" aspect="aspect-[4/5] sm:aspect-[16/9]" sizes="(min-width: 768px) 88vw, 100vw" parallax={0.1} reveal="mask" />
          </div>
        </div>
      </div>

      {/* 2 — Principles */}
      <section aria-labelledby="believe-title" className="section bg-parchment">
        <div className="shell grid-editorial gap-y-14">
          <div className="col-span-4 md:col-span-5">
            <div className="md:sticky md:top-[calc(var(--header-h)+2rem)]">
              <SectionLabel index="01" className="text-walnut">
                What we believe
              </SectionLabel>
              <h2 id="believe-title" className="display-m mt-6" data-reveal="up">
                Four principles, <em className="text-walnut">applied to everything.</em>
              </h2>
              <div className="mt-10 hidden md:block md:w-4/5">
                <Plate media="philosophy-detail" aspect="aspect-[4/5]" sizes="(min-width: 768px) 30vw, 100vw" reveal="mask" />
              </div>
            </div>
          </div>
          <ol className="col-span-4 md:col-span-6 md:col-start-7">
            {PRINCIPLES.map((p, i) => (
              <li key={p.title} className="border-t border-charcoal/15 py-10 first:border-t-0 first:pt-0 md:py-14" data-reveal="up">
                <p className="numeral text-[1.5rem] italic text-walnut">{p.numeral}.</p>
                <h3 className="display-s mt-4">{p.title}</h3>
                <p className="mt-5 max-w-lg text-stone-ink">{p.text}</p>
                {i === 1 && (
                  <Link href="/materials" className="link-line eyebrow mt-6 inline-flex min-h-11 items-center">
                    Read about materials
                  </Link>
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3 — What we make */}
      <section data-tone="dark" aria-labelledby="make-title" className="on-dark section bg-ebony text-ivory">
        <div className="shell">
          <div className="grid-editorial gap-y-6">
            <div className="col-span-4 md:col-span-6">
              <SectionLabel index="02" className="text-bronze-light">
                What we make
              </SectionLabel>
              <h2 id="make-title" className="display-m mt-6" data-reveal="up">
                Six collections, <em className="text-bronze-light">one way of working.</em>
              </h2>
            </div>
            <p className="col-span-4 self-end text-mist md:col-span-4 md:col-start-9" data-reveal="up">
              From the entrance to the bedroom, the same attention to proportion and material runs through every piece.
            </p>
          </div>
          <div className="mt-14 md:mt-20">
            <CollectionIndex tone="dark" />
          </div>
        </div>
      </section>

      {/* 4 — How we work */}
      <section aria-labelledby="work-title" className="section shell">
        <div className="grid-editorial gap-y-12">
          <div className="col-span-4 md:col-span-6">
            <SectionLabel index="03" className="text-walnut">
              How we work
            </SectionLabel>
            <h2 id="work-title" className="display-m mt-6" data-reveal="up">
              A conversation first. <em className="text-walnut">Then the work.</em>
            </h2>
            <p className="mt-8 max-w-md text-stone-ink" data-reveal="up">
              Every commission follows the same six stages. Nothing is cut until the design, the dimensions and the materials have been agreed with you.
            </p>
          </div>
          <div className="col-span-3 col-start-2 md:col-span-3 md:col-start-10">
            <Plate media="about-hands" aspect="aspect-[3/4]" sizes="(min-width: 768px) 22vw, 75vw" reveal="mask" />
          </div>
        </div>
        <ProcessSteps className="mt-16 md:mt-24" />
      </section>

      {/* 5 — Where we are */}
      <section aria-labelledby="where-title" className="section bg-gallery">
        <div className="shell grid-editorial gap-y-12">
          <div className="col-span-4 md:col-span-6">
            <SectionLabel index="04" className="text-walnut">
              Where we are
            </SectionLabel>
            <h2 id="where-title" className="mt-8" data-reveal="up">
              {city ? (
                <>
                  <span className="display-xl block">{city}</span>
                  {business.location.country && <span className="display-s mt-3 block italic text-walnut">{business.location.country}</span>}
                </>
              ) : (
                <span className="display-m block">Find us online</span>
              )}
            </h2>
            <p className="mt-8 max-w-md text-stone-ink" data-reveal="up">
              {place ? `We are based in ${place}. ` : ""}Follow new work on Instagram and Facebook, or send us a message to begin a conversation about
              your own project.
            </p>
            <Link href="/contact" className="link-line eyebrow mt-6 inline-flex min-h-11 items-center gap-2">
              Contact the studio
              <ArrowRight className="size-3.5" strokeWidth={1.25} aria-hidden="true" />
            </Link>
          </div>
          <div className="col-span-4 self-end md:col-span-5 md:col-start-8">
            <SocialLinks />
          </div>
        </div>
      </section>

      <ClosingCta
        index="05"
        eyebrow="Begin"
        heading={
          <>
            Tell us about <em className="text-bronze-light">the room.</em>
          </>
        }
        body="A few photographs, rough measurements and an idea of what you would like are all we need to start."
        request={{ context: "general", path: "/about" }}
        label="Start a conversation"
        secondary={{ href: "/bespoke", label: "The bespoke service" }}
      />
    </>
  );
}
