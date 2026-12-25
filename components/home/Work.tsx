import type { ReactNode } from 'react';
import { TextLink } from '../TextLink';
import { LatencySketch } from './LatencySketch';
import { SleepSketch } from './SleepSketch';
import { SpotTheMistake } from './SpotTheMistake';

type Problem = { question: string; answer: string };

const NEATLOGS: Problem[] = [
  {
    question: 'Which runs deserve a look?',
    answer: 'Nobody can read them all. Quick rules catch things like leaked card numbers, and models I fine-tuned pick up on behaviour, like a user getting frustrated.',
  },
  {
    question: 'Has this happened before?',
    answer: 'Search that understands meaning and exact words together, so “the agent gave up” finds runs where nobody used that phrase.',
  },
  {
    question: 'Why did it happen?',
    answer: 'Agents that read the failed run, look through the code, and come back with a fix for a person to review.',
  },
  {
    question: 'Is it getting better?',
    answer: 'Evaluations graded by code, a model or another agent. Each verdict points to the step it’s based on.',
  },
];

const THENA: Problem[] = [
  {
    question: 'Does it know who’s asking?',
    answer: '“It’s broken again” means nothing without history. The agent remembers the customer and looks things up before it answers.',
  },
  {
    question: 'What if two agents grab one ticket?',
    answer: 'Doing the same thing twice has to be harmless, and the run with older information has to step aside.',
  },
];

function Chapter({ title, aside, problems = [], children }: { title: string; aside: ReactNode; problems?: Problem[]; children: ReactNode }) {
  return (
    <article>
      <div className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
        <div className="space-y-4 text-lg">
          <h3 className="text-2xl sm:text-3xl text-balance">{title}</h3>
          {children}
        </div>
        {aside}
      </div>
      {problems.length > 0 && (
        <dl className="mt-10 grid gap-x-16 gap-y-7 sm:grid-cols-2 md:mt-12">
          {problems.map(({ question, answer }) => (
            <div key={question}>
              <dt className="mb-1 text-lg font-bold text-ink">{question}</dt>
              <dd>{answer}</dd>
            </div>
          ))}
        </dl>
      )}
    </article>
  );
}

export function Work() {
  return (
    <div className="space-y-24 md:space-y-32">
      <Chapter title="Now, at Neatlogs: where did the agent go wrong?" aside={<SpotTheMistake />} problems={NEATLOGS}>
        <p>
          When an AI agent fails, it often doesn’t crash. It misreads one thing, carries on confidently, and tells you it
          all went well.
        </p>
        <p>
          As the founding AI engineer, I build what catches that, from training the models to running them. It comes down
          to the four questions below.
        </p>
        <p><TextLink href="/blog/quiet-failures/">How I find the step that broke</TextLink></p>
      </Chapter>

      <Chapter title="Before that, at Thena: will it hold up with real customers?" aside={<LatencySketch />} problems={THENA}>
        <p>
          I spent 2025 putting agents into customer support, where someone is waiting on the other end. I built the chat
          agent in the first three months, then the copilot, and the logs that show what the AI did.
        </p>
        <p><TextLink href="/blog/thena-ai-year/">Why the model was the easy part</TextLink></p>
      </Chapter>

      <Chapter title="Where it started: is this person asleep?" aside={<SleepSketch />}>
        <p>
          My thesis at IIT Delhi was about reading brain waves, and the states that don’t fit the usual labels: lucid
          dreams, and microsleeps that last seconds.
        </p>
        <p><TextLink href="/blog/reading-sleep/">Read about the thesis</TextLink></p>
      </Chapter>

      <p className="text-lg">
        There’s more, including surgical robots. <TextLink href="/projects/">See all my work</TextLink>
      </p>
    </div>
  );
}
