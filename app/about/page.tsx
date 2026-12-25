import { Page } from '@/components/Page';
import { TextLink } from '@/components/TextLink';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'About: from brain waves to AI agents',
  description:
    'How Aadarsh Gupta went from electrical engineering and sleep research at IIT Delhi to surgical robots, energy hardware, support agents at Thena and AI agent observability at Neatlogs.',
  path: '/about/',
  type: 'profile',
});

const CHAPTERS = [
  {
    when: '2019–23',
    title: 'Delhi, and a detour into brains',
    text: 'I went to IIT Delhi for electrical engineering and picked up a minor in cognitive and intelligent systems. My thesis ended up being about signals from people rather than circuits: reading sleep stages, lucid dreams and microsleeps from EEG.',
  },
  {
    when: 'Summer 2022',
    title: 'A robot in the operating room',
    text: 'At Medtronic in Hyderabad I worked on HUGO, a surgical robot. I built automatic masking for the live camera feed, which went into a US patent application, and worked on tracking the arms so they don’t collide.',
  },
  {
    when: '2023',
    title: 'Teaching a model to grade other models',
    text: 'As one of ten fellows at Pi School, I built an LLM that reviews chatbot replies the way a person would. “Who checks the AI?” is still the question I work on.',
  },
  {
    when: '2023–24',
    title: 'Closer to the metal',
    text: 'At Enphase I wrote tools that analysed firmware corrections and estimated control parameters for energy systems.',
  },
  {
    when: '2025',
    title: 'Agents, with real customers waiting',
    text: 'I joined Thena and spent the year putting AI agents into customer support: a chat agent, a copilot, an MCP server, and logs that show every action the AI took.',
  },
  {
    when: 'Now',
    title: 'Back to reading signals',
    text: 'At Neatlogs I’m the founding AI engineer. Agents leave long, noisy recordings of what they did, and I build the models and search that make sense of them. It’s not so far from sleep research, with fewer electrodes.',
  },
];

export default function AboutPage() {
  return (
    <Page
      width="narrow"
      title="How I got here"
      intro="Brain waves to AI agents sounds like a big jump. Most of it has been the same job, though: take a long, noisy recording and find the part that matters."
    >
      <ol className="space-y-11">
        {CHAPTERS.map(({ when, title, text }) => (
          <li key={title} className="grid gap-x-8 gap-y-1 sm:grid-cols-[7.5rem_1fr]">
            <p className="font-hand text-lg text-muted">{when}</p>
            <div>
              <h2 className="mb-2 text-2xl">{title}</h2>
              <p className="text-lg">{text}</p>
            </div>
          </li>
        ))}
      </ol>

      <h2 className="mb-3 mt-20 text-2xl">Outside work</h2>
      <p className="text-lg">
        I walk up hills with a camera. <TextLink href="/photography/">The photos</TextLink> are mostly from
        treks in Uttarakhand and Karnataka.
      </p>

      <h2 className="mb-3 mt-12 text-2xl">The formal version</h2>
      <p className="text-lg">
        Dates, papers, awards and teaching are on <TextLink href="/vitae/">the experience page</TextLink>.
      </p>
    </Page>
  );
}
