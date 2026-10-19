import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Plate } from "@/components/ui/Plate";
import type { MediaRef } from "@/data/assets";
import { cn } from "@/lib/cn";

export interface CategoryTile {
  slug: string;
  name: string;
  href: string;
  media: MediaRef;
}

/**
 * The product categories as large photographs with a clear name: one tap to any category.
 * "large": 2 columns on phones, 3 from tablets. "compact": a denser strip for the foot of category pages.
 */
export function CategoryTiles({
  tiles,
  variant = "large",
  headingLevel = "h3",
  priorityCount = 0,
}: {
  tiles: CategoryTile[];
  variant?: "large" | "compact";
  headingLevel?: "h2" | "h3";
  /** Number of leading tiles to load eagerly (above the fold). */
  priorityCount?: number;
}) {
  const Heading = headingLevel;
  const large = variant === "large";
  return (
    <ul
      className={cn(
        "grid grid-cols-2",
        large
          ? "gap-x-[clamp(0.75rem,0.4rem+1.4vw,1.5rem)] gap-y-[clamp(1.5rem,1rem+1.6vw,2.75rem)] md:grid-cols-3"
          : "gap-x-[clamp(0.75rem,0.4rem+1.4vw,1.25rem)] gap-y-6 sm:grid-cols-4",
      )}
    >
      {tiles.map((t, i) => (
        // Phones show two columns; the first tile spans both so nine tiles end on a full row.
        <li key={t.slug} className={cn(large && i === 0 && "max-md:col-span-2")}>
          <Link href={t.href} className="group block">
            <Plate
              media={t.media}
              aspect={large ? (i === 0 ? "aspect-[4/3] md:aspect-[4/5]" : "aspect-[4/5]") : "aspect-[4/3]"}
              sizes={large ? (i === 0 ? "(min-width: 768px) 32vw, 100vw" : "(min-width: 768px) 32vw, 48vw") : "(min-width: 640px) 24vw, 48vw"}
              zoom
              hideLabel
              priority={i < priorityCount}
            />
            <div className="mt-3 flex items-center justify-between gap-3">
              <Heading
                className={cn(
                  "font-semibold uppercase leading-tight tracking-[-0.03em]",
                  large ? "text-[clamp(1.05rem,0.85rem+0.9vw,1.75rem)]" : "text-[0.9375rem]",
                )}
              >
                <span className="link-reveal">{t.name}</span>
              </Heading>
              <ArrowRight className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.25} aria-hidden="true" />
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
