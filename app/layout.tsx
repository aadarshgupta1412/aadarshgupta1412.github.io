import type { Metadata, Viewport } from 'next';
import { Figtree, Kalam } from 'next/font/google';
import { Analytics } from '@/components/Analytics';
import { TrailBird } from '@/components/bird/TrailBird';
import { Footer } from '@/components/Footer';
import { MobileNav } from '@/components/MobileNav';
import { SideNav } from '@/components/SideNav';
import { ThemeToggle } from '@/components/ThemeToggle';
import { SITE } from '@/content/site';
import './globals.css';
import './bird.css';

const sans = Figtree({ subsets: ['latin'], variable: '--font-sans' });
const hand = Kalam({ subsets: ['latin'], weight: '400', variable: '--font-hand' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  // Proves to Google Search Console that this site is his. Removing it undoes the verification.
  verification: { google: 'zoUNsps3YTDHe4wFebSLvJ2t_vH-0-Ccn1y-MdR5rSg' },
  robots: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f1f4ee' },
    { media: '(prefers-color-scheme: dark)', color: '#111a24' },
  ],
};

/** Runs before first paint so nobody sees the wrong theme flash by. */
const APPLY_SAVED_THEME = `try {
  var saved = localStorage.getItem('theme');
  var dark = saved ? saved === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.classList.toggle('dark', dark);
} catch (e) {}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${hand.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: APPLY_SAVED_THEME }} />
      </head>
      <body>
        <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-surface focus:p-3">
          Skip to content
        </a>
        <MobileNav />
        <SideNav />
        <ThemeToggle className="!fixed right-5 top-6 z-40 !hidden lg:!grid" />
        <TrailBird />
        <div className="grow pt-14 lg:pl-[72px] lg:pr-16 lg:pt-0 xl:pr-[72px]">
          <main id="content">{children}</main>
        </div>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
