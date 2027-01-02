import type { ReactNode } from 'react';
import { TextLink } from '../TextLink';
import { LatencySketch } from './LatencySketch';
import { SleepSketch } from './SleepSketch';
import { SpotTheMistake } from './SpotTheMistake';

type Problem = { question: string; answer: string };

const NEATLOGS: Problem[] = [
  {
    question: 'Which runs are worth opening?',
    answer: 'A simple rule can catch a leaked card number. It can’t catch a user losing patience, so for that I fine-tuned LLaMA on about 16,000 examples.',
  },
  {
    question: 'Has this happened before?',
    answer: 'I run two searches and merge them. An order number needs the exact words. “The agent gave up” needs the meaning, because nobody writes that in a log.',
  },
  {
    question: 'Why did it happen?',
    answer: 'Another agent reads the failed run, opens the code and suggests a change. A person decides whether to take it.',
  },
  {
    question: 'Did the fix help?',
    answer: 'Runs get scored by code, by a model or by another agent, and each score says which step it’s based on.',
  },
];

const THENA: Problem[] = [
  {
    question: '“It’s broken again.” What is?',
    answer: 'Depends who’s asking. The agent remembers the account and what happened before, and reads the docs before it answers.',
  },
  {
    question: 'What if two agents take one ticket?',
    answer: 'A customer corrects themselves two seconds later and now there are two runs. The older one has to give way, and doing anything twice has to be harmless.',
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
      <Chapter title="Neatlogs: which step broke it?" aside={<SpotTheMistake />} problems={NEATLOGS}>
        <p>
          Agents don’t usually fail by crashing. One misreads a message, does the wrong thing quite competently, and
          reports back that it’s done. There’s a small one here for you to try.
        </p>
        <p>
          At work I build the software that does this for real runs. I train the models, write the service around them
          and keep it running.
        </p>
        <p><TextLink href="/blog/quiet-failures/">How I find the step that broke</TextLink></p>
      </Chapter>

      <Chapter title="Thena: agents with customers waiting" aside={<LatencySketch />} problems={THENA}>
        <p>
          The chat agent took my first three months there. After it came a copilot, and then a log on every ticket, so
          people could see what the AI had done and what it had tried to do.
        </p>
        <p><TextLink href="/blog/thena-ai-year/">More about that year</TextLink></p>
      </Chapter>

      <Chapter title="IIT Delhi: is this person asleep?" aside={<SleepSketch />}>
        <p>
          My thesis was about two awkward cases: people who know they’re dreaming, and people who nod off for a few
          seconds while looking perfectly awake.
        </p>
        <p><TextLink href="/blog/reading-sleep/">Read about the thesis</TextLink></p>
      </Chapter>

      <p className="text-lg">
        The rest, surgical robot included, is on <TextLink href="/projects/">the work page</TextLink>.
      </p>
    </div>
  );
}
