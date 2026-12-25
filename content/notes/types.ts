import type { Link } from '../types';

export type Reference = { title: string; source: string; url: string };

export type NoteSection = {
  heading?: string;
  /** "[2]" in the text becomes a link to the second reference. */
  paragraphs: string[];
  list?: string[];
};

export type Note = {
  slug: string;
  title: string;
  /** ISO dates. */
  date: string;
  updated?: string;
  excerpt: string;
  tags: string[];
  sections: NoteSection[];
  references: Reference[];
  links: Link[];
  linksNote?: string;
};
