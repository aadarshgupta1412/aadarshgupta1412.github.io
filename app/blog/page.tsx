import { NoteList } from '@/components/NoteList';
import { Page } from '@/components/Page';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Notes on AI agents, sleep EEG and surgical vision',
  description: 'Short notes by Aadarsh Gupta on shipping AI agents, reading sleep from EEG, and masking surgical video.',
  path: '/blog/',
});

export default function NotesPage() {
  return (
    <Page title="Notes" intro="Short ones, written after the work was done.">
      <NoteList headingLevel="h2" />
    </Page>
  );
}
