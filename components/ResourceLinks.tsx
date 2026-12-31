import type { Link } from '@/content/types';
import { Icon, type IconName } from './icons';
import { TextLink } from './TextLink';

/** Tells people what a link opens before they click it. */
function iconFor(url: string): IconName {
  if (url.startsWith('/')) return 'note';
  if (/\.pdf$|drive\.google\.com|ieeexplore\.ieee\.org/.test(url)) return 'document';
  if (url.startsWith('https://github.com/')) return 'github';
  return 'website';
}

/** The code, papers and posts that go with a project, job or note. */
export function ResourceLinks({ links = [] }: { links?: Link[] }) {
  if (links.length === 0) return null;
  return (
    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
      {links.map(({ text, url }) => (
        <li key={url} className="flex items-center gap-1.5 text-river">
          <Icon name={iconFor(url)} size={16} />
          <TextLink href={url}>{text}</TextLink>
        </li>
      ))}
    </ul>
  );
}
