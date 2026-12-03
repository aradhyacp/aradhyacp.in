/** biome-ignore-all lint/suspicious/noBitwiseOperators: pixel packing, integer hashing and Bayer indexing are bit operations by nature */

/**
 * Pure helpers for the dithered mountain range in the footer: noise, ridge
 * profiles and an ordered-dither lookup. Adapted from the Ridgeline Dither
 * Footer; only the scene is kept.
 */

const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;

/** Hex → [r, g, b] in 0–255, or null for anything that isn't #rgb / #rrggbb. */
export function hexToRgb(hex: string): [number, number, number] | null {
  const match = HEX.exec(hex.trim());
  if (!match) {
    return null;
  }
  const full =
    match[1].length === 3 ? [...match[1]].map((c) => c + c).join("") : match[1];
  return [
    Number.parseInt(full.slice(0, 2), 16),
    Number.parseInt(full.slice(2, 4), 16),
    Number.parseInt(full.slice(4, 6), 16),
  ];
}

/** [r, g, b] → one opaque pixel for a little-endian Uint32 view of ImageData. */
export function packPixel([r, g, b]: [number, number, number]): number {
  return ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;
}

/** The classic 8×8 Bayer matrix, as thresholds in (0, 1). */
export const BAYER = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36,
  14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41,
  51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23,
  61, 29, 53, 21,
].map((v) => (v + 0.5) / 64);

export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/** Palette index for a tone in [0, 1] across `n` colours at Bayer threshold `b`. */
export function ditherIndex(tone: number, n: number, b: number): number {
  return Math.min(n - 1, Math.floor(clamp(tone, 0, 1) * (n - 1) + b));
}

/** Integer lattice hash → [0, 1). */
export function hash(x: number, y: number, seed: number): number {
  let h =
    Math.imul(x | 0, 374_761_393) +
    Math.imul(y | 0, 668_265_263) +
    Math.imul(seed | 0, 1_442_695_041);
  h = Math.imul(h ^ (h >>> 13), 1_274_126_177);
  h ^= h >>> 16;
  return (h >>> 0) / 4_294_967_296;
}

/** Smooth value noise in [0, 1). */
export function noise(x: number, y: number, seed: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;
  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi, seed);
  const b = hash(xi + 1, yi, seed);
  const c = hash(xi, yi + 1, seed);
  const d = hash(xi + 1, yi + 1, seed);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

/** Fractal value noise, normalised back into [0, 1). */
export function fbm(x: number, y: number, seed: number, octaves: number) {
  let sum = 0;
  let amp = 0.5;
  let norm = 0;
  let px = x;
  let py = y;
  for (let o = 0; o < octaves; o += 1) {
    sum += noise(px, py, seed + o * 31) * amp;
    norm += amp;
    px *= 2.03;
    py *= 2.03;
    amp *= 0.5;
  }
  return norm > 0 ? sum / norm : 0;
}

/** Hermite step from e0 to e1, clamped. */
export function smoothstep(e0: number, e1: number, x: number): number {
  if (e1 === e0) {
    return x < e0 ? 0 : 1;
  }
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

/** Ease-out cubic over a progress that may run outside [0, 1]. */
export function easeOut(t: number): number {
  return 1 - (1 - clamp(t, 0, 1)) ** 3;
}

/**
 * Crest row of ridge `i` of `layers` (0 is the farthest) for every column of
 * a `cols` × `rows` grid, plus `margin` columns either side for parallax.
 * Farther ridges sit higher with more, smaller peaks; nearer ones are lower,
 * broader and taller.
 */
export function ridgeline(
  cols: number,
  rows: number,
  i: number,
  layers: number,
  seed: number,
  margin: number
): Float32Array {
  const k = layers > 1 ? i / (layers - 1) : 1;
  const n = cols + margin * 2;
  const out = new Float32Array(n);
  const base = rows * (0.38 + 0.66 * k ** 1.4);
  const amp = rows * (0.2 + 0.24 * k);
  const freq = 6 - 3.8 * k;
  // Near ridges climb toward both edges, one side more than the other, so
  // the range opens into a valley.
  const flankL = rows * 0.5 * k ** 3 * (0.55 + 0.6 * hash(i, 11, seed));
  const flankR = rows * 0.5 * k ** 3 * (0.55 + 0.6 * hash(i, 13, seed));
  const ceil = rows * 0.17;
  const tilt = (hash(i, 7, seed) - 0.5) * rows * 0.34 * (0.4 + k);
  const s = (seed | 0) * 13 + i * 101;
  for (let x = 0; x < n; x += 1) {
    const u = (x - margin) / cols;
    const r1 = 1 - Math.abs(noise(u * freq + i * 3.7, 0.5, s) * 2 - 1);
    const r2 = 1 - Math.abs(noise(u * freq * 2.3, 3.5, s + 1) * 2 - 1);
    const f = fbm(u * freq * 4.1, 9.5, s + 2, 3);
    const h = r1 * r1 * 0.62 + r2 * 0.24 + f * 0.14;
    const e = Math.min(1.2, Math.abs(u * 2 - 1));
    const flank = u < 0.5 ? flankL : flankR;
    const y =
      base - h * amp + tilt * (u - 0.5) * 2 - flank * e * e * Math.sqrt(e);
    out[x] = y < ceil ? ceil - (ceil - y) * 0.25 : y;
  }
  return out;
}

/** Altitude in metres shown for a crest at `crest` rows down a `rows`-tall range. */
export function elevation(
  crest: number,
  rows: number,
  layer: number,
  layers: number
): number {
  const up = rows > 0 ? 1 - clamp(crest / rows, 0, 1) : 0;
  return Math.round(420 + up * 2600 + (layers - 1 - layer) * 140);
}
