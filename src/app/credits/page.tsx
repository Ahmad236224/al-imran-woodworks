import Image from "next/image";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { STOCK_PHOTOS } from "@/data/stock-photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Photography credits",
  description: "Credits and licences for the representative photography used on the Al-Imran Wood Works website.",
  path: "/credits",
});

/**
 * Attribution for every licensed stock photograph (required for CC BY / CC BY-SA images,
 * recorded for all). These photographs are representative and are not Al-Imran projects.
 */
export default function CreditsPage() {
  const photos = Object.values(STOCK_PHOTOS).sort((a, b) => a.subject.localeCompare(b.subject, "en-GB"));
  return (
    <section aria-labelledby="credits-title" className="shell pb-[var(--section-y-tight)] pt-[calc(var(--header-h)+1rem)]">
      <Breadcrumbs items={[{ label: "Photography credits", href: "/credits" }]} />
      <h1 id="credits-title" className="display-l mt-8">
        Photography credits
      </h1>
      <p className="mt-5 max-w-xl text-[0.9375rem] text-graphite">
        Until project photographs are approved, the site uses licensed photography to represent each collection. These images are not Al-Imran Wood Works projects.
      </p>
      <ul className="mt-10 grid gap-x-6 gap-y-px border-t border-ink/15 md:grid-cols-2">
        {photos.map((p) => (
          <li key={p.src} className="grid grid-cols-[4rem_1fr] gap-4 border-b border-ink/15 py-4">
            <div className="relative aspect-square overflow-hidden bg-sand">
              <Image src={p.src} alt="" fill sizes="64px" className="object-cover" />
            </div>
            <div className="min-w-0 text-[0.875rem]">
              <p className="font-medium">{p.subject}</p>
              <p className="meta text-graphite">
                {p.creator ? (
                  p.creatorUrl ? (
                    <a href={p.creatorUrl} target="_blank" rel="noopener noreferrer" className="link-line">
                      {p.creator}
                    </a>
                  ) : (
                    p.creator
                  )
                ) : (
                  "Unknown creator"
                )}
                {" · "}
                <a href={p.sourceUrl} target="_blank" rel="noopener noreferrer" className="link-line">
                  Source
                </a>
                {" · "}
                <a href={p.licenseUrl} target="_blank" rel="noopener noreferrer" className="link-line">
                  {p.license}
                </a>
                {"modified" in p && p.modified ? ` · ${p.modified}` : ""}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
