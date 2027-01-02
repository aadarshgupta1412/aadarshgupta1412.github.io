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
      'I’m the founding AI engineer at Neatlogs. An agent leaves a long record of every call it makes, and I build the models that flag a bad one, the search that finds others like it, and lately agents that read a failed run and suggest the fix.',
      'So far that has meant everything from fine-tuning LLaMA on A100s to moving the whole service from App Runner to ECS Fargate.',
    ],
  },
  {
    when: '2025',
    title: 'Support agents at Thena',
    text: [
      'I started with a chat agent that remembers who it’s talking to. Then a copilot, a log of everything the AI did, and a server that lets you ask Claude about your tickets.',
      'By the end of the year, chat replies came back 85% faster. The part that took the most care was two agents reaching for the same ticket, each sure it was right.',
    ],
  },
  {
    when: '2023–24',
    title: 'Firmware and curve fitting',
    text: ['A year and a half at Enphase Energy, writing Python to analyse firmware corrections and estimate control parameters. I also built a test framework that cut the run time by 20%.'],
  },
  {
    when: 'Spring 2023',
    title: 'A chatbot that reviewed chatbots',
    text: ['Pi School took ten fellows. Three of us built something that went to a company’s website, talked to the chatbot there and wrote it a review. I build judges for AI agents now, so I never really left that one.'],
  },
  {
    when: 'Summer 2022',
    title: 'Cameras and robot arms',
    text: ['I was at Medtronic in Hyderabad with two problems. One was a surgical camera that keeps filming after it leaves the patient, and that work went into a US patent application. The other was how to stop a surgical robot’s arms bumping into each other.'],
  },
  {
    when: '2019–23',
    title: 'Circuits, then sleep',
    text: ['I went to IIT Delhi for electrical engineering, took a minor in cognitive and intelligent systems, and ended up writing my thesis about lucid dreams. I also helped teach two courses, and ran weekly chemistry sessions for thirty students.'],
  },
];

export default function AboutPage() {
  return (
    <Page
      width="narrow"
      title="How I got here"
      intro="I trained as an electrical engineer, and I’ve spent most of the time since reading recordings of things that aren’t circuits. Newest first."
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
        I walk up hills with a camera. Most of <TextLink href="/photography/">the photos</TextLink> are from treks in
        Uttarakhand and Karnataka. One has a goat in it.
      </p>

      <h2 className="mb-3 mt-12 text-2xl">The formal version</h2>
      <p className="text-lg">
        Dates, papers, awards and teaching are on <TextLink href="/vitae/">the experience page</TextLink>.
      </p>
    </Page>
  );
}
