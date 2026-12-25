import { useEffect, useState, type RefObject } from 'react';

const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));

/**
 * Writes scroll progress and gaze to CSS variables on the trail, and returns the
 * home section being read. Input is batched into one update per frame.
 */
export function useTrailPosition(trail: RefObject<HTMLElement>, pathname: string) {
  const [section, setSection] = useState('home');

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-bird]'));
    let pointer: PointerEvent | undefined;
    let frame = 0;

    function update() {
      frame = 0;
      const element = trail.current;
      if (!element) return;

      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      element.style.setProperty('--progress', progress.toFixed(3));

      if (pointer) {
        const bird = element.querySelector('.bird')!.getBoundingClientRect();
        element.style.setProperty('--gaze-x', `${clamp((pointer.clientX - bird.left) / 160, 2)}px`);
        element.style.setProperty('--gaze-y', `${clamp((pointer.clientY - bird.top) / 160, 1.5)}px`);
      }

      const passed = sections.filter((item) => item.getBoundingClientRect().top < window.innerHeight / 2);
      setSection(passed.at(-1)?.dataset.bird ?? 'home');
    }

    function schedule() {
      frame ||= requestAnimationFrame(update);
    }

    function follow(event: PointerEvent) {
      if (event.pointerType !== 'mouse') return;
      pointer = event;
      schedule();
    }

    schedule();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('pointermove', follow, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('pointermove', follow);
    };
  }, [trail, pathname]);

  return section;
}
