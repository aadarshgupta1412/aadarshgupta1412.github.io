'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { THEME_CHANGE_EVENT } from '../ThemeToggle';
import { BirdArt, type Tool } from './BirdArt';
import { useTrailPosition } from './useTrailPosition';

const NAP_AFTER_MS = 25_000;
const CAPTION_MS = 3_200;
const SPELL_MS = 1_300;

/** What the bird unpacks and says, by page. Home sections use the same keys via data-bird. */
const STOPS: Record<string, { tool: Tool; lines: string[] }> = {
  home: { tool: 'map', lines: ['Oh, hello.', 'He takes the photos. I carry the bag.', 'I pack something different for every page.'] },
  projects: { tool: 'magnifier', lines: ['Following the evidence.', 'It’s always the step before the error.'] },
  about: { tool: 'map', lines: ['How did we get here?', 'Delhi first, then south.'] },
  vitae: { tool: 'map', lines: ['The long version.', 'There’s a PDF, if you’re in a hurry.'] },
  blog: { tool: 'book', lines: ['Just one more page.', 'I checked the references. Mostly for crumbs.'] },
  photography: { tool: 'camera', lines: ['Nice light.', 'The goat walked in by itself.'] },
  contact: { tool: 'letter', lines: ['I can carry a letter.', 'He does read these.'] },
};

const WOKEN = 'I was awake. Check the EEG.';

/** A small companion that walks the page with you, naps if you stop, and wakes when you're back. */
export function TrailBird() {
  const pathname = usePathname();
  const page = pathname.split('/')[1] || 'home';
  const trail = useRef<HTMLDivElement>(null);
  const section = useTrailPosition(trail, pathname);
  const stop = STOPS[page === 'home' ? section : page] ?? STOPS.home;

  const [asleep, setAsleep] = useState(false);
  const [casting, setCasting] = useState(false);
  const [caption, setCaption] = useState('');
  const pokes = useRef(0);

  useEffect(() => {
    let nap: number;
    const stayAwake = () => {
      setAsleep(false);
      window.clearTimeout(nap);
      nap = window.setTimeout(() => setAsleep(true), NAP_AFTER_MS);
    };
    // Clicks are left out so a poke can still catch the bird sleeping.
    const signs = ['scroll', 'keydown', 'pointermove'] as const;
    stayAwake();
    signs.forEach((sign) => window.addEventListener(sign, stayAwake, { passive: true }));
    return () => {
      window.clearTimeout(nap);
      signs.forEach((sign) => window.removeEventListener(sign, stayAwake));
    };
  }, []);

  useEffect(() => {
    let done: number;
    const cast = () => {
      window.clearTimeout(done);
      setCasting(true);
      done = window.setTimeout(() => setCasting(false), SPELL_MS);
    };
    window.addEventListener(THEME_CHANGE_EVENT, cast);
    return () => {
      window.clearTimeout(done);
      window.removeEventListener(THEME_CHANGE_EVENT, cast);
    };
  }, []);

  useEffect(() => {
    if (!caption) return;
    const quiet = window.setTimeout(() => setCaption(''), CAPTION_MS);
    return () => window.clearTimeout(quiet);
  }, [caption]);

  useEffect(() => setCaption(''), [pathname]);

  function poke() {
    setCaption(asleep ? WOKEN : stop.lines[pokes.current++ % stop.lines.length]);
    setAsleep(false);
  }

  return (
    <div ref={trail} className="trail">
      <div className="trail-walker">
        <button
          type="button"
          onClick={poke}
          aria-label="Say hello to the bird"
          className="bird"
          data-asleep={asleep || undefined}
          data-casting={casting || undefined}
        >
          <BirdArt tool={stop.tool} />
        </button>
        <span role="status" className="bird-caption" data-visible={caption !== '' || undefined}>
          {caption}
        </span>
      </div>
    </div>
  );
}
