import { SITE, SOCIAL_LINKS } from '@/content/site';
import { ridge } from '@/lib/lines';
import { EmailLink } from './EmailLink';
import { TextLink } from './TextLink';

const closeToEdge = (path: string) => `${path}L1440 200L0 200Z`;

const FAR = closeToEdge(
  ridge({ seed: 11, summits: [[0, 110], [150, 70], [260, 96], [420, 30], [520, 66], [610, 18], [760, 92], [930, 58], [1080, 98], [1250, 50], [1440, 104]] }),
);
const NEAR = closeToEdge(
  ridge({ seed: 23, roughness: 5, summits: [[0, 150], [220, 128], [430, 158], [700, 120], [960, 156], [1190, 116], [1440, 150]] }),
);

/** Lights in the valley, as [x, y]. Only lit at night, like the Kuari photo. */
const VILLAGE = [[1010, 170], [1026, 166], [1044, 172], [1058, 164], [1079, 169], [1092, 162], [1120, 167]];
const STARS = [[90, 24], [300, 14], [505, 8], [720, 28], [860, 10], [1010, 32], [1165, 12], [1340, 26]];

export function Footer() {
  return (
    <footer className="mt-24 md:mt-32">
      <svg viewBox="0 0 1440 200" preserveAspectRatio="xMidYMax slice" className="block h-32 w-full md:h-48" aria-hidden>
        <g className="hidden fill-ink opacity-60 dark:block">
          {STARS.map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.4" />)}
        </g>
        <path d={FAR} className="footer-ridge-far" />
        <path d={NEAR} className="footer-ridge-near" />
        <g className="hidden fill-marigold dark:block">
          {VILLAGE.map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" />)}
        </g>
      </svg>

      <div className="footer-ground">
        <div className="mx-auto flex max-w-[1080px] flex-col gap-x-8 gap-y-4 px-5 pb-10 pt-6 text-sm sm:flex-row sm:flex-wrap sm:justify-between sm:px-8">
          <p>
            {SITE.name}, {new Date().getFullYear()}. Bangalore, mostly.
          </p>
          <p className="sm:order-last sm:w-full">I use Google Analytics to see which pages get read.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><EmailLink className="text-link" /></li>
            {SOCIAL_LINKS.map(({ name, url }) => (
              <li key={name}><TextLink href={url}>{name}</TextLink></li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
