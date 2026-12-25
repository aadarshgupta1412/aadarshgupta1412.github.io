import { brainWave } from '@/lib/lines';

const draw = (waves: number, height: number, seed: number) =>
  brainWave({ width: 400, baseline: 30, seed, rhythms: [{ share: 1, waves, height }] });

const STAGES = [
  { name: 'awake', path: draw(34, 7, 3) },
  { name: 'dreaming', path: draw(20, 9, 9) },
  { name: 'deep sleep', path: draw(7, 22, 4) },
];

/** Three simplified EEG strips: fast and small when awake, slow and tall in deep sleep. */
export function SleepSketch() {
  return (
    <figure>
      <dl className="space-y-1">
        {STAGES.map(({ name, path }) => (
          <div key={name} className="grid grid-cols-[84px_1fr] items-center gap-3">
            <dt className="font-hand text-ink">{name}</dt>
            <dd>
              <svg viewBox="0 0 400 60" className="w-full fill-none stroke-river" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>
                <path d={path} />
              </svg>
            </dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-2 text-sm text-muted">Sketched, not real recordings. The shapes are about right.</figcaption>
    </figure>
  );
}
