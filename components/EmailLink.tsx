'use client';

import { useEffect, useState, type ComponentProps } from 'react';
import { track } from '@/lib/analytics';
import { assembleEmail } from '@/lib/email';

/** Shows the address unless given something else to show. Leads to the contact page until the address is ready. */
export function EmailLink({ children, ...rest }: Omit<ComponentProps<'a'>, 'href' | 'onClick'>) {
  const [address, setAddress] = useState<string>();

  useEffect(() => setAddress(assembleEmail()), []);

  return (
    <a href={address ? `mailto:${address}` : '/contact/'} onClick={() => track('email_click')} {...rest}>
      {children ?? address ?? 'aadarsh.iitd at gmail dot com'}
    </a>
  );
}
