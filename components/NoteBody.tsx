import type { Note } from '@/content/notes/types';
import { TextLink } from './TextLink';

/** Turns "[2]" into a link to the second reference. */
function Cited({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[\d+\])/).map((part, index) => {
        const number = part.match(/^\[(\d+)\]$/)?.[1];
        if (!number) return part;
        return (
          <a key={index} href={`#ref-${number}`} className="text-link text-[0.85em]" aria-label={`Reference ${number}`}>
            {part}
          </a>
        );
      })}
    </>
  );
}

export function NoteBody({ sections, references }: Pick<Note, 'sections' | 'references'>) {
  return (
    <>
      {sections.map(({ heading, paragraphs, list }, index) => (
        <section key={heading ?? index} className="mt-11 first:mt-0">
          {heading && <h2 className="mb-3 text-2xl">{heading}</h2>}
          <div className="space-y-5 text-lg leading-[1.7]">
            {paragraphs.map((paragraph) => <p key={paragraph}><Cited text={paragraph} /></p>)}
            {list && (
              <ul className="list-disc space-y-3 pl-5 marker:text-marigold">
                {list.map((item) => <li key={item}><Cited text={item} /></li>)}
              </ul>
            )}
          </div>
        </section>
      ))}

      <h2 className="mb-3 mt-14 text-xl">References</h2>
      <ol className="list-decimal space-y-2 pl-6 marker:text-muted">
        {references.map(({ title, source, url }, index) => (
          <li key={url} id={`ref-${index + 1}`} className="scroll-mt-24 pl-1 target:bg-surface">
            <TextLink href={url}>{title}</TextLink>. {source}.
          </li>
        ))}
      </ol>
    </>
  );
}
