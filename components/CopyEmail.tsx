'use client';

import { useEffect, useState } from 'react';
import { track } from '@/lib/analytics';
import { assembleEmail } from '@/lib/email';
import { Icon } from './icons';

const LABELS = { ready: 'Copy address', copied: 'Copied', failed: 'Couldn’t copy' };

/** For everyone whose email link opens an app they never set up. */
export function CopyEmail() {
  const [state, setState] = useState<keyof typeof LABELS>('ready');

  useEffect(() => {
    if (state === 'ready') return;
    const timer = setTimeout(() => setState('ready'), 2500);
    return () => clearTimeout(timer);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(assembleEmail());
      setState('copied');
      track('email_copy');
    } catch {
      setState('failed');
    }
  }

  return (
    <div>
      <button type="button" onClick={copy} className="copy-button">
        <Icon name={state === 'copied' ? 'check' : 'copy'} size={18} />
        {LABELS[state]}
      </button>
      <span role="status" className="sr-only">{state !== 'ready' && LABELS[state]}</span>
    </div>
  );
}
