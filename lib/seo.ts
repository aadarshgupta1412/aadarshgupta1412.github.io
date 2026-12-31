import type { Metadata } from 'next';
import type { Note } from '@/content/notes/types';
import { EDUCATION } from '@/content/experience';
import { PROFILE, SITE, SOCIAL_LINKS } from '@/content/site';

const SHARE_IMAGE = {
  url: '/og.jpg',
  width: 1200,
  height: 630,
  alt: 'Aadarsh Gupta. I read squiggly lines for a living.',
};

type PageMeta = {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'profile' | 'article';
  publishedTime?: string;
};

/** Title, description, canonical URL and share cards for one page. */
export function pageMetadata({ title, description, path, type = 'website', publishedTime }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE.name,
      locale: 'en_IN',
      images: [SHARE_IMAGE],
      ...(type === 'article' ? { type, publishedTime, authors: [SITE.url] } : { type }),
    },
    twitter: { card: 'summary_large_image', title, description, images: [SHARE_IMAGE] },
  };
}

const PERSON_ID = `${SITE.url}/#person`;

/** Tells search engines who this site is about and which profiles are his. */
export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: `${SITE.url}/`,
  name: SITE.title,
  mainEntity: {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: SITE.name,
    url: `${SITE.url}/`,
    image: `${SITE.url}${PROFILE.portrait}`,
    description: SITE.description,
    jobTitle: PROFILE.role,
    worksFor: { '@type': 'Organization', name: PROFILE.company, url: PROFILE.companyUrl },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: EDUCATION.institution,
      url: EDUCATION.institutionUrl,
    },
    address: { '@type': 'PostalAddress', addressLocality: 'Bangalore', addressCountry: 'IN' },
    knowsAbout: [
      'AI agents',
      'AI agent observability',
      'LLM evaluation',
      'Machine learning',
      'Computer vision',
      'Sleep EEG',
      'Computational neuroscience',
    ],
    sameAs: SOCIAL_LINKS.filter((link) => link.icon !== 'document').map((link) => link.url),
  },
};

export function noteSchema(note: Note) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: note.title,
    description: note.excerpt,
    datePublished: note.date,
    dateModified: note.updated ?? note.date,
    keywords: note.tags,
    citation: note.references.map(({ title, url }) => ({ '@type': 'CreativeWork', name: title, url })),
    url: `${SITE.url}/blog/${note.slug}/`,
    image: `${SITE.url}${SHARE_IMAGE.url}`,
    author: { '@type': 'Person', '@id': PERSON_ID, name: SITE.name, url: `${SITE.url}/` },
  };
}
