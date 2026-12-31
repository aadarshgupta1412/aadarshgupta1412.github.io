declare global {
  interface Window {
    /** Only defined on the live site, see components/Analytics.tsx. */
    gtag?: (command: 'event', name: string) => void;
  }
}

/** Things worth knowing that Google Analytics doesn't already record by itself. */
export function track(event: 'email_click' | 'email_copy' | 'puzzle_solved') {
  window.gtag?.('event', event);
}
