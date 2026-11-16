"use client";

import { useState } from "react";
import { PlateView } from "@/components/ui/PlateView";
import type { Asset } from "@/data/assets";

const STEP = 12;

/** Category photo grid: the first dozen photographs, then "Show more" in steps of twelve. */
export function CategoryGallery({ images }: { images: Asset[] }) {
  const [shown, setShown] = useState(STEP);
  const visible = images.slice(0, shown);
  return (
    <>
      <ul className="columns-2 gap-[clamp(0.5rem,0.3rem+0.8vw,1rem)] md:columns-3 lg:columns-4">
        {visible.map((a, i) => (
          <li key={a.src ?? i} className="relative mb-[clamp(0.5rem,0.3rem+0.8vw,1rem)] break-inside-avoid" style={a.width && a.height ? { aspectRatio: `${a.width} / ${a.height}` } : undefined}>
            <PlateView asset={a} fit="cover" fill={Boolean(a.width && a.height)} aspect="aspect-[4/5]" sizes="(min-width: 1024px) 24vw, (min-width: 768px) 32vw, 48vw" />
          </li>
        ))}
      </ul>
      {shown < images.length && (
        <div className="mt-8 flex flex-col items-center gap-2">
          <button type="button" className="btn btn-outline" onClick={() => setShown((n) => Math.min(n + STEP, images.length))}>
            Show more photos
          </button>
          <p className="meta text-graphite">
            Showing {visible.length} of {images.length}
          </p>
        </div>
      )}
    </>
  );
}
