import Image from "next/image";
import { Drawing } from "@/components/art/Drawing";
import type { Asset } from "@/data/assets";
import { TEXTURES, type TextureId } from "@/data/textures";
import { labelPlaceholders } from "@/config/site";
import { cn } from "@/lib/cn";

const LIGHT_SURFACES: TextureId[] = ["oak-panel"];

export interface PlateViewProps {
  asset: Asset;
  /** Tailwind aspect class, e.g. "aspect-[4/5]". Omit when the parent sizes the plate (use `fill`). */
  aspect?: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** Show the illustrative drawing over the surface while the photograph is pending. */
  drawing?: boolean;
  /** Drawing scale within the plate. */
  drawingClassName?: string;
  /** Hide the "photograph pending" label even when labelling is on (e.g. tiny thumbnails). */
  hideLabel?: boolean;
  /** Zoom the media on parent `.group` hover. */
  zoom?: boolean;
  /** Fill the parent (parent must be positioned). */
  fill?: boolean;
  /** Override the asset's own fit: "cover" fills the frame (banners), "contain" shows the whole photo. */
  fit?: "cover" | "contain";
  /** data-reveal hook for the motion system. */
  reveal?: "mask" | "fade" | "up";
}

/**
 * Renders a resolved asset. Client components use this directly (it does not import the media registry);
 * server components use <Plate>, which resolves a registry id first.
 * Every image on the site goes through Plate / PlateView.
 * - original/stock media → optimised next/image.
 * - placeholder → generated wood surface + illustrative drawing + discreet label.
 * - generated → surface only, labelled as a generated material study.
 */
export function PlateView({
  asset,
  aspect,
  sizes,
  priority,
  className,
  drawing = true,
  drawingClassName,
  hideLabel,
  zoom,
  fill,
  reveal,
  fit,
}: PlateViewProps) {
  const contain = (fit ?? asset.fit) === "contain";
  const hasPhoto = (asset.status === "original" || asset.status === "stock") && asset.src;
  const surface = TEXTURES[asset.surface];
  const lightSurface = LIGHT_SURFACES.includes(asset.surface);
  const showDrawing = !hasPhoto && drawing && asset.drawing;
  const label =
    asset.status === "placeholder"
      ? "Photograph to come"
      : asset.status === "generated"
        ? "Generated material study"
        : asset.status === "stock" && asset.representative
          ? "Representative image"
          : null;

  return (
    <figure
      className={cn("plate", fill ? "absolute inset-0" : aspect, zoom && "plate-zoom", className)}
      data-asset-status={asset.status}
      data-reveal={reveal}
      role={hasPhoto ? undefined : "img"}
      aria-label={hasPhoto ? undefined : `${asset.alt}${asset.status === "placeholder" ? " (illustration; photograph pending)" : ""}`}
    >
      <div className="plate-media absolute inset-0">
        <div className="absolute inset-0">
        {hasPhoto && contain ? (
          <>
            {/* the same photo, blurred, fills the frame so the whole picture can sit on top uncropped */}
            <Image src={asset.src!} alt="" aria-hidden="true" fill sizes="64px" loading="lazy" className="scale-110 object-cover opacity-70 blur-2xl" />
            <Image
              src={asset.src!}
              alt={asset.alt}
              fill
              sizes={sizes}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : undefined}
              className="object-contain"
            />
          </>
        ) : hasPhoto ? (
          <Image
            src={asset.src!}
            alt={asset.alt}
            fill
            sizes={sizes}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : undefined}
            className="object-cover"
            style={asset.focus ? { objectPosition: asset.focus } : undefined}
          />
        ) : (
          <>
            <Image src={surface.src} alt="" fill sizes={sizes} loading={priority ? "eager" : "lazy"} className="object-cover" aria-hidden="true" />
            {/* raking light + vignette, so flat textures read as lit material */}
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background: lightSurface
                  ? "radial-gradient(120% 90% at 18% 10%, rgba(255,250,240,.35), transparent 55%), linear-gradient(180deg, transparent 55%, rgba(60,40,25,.18))"
                  : "radial-gradient(110% 85% at 15% 8%, rgba(255,226,180,.16), transparent 55%), linear-gradient(180deg, rgba(0,0,0,.05), rgba(10,6,4,.42))",
              }}
            />
          </>
        )}
        </div>
      </div>

      {showDrawing && (
        <div aria-hidden="true" className={cn("absolute inset-0 flex items-center justify-center p-[12%]", lightSurface ? "text-ink/70" : "text-blush/80")}>
          <Drawing kind={asset.drawing!} className={cn("h-full w-full", drawingClassName)} />
        </div>
      )}

      {label && labelPlaceholders && !hideLabel && (
        <figcaption
          className={cn(
            "index pointer-events-none absolute bottom-3 left-3 right-3 flex items-center gap-2 uppercase",
            hasPhoto ? "right-auto bg-ink/55 px-2 py-1 text-bone/90 backdrop-blur-sm" : lightSurface ? "text-ink/75" : "text-bone/80",
          )}
        >
          <span aria-hidden="true" className="inline-block h-px w-4 bg-current" />
          {label}
        </figcaption>
      )}
    </figure>
  );
}
