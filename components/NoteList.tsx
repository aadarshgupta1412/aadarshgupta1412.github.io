import { NOTES } from '@/content/notes';
import { formatMonth } from '@/lib/dates';
import { TextLink } from './TextLink';

export function NoteList({ headingLevel: Heading }: { headingLevel: 'h2' | 'h3' }) {
  return (
    <ul className="divide-y divide-hairline border-y border-hairline">
      {NOTES.map(({ slug, date, title, excerpt }) => (
        <li key={slug}>
          <TextLink href={`/blog/${slug}/`} plain className="group grid gap-x-8 gap-y-1 py-6 sm:grid-cols-[8.5rem_1fr]">
            <time dateTime={date} className="pt-1 text-sm text-muted">{formatMonth(date)}</time>
            <div>
              <Heading className="group-link text-xl underline-offset-4 md:text-2xl">{title}</Heading>
              <p className="mt-1.5 max-w-[60ch]">{excerpt}</p>
            </div>
          </TextLink>
        </li>
      ))}
    </ul>
  );
}
