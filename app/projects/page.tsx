import { Page } from '@/components/Page';
import { ProjectList } from '@/components/ProjectList';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Work: AI agents, sleep EEG and surgical vision',
  description:
    'Projects by Aadarsh Gupta: AI agent observability at Neatlogs, support agents at Thena, sleep staging from EEG at IIT Delhi, and surgical video masking at Medtronic.',
  path: '/projects/',
});

export default function ProjectsPage() {
  return (
    <Page title="Work" intro="Agents, brains, robots and energy hardware. The common thread is a messy signal and someone who needs a straight answer from it.">
      <ProjectList />
    </Page>
  );
}
