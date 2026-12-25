'use client';

import { useEffect, useState } from 'react';

/** Assembled in the browser so the address never appears in the HTML scrapers read. */
export function EmailLink({ className }: { className?: string }) {
  const [address, setAddress] = useState<string>();

  useEffect(() => setAddress(['aadarsh.iitd', 'gmail.com'].join('@')), []);

  if (!address) return <span className={className}>aadarsh.iitd at gmail dot com</span>;
  return (
    <a href={`mailto:${address}`} className={className}>
      {address}
    </a>
  );
}
