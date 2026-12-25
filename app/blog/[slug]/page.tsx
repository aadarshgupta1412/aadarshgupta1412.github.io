import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { JsonLd } from '@/components/JsonLd';
import { NoteBody } from '@/components/NoteBody';
import { Container } from '@/components/Page';
import { TextLink } from '@/components/TextLink';
import { NOTES, readingMinutes } from '@/content/notes';
import { formatMonth } from '@/lib/dates';
import { noteSchema, pageMetadata } from '@/lib/seo';

type Props = { params: { slug: string } };

const findNote = (slug: string) => NOTES.find((note) => note.slug === slug);

export function generateStaticParams() {
  return NOTES.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const note = findNote(params.slug);
  if (!note) return {};
  return pageMetadata({
    title: note.title,
    description: note.excerpt,
    path: `/blog/${note.slug}/`,
    type: 'article',
    publishedTime: note.date,
  });
}

export default function NotePage({ params }: Props) {
  const note = findNote(params.slug);
  if (!note) notFound();

  return (
    <Container width="narrow" className="pt-14 md:pt-24">
      <JsonLd data={noteSchema(note)} />
      <article>
        <h1 className="mb-4 text-4xl md:text-5xl text-balance">{note.title}</h1>
        <p className="mb-10 text-muted">
          <time dateTime={note.date}>{formatMonth(note.date)}</time>
          {note.updated && <>, expanded <time dateTime={note.updated}>{formatMonth(note.updated)}</time></>}
          , {readingMinutes(note)} min read
        </p>
        <NoteBody sections={note.sections} references={note.references} />

        <h2 className="mb-2 mt-14 text-xl">If you want more</h2>
        {note.linksNote && <p className="mb-3">{note.linksNote}</p>}
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {note.links.map(({ text, url }) => (
            <li key={url}><TextLink href={url}>{text}</TextLink></li>
          ))}
        </ul>
      </article>
      <p className="mt-14"><TextLink href="/blog/">All notes</TextLink></p>
    </Container>
  );
}
