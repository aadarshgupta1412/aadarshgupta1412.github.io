'use client';

import { useRef, useState } from 'react';
import { PROJECTS, TOPICS, type Project, type Topic } from '@/content/projects';
import { Icon } from './icons';
import { PencilFilters, ProjectSketch } from './ProjectSketch';
import { ResourceLinks } from './ResourceLinks';

const TOPIC_NAMES = Object.keys(TOPICS) as Topic[];

function ProjectEntry({ project, onPickTopic }: { project: Project; onPickTopic: (topic: Topic) => void }) {
  const { id, title, where, period, blurb, topic, tags, links } = project;

  return (
    <article>
      <ProjectSketch id={id} />
      <h2 className="mt-5 text-2xl text-balance">{title}</h2>
      <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
        <button type="button" onClick={() => onPickTopic(topic)} aria-label={`${topic}: show all`} className="topic-tag">
          <Icon name={TOPICS[topic].icon} size={14} />
          {topic}
        </button>
        <span>{where}, {period}</span>
      </div>
      <p className="mt-3">{blurb}</p>
      <p className="mt-3 text-sm text-muted">{tags.join(', ')}</p>
      <ResourceLinks links={links} />
    </article>
  );
}

export function ProjectList() {
  const [picked, setPicked] = useState<Topic>();
  const top = useRef<HTMLDivElement>(null);
  const shown = PROJECTS.filter(({ topic }) => !picked || topic === picked);

  function pickFromProject(topic: Topic) {
    setPicked(topic);
    top.current?.scrollIntoView();
  }

  return (
    <>
      <PencilFilters />
      <div ref={top} role="group" aria-label="Filter by topic" className="flex scroll-mt-24 flex-wrap gap-2">
        {[undefined, ...TOPIC_NAMES].map((topic) => (
          <button
            key={topic ?? 'all'}
            type="button"
            aria-pressed={picked === topic}
            onClick={() => setPicked(topic)}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-hairline px-4 text-[15px] hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
          >
            {topic && <Icon name={TOPICS[topic].icon} size={16} />}
            {topic ?? 'Everything'}
          </button>
        ))}
      </div>

      <p role="status" className="mb-12 mt-5 text-lg empty:mt-0">
        {picked && <><strong className="text-ink">{picked}.</strong> {TOPICS[picked].about}</>}
      </p>

      <div className="grid gap-x-16 gap-y-14 lg:grid-cols-2">
        {shown.map((project) => <ProjectEntry key={project.id} project={project} onPickTopic={pickFromProject} />)}
      </div>
    </>
  );
}
