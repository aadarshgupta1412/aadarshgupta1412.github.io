'use client';

export const THEME_CHANGE_EVENT = 'themechange';

function toggleTheme() {
  const isDark = document.documentElement.classList.toggle('dark');
  try {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  } catch {
    // Private browsing: the choice just won't be remembered.
  }
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

/** Sun by day, moon by night. CSS picks the icon, so it is right before JavaScript loads. */
export function ThemeToggle({ className = '' }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between day and night"
      className={`grid h-11 w-11 place-items-center rounded-full text-body hover:text-ink ${className}`}
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <g className="dark:hidden">
          <path d="M12 7.6c2.6-.1 4.5 1.9 4.4 4.4 0 2.5-2 4.5-4.5 4.4-2.4 0-4.4-2-4.3-4.5 0-2.4 2-4.3 4.4-4.3Z" />
          <path d="M12 2.5v1.8M12.2 19.6v2M2.6 12.1h1.9M19.5 11.9h2M5.4 5.2l1.2 1.4M17.5 17.3l1.3 1.4M5.3 18.8l1.4-1.3M17.4 6.5l1.4-1.2" />
        </g>
        <path className="hidden dark:block" d="M19.8 14.3A8.2 8.2 0 0 1 9.6 4.2a8.2 8.2 0 1 0 10.2 10.1Z" />
      </svg>
    </button>
  );
}
