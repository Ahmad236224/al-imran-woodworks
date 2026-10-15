/**
 * Generates the procedural material textures in public/textures/.
 *
 * These are NOT photographs. They are deterministic, computer-generated wood-grain
 * studies used as art-directed surfaces until approved Al-Imran photography exists.
 * They are listed as "generated" in src/data/assets.ts and docs/ASSET-MANIFEST.md.
 *
 * Run: node scripts/generate-textures.mjs
 */
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public", "textures");
mkdirSync(out, { recursive: true });

// --- deterministic value noise --------------------------------------------
function mulberry32(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeNoise(seed) {
  const rand = mulberry32(seed);
  const size = 512;
  const perm = new Uint16Array(size * 2);
  const vals = new Float32Array(size);
  for (let i = 0; i < size; i++) {
    perm[i] = i;
    vals[i] = rand();
  }
  for (let i = size - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [perm[i], perm[j]] = [perm[j], perm[i]];
  }
  for (let i = 0; i < size; i++) perm[i + size] = perm[i];
  const smooth = (t) => t * t * (3 - 2 * t);
  const lattice = (x, y) => vals[perm[(perm[x & 511] + y) & 1023] & 511];
  const noise = (x, y) => {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = smooth(x - xi);
    const yf = smooth(y - yi);
    const a = lattice(xi, yi);
    const b = lattice(xi + 1, yi);
    const c = lattice(xi, yi + 1);
    const d = lattice(xi + 1, yi + 1);
    return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
  };
  return (x, y, octaves = 4) => {
    let sum = 0;
    let amp = 0.5;
    let freq = 1;
    let norm = 0;
    for (let o = 0; o < octaves; o++) {
      sum += noise(x * freq, y * freq) * amp;
      norm += amp;
      amp *= 0.5;
      freq *= 2.03;
    }
    return sum / norm;
  };
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lerp = (a, b, t) => a + (b - a) * t;
function ramp(stops, t) {
  t = Math.min(1, Math.max(0, t));
  for (let i = 0; i < stops.length - 1; i++) {
    const [p0, c0] = stops[i];
    const [p1, c1] = stops[i + 1];
    if (t <= p1) {
      const k = (t - p0) / (p1 - p0);
      return [lerp(c0[0], c1[0], k), lerp(c0[1], c1[1], k), lerp(c0[2], c1[2], k)];
    }
  }
  return stops[stops.length - 1][1];
}

/**
 * Wood grain: warped growth rings running along the Y axis (vertical grain, as on a door
 * leaf), with fine pore streaks. `horizontal` rotates the field for landscape panels.
 */
async function wood({ name, width, height, seed, palette, ringScale, warp, pores, contrast = 1, horizontal = false, quality = 78 }) {
  const fbm = makeNoise(seed);
  const fine = makeNoise(seed + 101);
  const streak = makeNoise(seed + 202);
  const stops = palette.map(([p, c]) => [p, hex(c)]);
  const buf = Buffer.alloc(width * height * 3);
  for (let py = 0; py < height; py++) {
    for (let px = 0; px < width; px++) {
      // u runs across the grain, v along it.
      const u = horizontal ? py : px;
      const v = horizontal ? px : py;
      // gentle, long-wavelength drift keeps the grain straight and architectural
      const w = fbm(u * 0.0011, v * 0.00028, 4) * warp + fbm(u * 0.004, v * 0.0009, 3) * warp * 0.18;
      const spacing = 0.75 + fbm(u * 0.0007 + 9, 3.1, 2) * 0.6;
      const ring = (u * ringScale * spacing + w) % 1;
      // thin latewood line plus a softer secondary ring at a different period
      const late = Math.pow(Math.abs(Math.sin(ring * Math.PI)), 18);
      const ring2 = (u * ringScale * 2.7 + w * 1.4) % 1;
      const late2 = Math.pow(Math.abs(Math.sin(ring2 * Math.PI)), 10);
      // pores: very fine, long streaks along the grain
      const pore = fine(u * 1.4, v * 0.008, 2);
      const longStreak = streak(u * 0.22, v * 0.0016, 3);
      // board-to-board tonal variation and soft chatoyance across the leaf
      const tone = fbm(u * 0.0006 + 40, v * 0.00025, 3);
      const sheen = Math.sin(u * 0.004 + fbm(u * 0.001, v * 0.001, 2) * 3) * 0.04;
      let t = 0.44 + (tone - 0.5) * 0.55 + sheen
        - late * 0.2 * contrast - late2 * 0.06 * contrast
        - (pore - 0.5) * pores - (longStreak - 0.5) * pores * 0.9;
      t = Math.min(1, Math.max(0, t));
      const [r, g, b] = ramp(stops, t);
      const i = (py * width + px) * 3;
      buf[i] = r;
      buf[i + 1] = g;
      buf[i + 2] = b;
    }
  }
  await sharp(buf, { raw: { width, height, channels: 3 } })
    .webp({ quality, effort: 6 })
    .toFile(join(out, `${name}.webp`));
  console.log("wrote", name);
}

const WALNUT = [
  [0, "#2a1b12"],
  [0.35, "#4a3122"],
  [0.65, "#6b4a33"],
  [1, "#8a6345"],
];
const EBONY = [
  [0, "#120d0a"],
  [0.4, "#1f1712"],
  [0.75, "#2c211a"],
  [1, "#3a2c22"],
];
const TEAK = [
  [0, "#5a3a1f"],
  [0.4, "#8a5d34"],
  [0.75, "#a87a4b"],
  [1, "#c19563"],
];
const OAK = [
  [0, "#9c8160"],
  [0.4, "#bca17c"],
  [0.75, "#d3bc98"],
  [1, "#e2d0b1"],
];

const jobs = [
  // hero door leaves (vertical grain)
  { name: "walnut-leaf", width: 900, height: 1800, seed: 7, palette: WALNUT, ringScale: 0.018, warp: 4.1, pores: 0.18 },
  // large surfaces
  { name: "walnut-wide", width: 2000, height: 1200, seed: 11, palette: WALNUT, ringScale: 0.012, warp: 5.4, pores: 0.16, horizontal: true },
  { name: "ebony-wide", width: 2000, height: 1200, seed: 23, palette: EBONY, ringScale: 0.01, warp: 6.3, pores: 0.12, contrast: 0.8, horizontal: true },
  { name: "teak-panel", width: 1200, height: 1500, seed: 31, palette: TEAK, ringScale: 0.016, warp: 4.5, pores: 0.2 },
  { name: "oak-panel", width: 1200, height: 1500, seed: 43, palette: OAK, ringScale: 0.022, warp: 3.6, pores: 0.22 },
  { name: "walnut-panel", width: 1200, height: 1500, seed: 59, palette: WALNUT, ringScale: 0.02, warp: 4.5, pores: 0.2 },
  { name: "ebony-panel", width: 1200, height: 1500, seed: 67, palette: EBONY, ringScale: 0.014, warp: 5, pores: 0.14, contrast: 0.8 },
];

for (const job of jobs) await wood(job);
