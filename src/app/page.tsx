import type { Metadata } from "next";
import { HomeHero } from "@/components/home/HomeHero";
import { AboutChapter, ContactChapter, DetailsChapter, DoorsChapter, FurnitureChapter, KitchensChapter, TwoWorlds, WardrobesChapter, type DoorFrame } from "@/components/home/HomeSections";
import { getCategory, categoryHref } from "@/lib/catalogue";
import { pageMetadata } from "@/lib/seo";
import { seoDefaults } from "@/config/site";
import type { AssetId } from "@/data/assets";

export const metadata: Metadata = pageMetadata({
  title: seoDefaults.defaultTitle,
  absoluteTitle: true,
  description: seoDefaults.description,
  path: "/",
});

/** One photograph per door style, in the order they appear in the doors chapter. */
const DOOR_FRAMES: Record<string, AssetId> = {
  "double-entrance": "door-double-carved",
  carved: "door-carved",
  geometric: "door-geometric",
  traditional: "door-heritage",
  modern: "door-double",
  panel: "door-panel",
  flush: "door-flush",
  decorative: "door-lotus",
};

const FURNITURE: { slug: string; media: AssetId }[] = [
  { slug: "beds", media: "bed-hero" },
  { slug: "sofas", media: "sofa-modern-2" },
  { slug: "dewan", media: "dewan-hero" },
  { slug: "study-tables", media: "study-hero" },
  { slug: "tables", media: "table-hero" },
  { slug: "lcd-cabinets", media: "lcd-hero" },
];

export default function HomePage() {
  const doors = getCategory("doors")!;
  const frames: DoorFrame[] = Object.entries(DOOR_FRAMES).flatMap(([slug, media]) => {
    const style = doors.styles?.find((s) => s.slug === slug);
    return style ? [{ style, media }] : [];
  });
  const tiles = FURNITURE.flatMap(({ slug, media }) => {
    const c = getCategory(slug);
    return c ? [{ name: c.name, href: categoryHref(c.slug), index: c.index, media }] : [];
  });

  return (
    <>
      <HomeHero landscape="door-hero" portrait="door-hero-portrait" />
      <TwoWorlds modern="sofa-modern" traditional="sofa-traditional" />
      <DoorsChapter frames={frames} types={doors.subcategories} />
      <KitchensChapter media="kitchen-hero" />
      <WardrobesChapter images={["wardrobe-hero", "wardrobe-dressing", "wardrobe-2", "wardrobe-4"]} />
      <FurnitureChapter tiles={tiles} />
      <DetailsChapter
        details={[
          { label: "(Grain)", media: "grain-macro" },
          { label: "(Carving)", media: "detail-carving" },
          { label: "(Joinery)", media: "craft-joinery" },
          { label: "(Finishing)", media: "detail-finishing" },
          { label: "(Hardware)", media: "door-handle" },
        ]}
      />
      <AboutChapter media="about-workshop" />
      <ContactChapter media="contact-door" />
    </>
  );
}
