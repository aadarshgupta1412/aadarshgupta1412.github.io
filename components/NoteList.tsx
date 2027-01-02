import { NOTES, readingMinutes } from '@/content/notes';
import { formatMonth } from '@/lib/dates';
import { TextLink } from './TextLink';

type Props = { headingLevel: 'h2' | 'h3'; limit?: number };

export function NoteList({ headingLevel: Heading, limit }: Props) {
  return (
    <ul className="divide-y divide-hairline border-y border-hairline">
      {NOTES.slice(0, limit).map((note) => (
        <li key={note.slug}>
          <TextLink href={`/blog/${note.slug}/`} plain className="group grid gap-x-8 gap-y-1 py-6 sm:grid-cols-[8.5rem_1fr]">
            <p className="pt-1 text-sm text-muted">
              <time dateTime={note.date}>{formatMonth(note.date)}</time>
              <span className="sm:block"><span className="sm:hidden">, </span>{readingMinutes(note)} min read</span>
            </p>
            <div>
              <Heading className="group-link text-xl underline-offset-4 md:text-2xl">{note.title}</Heading>
              <p className="mt-1.5 max-w-[60ch]">{note.excerpt}</p>
            </div>
          </TextLink>
        </li>
      ))}
    </ul>
  );
}
