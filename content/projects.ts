import type { Link } from './types';

/** Each topic has one symbol, used on its filter button and on every project under it. */
export const TOPICS = {
  Agents: { icon: 'chat', about: 'Building them, watching them, and working out why they failed.' },
  'Brain & health': { icon: 'pulse', about: 'Sleep, surgery and diagnosis, from my IIT Delhi years.' },
  Systems: { icon: 'layers', about: 'The parts you only notice when they break.' },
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
      'Agents leave long records of everything they did. I build the detectors that flag the bad moments and the search that finds more like them, even when they’re described in different words.',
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
      'Give one a failed run and it reads the trace, checks the code on GitHub, and comes back with a fix to review. It survives interruptions and keeps going after you close the tab.',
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
      'Evaluations for agent runs, graded by code, a model, or another agent. However long the run is, each verdict points back to the step that earned it.',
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
      'A chat agent with memory in the first three months, then a copilot, logs of everything the AI did, and an MCP server so you can ask about tickets from Claude.',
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
      'Workflows that change tickets on their own, built so that repeats do no harm and outdated runs step aside. Chat latency came down 85% and workflows got 66% faster.',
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
      'Parsers for firmware correction analysis, which improved simulated power performance by 15%, and curve-fitting to estimate control parameters.',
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
      'It reads a business chatbot’s replies and writes the kind of feedback a person would. I was one of ten fellows.',
    topic: 'Agents',
    tags: ['LLMs', 'Evaluation'],
    links: [
      { text: 'Code', url: 'https://github.com/aadarshgupta1412/pischool-generative-model/' },
      { text: 'Workshop', url: 'https://github.com/aadarshgupta1412/pischool-prompt-guide/' },
      { text: 'Talk', url: 'https://picampus-school.com/pitch-day-pischool-of-ai-session-12/' },
    ],
  },
  {
    id: 'brain-states',
    title: 'Reading sleep from brain waves',
    where: 'IIT Delhi, B.Tech thesis',
    period: '2022–23',
    blurb:
      'Can you tell a lucid dream from ordinary sleep, or catch a microsleep, from brain, eye and muscle signals alone? My thesis with Prof. Saurabh Gandhi at CSND Lab.',
    topic: 'Brain & health',
    tags: ['EEG', 'PyTorch'],
    links: [
      {
        text: 'Thesis',
        url: 'https://drive.google.com/file/d/18Okc9WLLyHJkzXcqNayY5lLpSSfAILBD/view?usp=sharing',
      },
      {
        text: 'Slides',
        url: 'https://drive.google.com/file/d/1hWRyexxCHhPFrs9_Ty6T683C5selSqQs/view?usp=sharing',
      },
      { text: 'Prof. Gandhi’s lab', url: 'https://web.iitd.ac.in/~gsaurabhr/' },
    ],
  },
  {
    id: 'surgical-vision',
    title: 'Privacy for surgical video',
    where: 'Medtronic',
    period: '2022',
    blurb:
      'When a surgical camera leaves the body, it starts filming the room. I worked on masking that live, and on tracking the arms of the HUGO robot. The masking became a US patent application.',
    topic: 'Brain & health',
    tags: ['Computer vision', 'Robotics'],
    links: [
      { text: 'Report', url: 'https://github.com/aadarshgupta1412/Medtronic_internship/blob/main/Presentations/2019EE0451_Technical_Report.pdf' },
      { text: 'Code', url: 'https://github.com/aadarshgupta1412/Medtronic_internship/' },
      { text: 'My notes on the summer', url: '/blog/masking-the-or/' },
    ],
  },
  {
    id: 'covid',
    title: 'Spotting COVID from symptoms alone',
    where: 'IEEE INDICON',
    period: '2021–22',
    blurb:
      'Low-resource classifiers trained on public symptom data. 93.36% accuracy after feature reduction. Written with Aastha Valecha, advised by Prof. Tapan K. Gandhi.',
    topic: 'Brain & health',
    tags: ['Machine learning', 'Healthcare'],
    links: [
      { text: 'Paper', url: 'https://ieeexplore.ieee.org/document/10040129/' },
      { text: 'Code', url: 'https://github.com/aadarshgupta1412/covid-symptoms-classification/' },
      {
        text: 'Slides',
        url: 'https://drive.google.com/file/d/1uzPiXztPDv-8mYI5ayAbPW8zjBweFH2B/view?usp=share_link',
      },
      { text: 'Prof. Tapan K. Gandhi', url: 'https://tapankgandhi.com/' },
    ],
  },
  {
    id: 'dementia',
    title: 'Rating dementia at a hackathon',
    where: 'NEUROHACK',
    period: '2022',
    blurb:
      'Predicting clinical dementia ratings from the LASI-DAD study of ageing in India. 95.72% test accuracy.',
    topic: 'Brain & health',
    tags: ['SVM', 'Ensembles'],
    links: [
      { text: 'Code', url: 'https://github.com/aadarshgupta1412/NEUROHACK2022_Dementia/' },
      { text: 'Slides', url: 'https://github.com/aadarshgupta1412/NEUROHACK2022_Dementia/blob/main/Presentation-Final.pdf' },
    ],
  },
];
