'use client';

import { usePathname } from 'next/navigation';
import { NAV_ITEMS, SOCIAL_LINKS } from '@/content/site';
import { isCurrentPage } from '@/lib/navigation';
import { EmailLink } from './EmailLink';
import { Icon } from './icons';
import { TextLink } from './TextLink';

/** Desktop navigation, written up the left margin. */
export function SideNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="fixed inset-y-0 left-0 z-40 hidden w-[72px] flex-col items-center justify-between py-7 lg:flex">
      <TextLink href="/" plain aria-label="Aadarsh Gupta, home" className="text-ink hover:text-river">
        <svg width="28" height="30" viewBox="0 0 28 30" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M3 27 13.6 3 25 27M7 19.4l14-.6" />
        </svg>
      </TextLink>

      <ul className="flex rotate-180 flex-row-reverse gap-1 [writing-mode:vertical-rl]">
        {NAV_ITEMS.map(({ label, href }) => (
          <li key={href}>
            <TextLink href={href} plain aria-current={isCurrentPage(pathname, href) ? 'page' : undefined} className="nav-link">
              {label}
            </TextLink>
          </li>
        ))}
      </ul>

      <ul className="flex flex-col">
        <li>
          <EmailLink aria-label="Email" className="side-icon">
            <Icon name="email" size={18} />
          </EmailLink>
        </li>
        {SOCIAL_LINKS.map(({ name, url, icon }) => (
          <li key={name}>
            <TextLink href={url} plain aria-label={name} className="side-icon">
              <Icon name={icon} size={18} />
            </TextLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
