import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // NEXT_DIST_DIR lets a production build run alongside `next dev` without clobbering `.next`.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1536, 1920],
  },
  poweredByHeader: false,
  // Routes retired in the 2026 redesign (nine collections; sample projects removed).
  async redirects() {
    const to = (source: string, destination: string) => ({ source, destination, permanent: true });
    return [
      to("/collections/kitchens", "/collections/kitchen-cabinets"),
      to("/collections/bedroom", "/collections/beds"),
      to("/collections/living", "/collections"),
      to("/collections/interiors", "/collections"),
      to("/products/melamine-door", "/collections/doors"),
      to("/products/laminated-door", "/collections/doors"),
      to("/products/tv-cabinet-media-wall", "/products/lcd-cabinet"),
      to("/products/custom-furniture-commission", "/collections"),
      to("/products/decorative-wall-installation", "/collections"),
      to("/products/interior-woodwork", "/collections"),
      to("/projects/:slug", "/projects"),
      // The menu calls the catalogue "Products"; its index lives at /collections.
      { source: "/products", destination: "/collections", permanent: false },
    ];
  },
};

export default nextConfig;
