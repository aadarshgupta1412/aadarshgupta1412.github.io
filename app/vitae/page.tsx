import type { ReactNode } from 'react';
import { Page } from '@/components/Page';
import { TextLink } from '@/components/TextLink';
import {
  AWARDS,
  EDUCATION,
  EXPERIENCE,
  PUBLICATIONS,
  SKILLS,
  TEACHING,
  type AwardItem,
  type ExperienceItem,
  type Publication,
} from '@/content/experience';
import { PROFILE } from '@/content/site';
import type { Link } from '@/content/types';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Experience, papers and awards',
  description:
    'CV of Aadarsh Gupta: founding AI engineer at Neatlogs, previously Thena, Enphase, Pi School and Medtronic. Publications, patent application, awards and teaching at IIT Delhi.',
  path: '/vitae/',
});

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-20">
      <h2 className="mb-8 text-2xl md:text-3xl">{title}</h2>
      {children}
    </section>
  );
}

/** One dated row: the date sits in the margin on wide screens. */
function Row({ when, children }: { when: string; children: ReactNode }) {
  return (
    <li className="grid gap-x-8 gap-y-1 sm:grid-cols-[9.5rem_1fr]">
      <p className="pt-0.5 text-sm text-muted">{when}</p>
      <div>{children}</div>
    </li>
  );
}

function Links({ links = [] }: { links?: Link[] }) {
  if (links.length === 0) return null;
  return (
    <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
      {links.map(({ text, url }) => (
        <li key={url}><TextLink href={url}>{text}</TextLink></li>
      ))}
    </ul>
  );
}

function Job({ job }: { job: ExperienceItem }) {
  return (
    <Row when={job.period}>
      <h3 className="text-xl">
        {job.role}, <TextLink href={job.companyUrl}>{job.company}</TextLink>
      </h3>
      <p className="mt-1.5">{job.summary}</p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] marker:text-marigold">
        {job.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
      </ul>
      <p className="mt-3 text-sm text-muted">{job.tags.join(', ')}</p>
      <Links links={job.links} />
    </Row>
  );
}

function PublicationEntry({ publication }: { publication: Publication }) {
  const { kind, title, authors, venue, year, note, links } = publication;
  return (
    <Row when={kind}>
      <h3 className="text-lg">{title}</h3>
      <p className="mt-1">
        {authors.map((author, index) => (
          <span key={author}>
            {index > 0 && ', '}
            {author.startsWith('Aadarsh') ? <strong className="text-ink">{author}</strong> : author}
          </span>
        ))}
      </p>
      <p className="text-sm text-muted">
        {venue}, {year}
        {note && ` (${note})`}
      </p>
      <Links links={links} />
    </Row>
  );
}

function Award({ award }: { award: AwardItem }) {
  return (
    <Row when={award.year}>
      <span className="font-medium text-ink">
        {award.href ? <TextLink href={award.href}>{award.title}</TextLink> : award.title}
      </span>
      <span className="block text-[15px]">{award.detail}</span>
    </Row>
  );
}

export default function VitaePage() {
  return (
    <Page
      title="Experience"
      intro={
        <>
          The full record, with the technical detail left in. If you’d rather have a file,{' '}
          <TextLink href={PROFILE.cv}>here’s the PDF</TextLink>.
        </>
      }
    >
      <h2 className="sr-only">Jobs</h2>
      <ol className="space-y-14">
        {EXPERIENCE.map((job) => <Job key={job.id} job={job} />)}
      </ol>

      <Section title="Education">
        <ul>
          <Row when={EDUCATION.period}>
            <h3 className="text-xl"><TextLink href={EDUCATION.institutionUrl}>{EDUCATION.institution}</TextLink></h3>
            <p className="mt-1.5">{EDUCATION.degree}, with a minor in {EDUCATION.minor}. GPA {EDUCATION.gpa}.</p>
            <p className="mt-2 text-sm text-muted">{EDUCATION.courses.join(', ')}</p>
          </Row>
        </ul>
      </Section>

      <Section title="Paper and patent">
        <ul className="space-y-8">
          {PUBLICATIONS.map((publication) => <PublicationEntry key={publication.title} publication={publication} />)}
        </ul>
      </Section>

      <Section title="Awards">
        <ul className="space-y-4">
          {AWARDS.map((award) => <Award key={award.title} award={award} />)}
        </ul>
      </Section>

      <Section title="Teaching">
        <ul className="space-y-6">
          {TEACHING.map(({ course, role, with: person, withUrl, period, note }) => (
            <Row key={course} when={period}>
              <h3 className="text-lg">{course}</h3>
              <p>{role}, {withUrl ? <TextLink href={withUrl}>{person}</TextLink> : person}</p>
              <p className="text-[15px]">{note}</p>
            </Row>
          ))}
        </ul>
      </Section>

      <Section title="Tools I use">
        <ul className="space-y-3">
          {Object.entries(SKILLS).map(([group, tools]) => (
            <Row key={group} when={group}>{tools.join(', ')}</Row>
          ))}
        </ul>
      </Section>
    </Page>
  );
}
