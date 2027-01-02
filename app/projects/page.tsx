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
    <Page title="Work" intro="Newest first. Mostly AI agents since 2025. Before that, energy hardware, sleep recordings and a surgical robot.">
      <ProjectList />
    </Page>
  );
}
