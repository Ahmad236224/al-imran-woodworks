import { resolveMedia, type MediaRef } from "@/data/assets";
import { PlateView, type PlateViewProps } from "./PlateView";

/** Server-side entry point: resolves a registry id (or inline asset) and renders it. See PlateView. */
export function Plate({ media, ...rest }: Omit<PlateViewProps, "asset"> & { media: MediaRef }) {
  return <PlateView asset={resolveMedia(media)} {...rest} />;
}
