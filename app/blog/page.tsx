import { NoteList } from '@/components/NoteList';
import { Page } from '@/components/Page';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Notes on AI agents, LLM evaluation and sleep EEG',
  description: 'Notes by Aadarsh Gupta on debugging AI agents, LLM evaluation, shipping support agents, sleep EEG and surgical video, with references.',
  path: '/blog/',
});

export default function NotesPage() {
  return (
    <Page title="Notes" intro="What I’ve worked on, explained without assuming you work on it too. Sources are at the end of each one.">
      <NoteList headingLevel="h2" />
    </Page>
  );
}
