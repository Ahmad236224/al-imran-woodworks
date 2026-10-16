import { Plate } from "@/components/ui/Plate";
import type { MediaRef } from "@/data/assets";
import { cn } from "@/lib/cn";

/**
 * Asymmetric editorial gallery on the 12-column grid. Each category starts the pattern at a
 * different point (`offset`), so no two collection pages share the same composition.
 */
const CELLS = [
  { cls: "md:col-span-7", aspect: "aspect-[4/5]", sizes: "(min-width: 768px) 58vw, 100vw" },
  { cls: "md:col-span-4 md:col-start-9 md:self-end", aspect: "aspect-[3/4]", sizes: "(min-width: 768px) 33vw, 75vw" },
  { cls: "md:col-span-5 md:col-start-2", aspect: "aspect-square", sizes: "(min-width: 768px) 42vw, 75vw" },
  { cls: "md:col-span-6 md:col-start-7 md:mt-[18%]", aspect: "aspect-[3/2]", sizes: "(min-width: 768px) 50vw, 100vw" },
  { cls: "md:col-span-4 md:col-start-1", aspect: "aspect-[3/4]", sizes: "(min-width: 768px) 33vw, 75vw" },
  { cls: "md:col-span-7 md:col-start-6", aspect: "aspect-[16/10]", sizes: "(min-width: 768px) 58vw, 100vw" },
];

export function CategoryGallery({ images, offset = 0, label }: { images: MediaRef[]; offset?: number; label: string }) {
  if (!images.length) return null;
  return (
    <ul aria-label={label} className="grid-editorial gap-y-[clamp(1rem,0.6rem+1.6vw,2rem)]">
      {images.map((m, i) => {
        const cell = CELLS[(i + offset) % CELLS.length]!;
        return (
          <li key={i} className={cn("col-span-4", i % 2 === 1 && "max-md:col-span-3 max-md:col-start-2", cell.cls)}>
            <Plate media={m} aspect={cell.aspect} sizes={cell.sizes} reveal="mask" />
          </li>
        );
      })}
    </ul>
  );
}
