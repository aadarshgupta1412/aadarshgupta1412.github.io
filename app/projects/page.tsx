import { Page } from '@/components/Page';
import { ProjectList } from '@/components/ProjectList';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Work: AI agents, evals, sleep EEG and surgical vision',
  description:
    'Projects by Aadarsh Gupta: AI agent observability, investigation agents and evals at Neatlogs, customer support agents at Thena, and earlier work on sleep EEG and surgical video.',
  path: '/projects/',
});

export default function ProjectsPage() {
  return (
    <Page title="Work" intro="Newest first. These days it’s AI agents, and before that brains, robots and energy hardware. The common thread is a messy signal and someone who needs a straight answer from it.">
      <ProjectList />
    </Page>
  );
}
