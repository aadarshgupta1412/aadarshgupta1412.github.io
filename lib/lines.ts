/**
 * Generates the hand-drawn lines used across the site. Everything is seeded, so
 * a line looks the same on every build, and it runs at build time only.
 */

type Point = [x: number, y: number];

function seededRandom(seed: number) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

function toPath(points: Point[]) {
  return 'M' + points.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join('L');
}

export type Rhythm = {
  /** Share of the line this rhythm covers; shares should add up to 1. */
  share: number;
  /** Full waves across its share. */
  waves: number;
  /** Height of each wave, in px. */
  height: number;
};

type WaveOptions = { width: number; baseline: number; rhythms: Rhythm[]; seed: number; step?: number };

/** An EEG-like wave that moves through several rhythms and ends on its baseline. */
export function brainWave({ width, baseline, rhythms, seed, step = 2.5 }: WaveOptions) {
  const random = seededRandom(seed);
  const points: Point[] = [[0, baseline]];
  let start = 0;

  for (const { share, waves, height } of rhythms) {
    const span = share * width;
    for (let x = step; x < span; x += step) {
      const progress = x / span;
      const swell = 0.45 + 0.55 * Math.sin(progress * Math.PI);
      const wave = Math.sin(progress * waves * 2 * Math.PI);
      const jitter = (random() - 0.5) * 0.7;
      points.push([start + x, baseline - (wave + jitter) * height * swell]);
    }
    start += span;
  }

  points.push([width, baseline]);
  return toPath(points);
}

/** Connects a few summits with rough, rocky slopes. */
export function ridge({ summits, seed, roughness = 7 }: { summits: Point[]; seed: number; roughness?: number }) {
  const random = seededRandom(seed);
  const points: Point[] = [summits[0]];

  for (let i = 1; i < summits.length; i++) {
    const [fromX, fromY] = summits[i - 1];
    const [toX, toY] = summits[i];
    const steps = Math.max(2, Math.round((toX - fromX) / 9));
    for (let s = 1; s < steps; s++) {
      const t = s / steps;
      points.push([fromX + (toX - fromX) * t, fromY + (toY - fromY) * t + (random() - 0.5) * roughness]);
    }
    points.push([toX, toY]);
  }

  return toPath(points);
}
