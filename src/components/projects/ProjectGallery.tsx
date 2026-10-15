import { Plate } from "@/components/ui/Plate";
import type { MediaRef } from "@/data/assets";
import { cn } from "@/lib/cn";

/**
 * Project gallery with a varied, repeating composition:
 * wide plate → asymmetric pair → centred landscape → (repeat).
 */
const SLOTS = [
  { cls: "col-span-4 md:col-span-12", aspect: "aspect-[4/5] sm:aspect-[16/9]", sizes: "(min-width: 1440px) 1340px, 100vw" },
  { cls: "col-span-4 md:col-span-5", aspect: "aspect-[4/5]", sizes: "(min-width: 768px) 40vw, 100vw" },
  { cls: "col-span-4 md:col-span-6 md:col-start-7 md:mt-[18%]", aspect: "aspect-[3/2]", sizes: "(min-width: 768px) 48vw, 100vw" },
  { cls: "col-span-4 md:col-span-8 md:col-start-3", aspect: "aspect-[3/2]", sizes: "(min-width: 768px) 64vw, 100vw" },
] as const;

export function ProjectGallery({ media }: { media: MediaRef[] }) {
  return (
    <div className="grid-editorial gap-y-[clamp(2.5rem,1.5rem+4vw,6rem)]">
      {media.map((m, i) => {
        const s = SLOTS[i % SLOTS.length] ?? SLOTS[0];
        return (
          <div key={i} className={cn(s.cls)}>
            <Plate media={m} aspect={s.aspect} sizes={s.sizes} reveal="mask" />
          </div>
        );
      })}
    </div>
  );
}
