import { COVID_LINKS, MEDTRONIC_CODE, MEDTRONIC_REPORT, PI_SCHOOL_LINKS, THESIS_LINKS } from './links';
import type { Link } from './types';

/** Each topic has one symbol, used on its filter button and on every project under it. */
export const TOPICS = {
  Agents: { icon: 'chat', about: 'Some I built, and some I built to check on the others.' },
  'Brain & health': { icon: 'pulse', about: 'Sleep, surgery and diagnosis, all from my time at IIT Delhi.' },
  Systems: { icon: 'layers', about: 'Queues, firmware and other things nobody puts in a demo.' },
} as const;

export type Topic = keyof typeof TOPICS;

export type ProjectId =
  | 'traces'
  | 'investigators'
  | 'evals'
  | 'support-agents'
  | 'workflows'
  | 'firmware'
  | 'llm-judge'
  | 'brain-states'
  | 'surgical-vision'
  | 'covid'
  | 'dementia';

export type Project = {
  id: ProjectId;
  title: string;
  where: string;
  period: string;
  blurb: string;
  topic: Topic;
  tags: string[];
  links: Link[];
};

export const PROJECTS: Project[] = [
  {
    id: 'traces',
    title: 'Finding where an AI agent went wrong',
    where: 'Neatlogs',
    period: '2026',
    blurb:
      'An agent leaves a long record of everything it did. I train the models that flag the bad runs, and built the search that finds others like them, even when they’re described in different words.',
    topic: 'Agents',
    tags: ['QLoRA', 'SetFit', 'Kafka', 'ClickHouse'],
    links: [
      { text: 'How it works', url: '/blog/quiet-failures/' },
      { text: 'Neatlogs', url: 'https://neatlogs.com' },
    ],
  },
  {
    id: 'investigators',
    title: 'Agents that investigate other agents',
    where: 'Neatlogs',
    period: '2026',
    blurb:
      'Give it a failed run. It reads the trace, opens the code on GitHub and comes back with a change for you to review. You can close the tab while it works.',
    topic: 'Agents',
    tags: ['Temporal', 'MCP', 'FastAPI'],
    links: [{ text: 'More on this', url: '/blog/quiet-failures/' }],
  },
  {
    id: 'evals',
    title: 'Judges that show their evidence',
    where: 'Neatlogs',
    period: '2026',
    blurb:
      'Scores for agent runs, given by code, by a model or by another agent. Each one points to the step it’s based on, even when the run is far too long for a single prompt.',
    topic: 'Agents',
    tags: ['LLM evaluation', 'Map-reduce'],
    links: [{ text: 'Who grades the grader?', url: '/blog/grading-agents/' }],
  },
  {
    id: 'support-agents',
    title: 'Agents that answer real support tickets',
    where: 'Thena',
    period: '2025',
    blurb:
      'The chat agent came first and took under three months. Then a copilot, a log of everything the AI did, and an MCP server so you can ask Claude about your tickets.',
    topic: 'Agents',
    tags: ['LangGraph', 'RAG', 'MCP'],
    links: [
      { text: 'My notes on the year', url: '/blog/thena-ai-year/' },
      { text: 'AI Logs', url: 'https://www.thena.ai/post/ai-logs-for-transparent-customer-support' },
      { text: 'Copilot', url: 'https://www.thena.ai/post/ai-copilot-b2b-customer-support' },
    ],
  },
  {
    id: 'workflows',
    title: 'Keeping two agents off the same ticket',
    where: 'Thena',
    period: '2025',
    blurb:
      'Ticket summaries, updates and simple replies that happen without a person. If the customer changes their mind halfway through, the older run steps aside. Chat also got 85% faster and workflows 66%.',
    topic: 'Systems',
    tags: ['PostgreSQL', 'Redis', 'Evals'],
    links: [{ text: 'How we kept it under control', url: '/blog/thena-ai-year/' }],
  },
  {
    id: 'firmware',
    title: 'Making sense of energy firmware',
    where: 'Enphase Energy',
    period: '2023–24',
    blurb:
      'Python parsers for analysing firmware corrections, and curve fitting to estimate control parameters. Simulated power performance went up 15%.',
    topic: 'Systems',
    tags: ['Python', 'SciPy'],
    links: [],
  },
  {
    id: 'llm-judge',
    title: 'An LLM that reviews other chatbots',
    where: 'Pi School fellowship',
    period: '2023',
    blurb:
      'It opened a company’s website, chatted to the bot there, and wrote the feedback a person might. Three of us built it: Neeraj Rajpurohit, Shubhanshu Saxena and me.',
    topic: 'Agents',
    tags: ['LLMs', 'Evaluation'],
    links: PI_SCHOOL_LINKS,
  },
  {
    id: 'brain-states',
    title: 'Reading sleep from brain waves',
    where: 'IIT Delhi, B.Tech thesis',
    period: '2022–23',
    blurb:
      'Two awkward cases for a sleep recording: dreams you know are dreams, and naps that last a few seconds. My thesis, with Prof. Saurabh Gandhi at CSND Lab.',
    topic: 'Brain & health',
    tags: ['EEG', 'PyTorch'],
    links: [...THESIS_LINKS, { text: 'Prof. Gandhi’s lab', url: 'https://web.iitd.ac.in/~gsaurabhr/' }],
  },
  {
    id: 'surgical-vision',
    title: 'Privacy for surgical video',
    where: 'Medtronic',
    period: '2022',
    blurb:
      'When a surgical camera leaves the body, it starts filming the room. I worked on masking that live, which became part of a US patent application, and on tracking the HUGO robot’s arms so they don’t collide.',
    topic: 'Brain & health',
    tags: ['Computer vision', 'Robotics'],
    links: [MEDTRONIC_REPORT, MEDTRONIC_CODE, { text: 'My notes on the summer', url: '/blog/masking-the-or/' }],
  },
  {
    id: 'covid',
    title: 'Spotting COVID from symptoms alone',
    where: 'IEEE INDICON',
    period: '2021–22',
    blurb:
      'How far can you get with a list of symptoms and a few basic details? We compared classifiers on public data, and the best one got 93.36% right. Written with Aastha Valecha, advised by Prof. Tapan K. Gandhi.',
    topic: 'Brain & health',
    tags: ['Machine learning', 'Healthcare'],
    links: [...COVID_LINKS, { text: 'Prof. Tapan K. Gandhi', url: 'https://tapankgandhi.com/' }],
  },
  {
    id: 'dementia',
    title: 'Rating dementia at a hackathon',
    where: 'NEUROHACK',
    period: '2022',
    blurb:
      'Seven of us, spread from Delhi to Cardiff, in a team called NaNs. My part was a vote between seven classifiers, which got 78.9%. Maitreyee Wairagkar’s model got 95.72%, so hers was our final answer.',
    topic: 'Brain & health',
    tags: ['Ensembles', 'LASI-DAD'],
    links: [
      { text: 'Code', url: 'https://github.com/aadarshgupta1412/NEUROHACK2022_Dementia/' },
      { text: 'Slides', url: 'https://github.com/aadarshgupta1412/NEUROHACK2022_Dementia/blob/main/Presentation-Final.pdf' },
    ],
  },
];
