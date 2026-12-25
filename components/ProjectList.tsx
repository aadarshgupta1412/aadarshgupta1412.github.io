'use client';

import { useState } from 'react';
import { PROJECT_CATEGORIES, PROJECTS, type Project, type ProjectCategory } from '@/content/projects';
import { ProjectSketch } from './ProjectSketch';
import { TextLink } from './TextLink';

function ProjectEntry({ project }: { project: Project }) {
  return (
    <article className="grid gap-4 sm:grid-cols-[88px_1fr] sm:gap-7">
      <ProjectSketch id={project.id} />
      <div>
        <h2 className="text-2xl text-balance">{project.title}</h2>
        <p className="mt-1.5 text-sm text-muted">{project.where}, {project.period}</p>
        <p className="mt-3">{project.blurb}</p>
        <p className="mt-3 text-sm text-muted">{project.tags.join(', ')}</p>
        {project.links.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
            {project.links.map(({ text, url }) => (
              <li key={url}><TextLink href={url}>{text}</TextLink></li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

export function ProjectList() {
  const [category, setCategory] = useState<ProjectCategory>();
  const shown = PROJECTS.filter((project) => !category || project.category === category);

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-12 flex flex-wrap gap-2">
        {[undefined, ...PROJECT_CATEGORIES].map((option) => (
          <button
            key={option ?? 'all'}
            type="button"
            aria-pressed={category === option}
            onClick={() => setCategory(option)}
            className="min-h-10 rounded-full border border-hairline px-4 text-[15px] hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
          >
            {option ?? 'Everything'}
          </button>
        ))}
      </div>
      <div className="grid gap-x-16 gap-y-14 lg:grid-cols-2">
        {shown.map((project) => <ProjectEntry key={project.id} project={project} />)}
      </div>
    </>
  );
}
