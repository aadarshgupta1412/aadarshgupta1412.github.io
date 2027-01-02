import type { CSSProperties } from 'react';
import { brainWave, ridge } from '@/lib/lines';
import { TextLink } from '../TextLink';

const WIDTH = 400;
const BASELINE = 100;

const SLEEP = brainWave({
  width: WIDTH,
  baseline: BASELINE,
  seed: 7,
  rhythms: [
    { share: 0.3, waves: 13, height: 9 },
    { share: 0.2, waves: 9, height: 24 },
    { share: 0.5, waves: 4, height: 36 },
  ],
});

/** Steps of one run: each plateau is a tool call, and the tall one is the mistake. */
const AGENT =
  'M0 100L34 100Q37 100 37 97L38 73Q38 70 41 70L92 71Q95 71 95 74L96 86Q96 89 99 89L148 88Q151 88 151 85L152 53Q152 50 155 50L196 51Q199 51 199 48L201 25Q201 22 204 22L226 22Q229 22 229 25L231 67Q231 70 234 70L288 69Q291 69 291 72L292 84Q292 87 295 87L342 86Q345 86 345 89L346 97Q346 100 349 100L400 100';

const MOUNTAINS = ridge({
  seed: 5,
  summits: [[0, 100], [58, 78], [92, 86], [150, 38], [172, 50], [208, 12], [252, 62], [284, 48], [330, 84], [400, 100]],
});

const STRETCHES = [
  { path: AGENT, label: 'an AI agent making a mistake', href: '/blog/quiet-failures/', mistake: true },
  { path: SLEEP, label: 'someone falling asleep', href: '/blog/reading-sleep/' },
  { path: MOUNTAINS, label: 'a ridge, no meaning whatsoever', href: '/photography/' },
];

/** The three things Aadarsh reads, drawn as one continuous line. */
export function OneLine() {
  return (
    <ul className="mx-auto mt-12 grid max-w-[1240px] md:mt-16 md:grid-cols-3">
      {STRETCHES.map(({ path, label, href, mistake }, index) => (
        <li key={href}>
          <TextLink href={href} plain className="stretch group">
            <svg viewBox={`0 0 ${WIDTH} 152`} aria-hidden>
              <path d={path} pathLength={1} className="stretch-line" style={{ '--order': index } as CSSProperties} />
              {mistake && (
                <path
                  d="M216 4c-20-3-34 9-31 23 3 13 20 19 36 15 15-4 24-17 17-28-6-9-20-12-33-8"
                  pathLength={1}
                  className="stretch-circle"
                />
              )}
            </svg>
            <span className="stretch-label">{label}</span>
          </TextLink>
        </li>
      ))}
    </ul>
  );
}
