import { gradingAgents } from './grading-agents';
import { maskingTheOr } from './masking-the-or';
import { quietFailures } from './quiet-failures';
import { readingSleep } from './reading-sleep';
import { thenaYear } from './thena-ai-year';
import type { Note } from './types';

/** Newest first. */
export const NOTES: Note[] = [quietFailures, gradingAgents, thenaYear, readingSleep, maskingTheOr];

/** Whole minutes, at a relaxed 220 words a minute. */
export function readingMinutes({ sections }: Note) {
  const text = sections.flatMap(({ paragraphs, list = [] }) => [...paragraphs, ...list]).join(' ');
  return Math.ceil(text.split(/\s+/).length / 220);
}
