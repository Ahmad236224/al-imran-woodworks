/** Generated wood surfaces (scripts/generate-textures.mjs). Kept separate so client components can use them
 * without bundling the full media registry. */
export const TEXTURES = {
  "walnut-leaf": { src: "/textures/walnut-leaf.webp", width: 900, height: 1800 },
  "walnut-wide": { src: "/textures/walnut-wide.webp", width: 2000, height: 1200 },
  "ebony-wide": { src: "/textures/ebony-wide.webp", width: 2000, height: 1200 },
  "teak-panel": { src: "/textures/teak-panel.webp", width: 1200, height: 1500 },
  "oak-panel": { src: "/textures/oak-panel.webp", width: 1200, height: 1500 },
  "walnut-panel": { src: "/textures/walnut-panel.webp", width: 1200, height: 1500 },
  "ebony-panel": { src: "/textures/ebony-panel.webp", width: 1200, height: 1500 },
} as const;

export type TextureId = keyof typeof TEXTURES;
