import type { MetadataRoute } from 'next';
import { NOTES } from '@/content/notes';
import { NAV_ITEMS, SITE } from '@/content/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['/', ...NAV_ITEMS.map((item) => item.href)].map((path) => ({ url: SITE.url + path }));
  const notes = NOTES.map(({ slug, date }) => ({ url: `${SITE.url}/blog/${slug}/`, lastModified: date }));

  return [...pages, ...notes];
}
