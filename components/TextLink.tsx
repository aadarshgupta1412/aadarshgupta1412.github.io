import NextLink from 'next/link';
import type { ComponentProps } from 'react';

type Props = Omit<ComponentProps<'a'>, 'href' | 'ref'> & { href: string; plain?: boolean };

/**
 * The one link component. Pages on this site open in place; other sites and the
 * CV open in a new tab. `plain` drops the underline for icons and cards.
 */
export function TextLink({ href, plain = false, className = '', ...rest }: Props) {
  const classes = `${plain ? '' : 'text-link'} ${className}`.trim();
  const staysOnSite = href.startsWith('/') && href.endsWith('/');

  if (staysOnSite) return <NextLink href={href} className={classes} {...rest} />;
  return <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest} />;
}
