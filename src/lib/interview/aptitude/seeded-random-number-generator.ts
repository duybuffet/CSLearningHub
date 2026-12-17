// Seeded RNG (mulberry32) so a test run is reproducible from its seed. Pure and alias-free.
export type Rng = () => number;

export function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Inclusive integer range. */
export const randInt = (rng: Rng, min: number, max: number): number => min + Math.floor(rng() * (max - min + 1));
export const pick = <T>(rng: Rng, items: readonly T[]): T => items[Math.floor(rng() * items.length)];

export function shuffle<T>(rng: Rng, items: readonly T[]): T[] {
  const out = items.slice();
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export const sample = <T>(rng: Rng, items: readonly T[], n: number): T[] => shuffle(rng, items).slice(0, n);

/** Independent seed for question `index` of a test. */
export const subSeed = (seed: number, index: number): number => Math.floor(mulberry32((seed + Math.imul(index + 1, 0x9e3779b1)) >>> 0)() * 4294967296) >>> 0;
