import type { Link } from './types';

export const PROJECT_CATEGORIES = ['Agents', 'Brain & health', 'Systems'] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

export type ProjectId =
  | 'traces'
  | 'support-agents'
  | 'brain-states'
  | 'surgical-vision'
  | 'firmware'
  | 'llm-judge'
  | 'covid'
  | 'dementia';

export type Project = {
  id: ProjectId;
  title: string;
  where: string;
  period: string;
  blurb: string;
  category: ProjectCategory;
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
      'Agents leave long records of everything they did. I build the detectors that flag the bad moments, the search that finds more like them, and the agents that explain them.',
    category: 'Agents',
    tags: ['QLoRA', 'ClickHouse', 'Kafka', 'FastAPI'],
    links: [{ text: 'Neatlogs', url: 'https://neatlogs.com' }],
  },
  {
    id: 'support-agents',
    title: 'Agents that answer real support tickets',
    where: 'Thena',
    period: '2025',
    blurb:
      'A chat agent with memory in the first three months, then a copilot, audit logs and an MCP server. Along the way, chat latency came down 85%.',
    category: 'Agents',
    tags: ['LangGraph', 'RAG', 'MCP'],
    links: [
      { text: 'My notes on the year', url: '/blog/thena-ai-year/' },
      { text: 'AI Logs', url: 'https://www.thena.ai/post/ai-logs-for-transparent-customer-support' },
      { text: 'Copilot', url: 'https://www.thena.ai/post/ai-copilot-b2b-customer-support' },
    ],
  },
  {
    id: 'brain-states',
    title: 'Reading sleep from brain waves',
    where: 'IIT Delhi, B.Tech thesis',
    period: '2022–23',
    blurb:
      'Can a model tell deep sleep from a lucid dream, or catch a microsleep, using only overnight recordings? My thesis with Prof. Saurabh Gandhi at CSND Lab.',
    category: 'Brain & health',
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
      { text: 'The lab', url: 'https://web.iitd.ac.in/~gsaurabhr/team/' },
    ],
  },
  {
    id: 'surgical-vision',
    title: 'Masking live surgical video',
    where: 'Medtronic',
    period: '2022',
    blurb:
      'A summer on the HUGO surgical robot, deciding frame by frame what a laparoscopic camera should show. It became a US patent application.',
    category: 'Brain & health',
    tags: ['Computer vision', 'Robotics'],
    links: [
      { text: 'Report', url: 'https://github.com/aadarshgupta1412/Medtronic_internship/' },
      { text: 'My notes on the summer', url: '/blog/masking-the-or/' },
    ],
  },
  {
    id: 'firmware',
    title: 'Making sense of energy firmware',
    where: 'Enphase Energy',
    period: '2023–24',
    blurb:
      'Parsers for firmware correction analysis, which improved simulated power performance by 15%, and curve-fitting to estimate control parameters.',
    category: 'Systems',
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
    category: 'Agents',
    tags: ['LLMs', 'Evaluation'],
    links: [
      { text: 'Code', url: 'https://github.com/aadarshgupta1412/pischool-generative-model/' },
      { text: 'Workshop', url: 'https://github.com/aadarshgupta1412/pischool-prompt-guide/' },
      { text: 'Talk', url: 'https://picampus-school.com/pitch-day-pischool-of-ai-session-12/' },
    ],
  },
  {
    id: 'covid',
    title: 'Spotting COVID from symptoms alone',
    where: 'IEEE INDICON',
    period: '2021–22',
    blurb:
      'Low-resource classifiers trained on public symptom data. 93.36% accuracy after feature reduction. Written with Aastha Valecha, advised by Prof. Tapan K. Gandhi.',
    category: 'Brain & health',
    tags: ['Machine learning', 'Healthcare'],
    links: [
      { text: 'Paper', url: 'https://ieeexplore.ieee.org/document/10040129/' },
      { text: 'Code', url: 'https://github.com/aadarshgupta1412/covid-symptoms-classification/' },
      {
        text: 'Slides',
        url: 'https://drive.google.com/file/d/1uzPiXztPDv-8mYI5ayAbPW8zjBweFH2B/view?usp=share_link',
      },
    ],
  },
  {
    id: 'dementia',
    title: 'Rating dementia at a hackathon',
    where: 'NEUROHACK',
    period: '2022',
    blurb:
      'Predicting clinical dementia ratings from the LASI-DAD study of ageing in India. 95.72% test accuracy.',
    category: 'Brain & health',
    tags: ['SVM', 'Ensembles'],
    links: [
      { text: 'Code', url: 'https://github.com/aadarshgupta1412/NEUROHACK2022_Dementia/' },
    ],
  },
];
