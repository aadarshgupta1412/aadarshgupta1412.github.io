import type { ReactNode } from 'react';
import { TextLink } from '../TextLink';
import { LatencySketch } from './LatencySketch';
import { SleepSketch } from './SleepSketch';
import { SpotTheMistake } from './SpotTheMistake';

function Question({ title, children, aside }: { title: string; children: ReactNode; aside: ReactNode }) {
  return (
    <article className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
      <div className="space-y-4">
        <h3 className="text-2xl sm:text-3xl text-balance">{title}</h3>
        {children}
      </div>
      {aside}
    </article>
  );
}

export function Work() {
  return (
    <div className="space-y-20 md:space-y-28">
      <Question title="Where did the agent go wrong?" aside={<SpotTheMistake />}>
        <p>
          When an AI agent fails, it often doesn’t crash. It misreads one thing, carries on confidently, and tells you
          it all went well. At Neatlogs I build what catches that: models that flag suspicious steps, search across every run, and agents
          that point to the evidence so a person can check.
        </p>
        <p>
          <TextLink href="/projects/">See the rest of my work</TextLink>
        </p>
      </Question>

      <Question title="Will it hold up with real customers?" aside={<LatencySketch />}>
        <p>
          I spent 2025 at Thena putting agents into customer support, where people are waiting and two agents may
          reach for the same ticket at once. I built the chat agent, the copilot, and the logs that show what the AI
          did.
        </p>
        <p>
          <TextLink href="/blog/thena-ai-year/">What that year taught me</TextLink>
        </p>
      </Question>

      <Question title="Is this person asleep?" aside={<SleepSketch />}>
        <p>
          It sounds easy until you look at the recording. My thesis taught models to read a night of brain, eye and
          muscle signals, including the odd cases: lucid dreams, and microsleeps that last seconds.
        </p>
        <p>
          <TextLink href="/blog/reading-sleep/">Read about the thesis</TextLink>
        </p>
      </Question>
    </div>
  );
}
