import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Philosophy } from "@/components/home/Philosophy";
import { CollectionsIndex } from "@/components/home/CollectionsIndex";
import { Entrances, type EntranceStep } from "@/components/home/Entrances";
import { BespokeLiving, FeaturedDesigns, FinalCta, MaterialsDetail, Process } from "@/components/home/Sections";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SelectedProjects } from "@/components/home/SelectedProjects";
import { getProjects } from "@/lib/content";
import { getCategories, getFeaturedProducts, getProductsByCategory } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/seo";
import { seoDefaults } from "@/config/site";

export const metadata: Metadata = pageMetadata({
  title: seoDefaults.defaultTitle,
  absoluteTitle: true,
  description: seoDefaults.description,
  path: "/",
});

const ENTRANCES: EntranceStep[] = [
  {
    kicker: "Main & double entrances",
    title: "Statement pairs",
    body: "Tall double leaves proportioned to the façade, with grooves, panels or relief and pull hardware sized to the door.",
    href: "/collections/doors?sub=entrance",
    media: "entrance-double",
  },
  {
    kicker: "Geometric pattern doors",
    title: "Precise rhythm",
    body: "Relief and groove work set out so the pattern lands evenly on the leaf and aligns across a pair.",
    href: "/collections/doors?sub=geometric",
    media: "entrance-geometric",
  },
  {
    kicker: "Carved doors",
    title: "Depth and shadow",
    body: "Traditional carved leaves whose ornament changes with the light through the day.",
    href: "/collections/doors?sub=carved",
    media: "entrance-carved",
  },
  {
    kicker: "Panel doors",
    title: "Timeless proportion",
    body: "Framed-and-panelled doors that suit period interiors and long corridors of new doors alike.",
    href: "/collections/doors?sub=panel",
    media: "entrance-panel",
  },
  {
    kicker: "Interior doors",
    title: "Everyday openings",
    body: "MDF, fiber, melamine, laminate and PVC doors for interiors — including the DM fiber range, listed by model number: DM-713, DM-721, DM-773 and DM-776.",
    href: "/collections/doors",
    media: "entrance-fiber",
  },
];

export default function HomePage() {
  const categories = getCategories();
  const rows = categories.map((c) => ({
    slug: c.slug,
    letter: c.letter,
    name: c.name,
    headline: c.headline,
    subcategories: c.subcategories.map((s) => s.name),
    count: getProductsByCategory(c.slug).length,
    hero: c.hero,
  }));
  const featured = getFeaturedProducts().sort((a, b) => Number(Boolean(b.modelNumber)) - Number(Boolean(a.modelNumber)));

  return (
    <>
      <Hero />
      <Philosophy />

      <section aria-labelledby="collections-title" className="section bg-gallery">
        <div className="shell">
          <div className="grid-editorial mb-14 gap-y-6">
            <div className="col-span-4 md:col-span-7" data-reveal="up">
              <SectionLabel index="03" className="text-walnut">
                Discover Our Collections
              </SectionLabel>
              <h2 id="collections-title" className="display-l mt-8">
                Six disciplines, <em className="text-walnut">one hand.</em>
              </h2>
            </div>
            <p className="col-span-4 self-end text-stone-ink md:col-span-4 md:col-start-9" data-reveal="fade">
              From architectural entrances to the joinery inside every room. Choose a collection to see the designs and the ways each can be made for you.
            </p>
          </div>
          <CollectionsIndex rows={rows} />
        </div>
      </section>

      <Entrances steps={ENTRANCES} />
      <BespokeLiving />
      <FeaturedDesigns products={featured} />
      <MaterialsDetail />
      <SelectedProjects projects={getProjects().slice(0, 3)} />
      <Process />
      <FinalCta />
    </>
  );
}
