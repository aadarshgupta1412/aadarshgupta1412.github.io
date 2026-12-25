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
    when: 'Now',
    title: 'Reading what AI agents did',
    text: [
      'At Neatlogs I’m the founding AI engineer. Agents leave long, noisy recordings of everything they did, and I build what makes sense of them: models that flag a run going wrong, search that finds others like it, and agents that work out why and suggest a fix.',
      'Being the founding engineer means I follow a problem all the way. That covers training a model, designing how a judge shows its evidence, and moving the service it runs on.',
    ],
  },
  {
    when: '2025',
    title: 'Agents, with real customers waiting',
    text: [
      'I joined Thena and spent the year putting AI agents into customer support: a chat agent with memory, a copilot, an MCP server, and logs that show every action the AI took.',
      'Chat latency came down 85% along the way. The harder part was making agents safe to leave alone with a customer’s ticket, especially when two of them reached for the same one.',
    ],
  },
  {
    when: '2023–24',
    title: 'Closer to the metal',
    text: ['At Enphase I wrote tools that analysed firmware corrections and estimated control parameters for energy systems.'],
  },
  {
    when: '2023',
    title: 'Teaching a model to grade other models',
    text: ['As one of ten fellows at Pi School, I worked on an LLM that reviews chatbot replies the way a person would. “Who checks the AI?” is still the question I work on.'],
  },
  {
    when: 'Summer 2022',
    title: 'A robot in the operating room',
    text: ['At Medtronic in Hyderabad I worked on keeping people in the room private when a surgical camera is filming, which went into a US patent application, and on tracking a surgical robot’s arms so they don’t collide.'],
  },
  {
    when: '2019–23',
    title: 'Delhi, and a detour into brains',
    text: ['I went to IIT Delhi for electrical engineering and picked up a minor in cognitive and intelligent systems. My thesis ended up being about signals from people rather than circuits: sleep, lucid dreams and microsleeps.'],
  },
];

export default function AboutPage() {
  return (
    <Page
      width="narrow"
      title="How I got here"
      intro="Brain waves to AI agents sounds like a big jump. Most of it has been the same job, though: take a long, noisy recording and find the part that matters. Here’s the trail, newest first."
    >
      <ol className="space-y-11">
        {CHAPTERS.map(({ when, title, text }) => (
          <li key={title} className="grid gap-x-8 gap-y-1 sm:grid-cols-[7.5rem_1fr]">
            <p className="font-hand text-lg text-muted">{when}</p>
            <div>
              <h2 className="mb-2 text-2xl">{title}</h2>
              <div className="space-y-4 text-lg">{text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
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
