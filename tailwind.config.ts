import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./components/**/*.tsx', './app/**/*.tsx'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        paper: 'var(--paper)',
        surface: 'var(--surface)',
        ink: 'var(--ink)',
        body: 'var(--body)',
        muted: 'var(--muted)',
        river: 'var(--river)',
        marigold: 'var(--marigold)',
        hairline: 'var(--hairline)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        hand: ['var(--font-hand)', 'cursive'],
      },
    },
  },
};

export default config;
