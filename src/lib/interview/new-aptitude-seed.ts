// Fresh seed for a new puzzle or test. Kept out of the pure aptitude/ modules so they stay free of Math.random.
export const newSeed = (): number => Math.floor(Math.random() * 4294967296) >>> 0;
