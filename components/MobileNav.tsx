'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { NAV_ITEMS, PROFILE, SITE } from '@/content/site';
import { TextLink } from './TextLink';
import { ThemeToggle } from './ThemeToggle';

/** True for a section and everything under it, e.g. /blog/ and /blog/reading-sleep/. */
export function isCurrentPage(pathname: string, href: string) {
  return `${pathname}/`.startsWith(href);
}

/** Top bar and full-screen menu for phones and tablets. */
export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [open]);

  return (
    <header className="lg:hidden">
      <div className="fixed inset-x-0 top-0 z-50 flex h-14 items-center justify-between border-b border-hairline bg-paper pl-5 pr-2">
        <TextLink href="/" plain className="font-display text-lg font-bold tracking-tight text-ink">
          {SITE.name}
        </TextLink>
        <div className="flex items-center">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid h-11 w-11 place-items-center text-ink"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d={open ? 'M6 6 18 18M18 6 6 18' : 'M3 7.5h18M3 16.5h18'} />
            </svg>
          </button>
        </div>
      </div>

      <nav id="mobile-menu" aria-label="Main" hidden={!open} className="fixed inset-0 z-40 overflow-y-auto bg-paper px-5 pt-24">
        <ul className="space-y-1">
          {NAV_ITEMS.map(({ label, href }) => (
            <li key={href}>
              <TextLink
                href={href}
                plain
                aria-current={isCurrentPage(pathname, href) ? 'page' : undefined}
                className="nav-link block py-2 font-display text-3xl font-bold"
              >
                {label}
              </TextLink>
            </li>
          ))}
          <li className="pt-6">
            <TextLink href={PROFILE.cv}>Download my CV (PDF)</TextLink>
          </li>
        </ul>
      </nav>
    </header>
  );
}
