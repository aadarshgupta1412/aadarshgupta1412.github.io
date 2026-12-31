import type { Link } from './types';

export type ExperienceItem = {
  id: string;
  company: string;
  companyUrl: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
  links?: Link[];
};

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'neatlogs',
    company: 'Neatlogs',
    companyUrl: 'https://neatlogs.com',
    role: 'Founding AI Engineer',
    period: 'Jan 2026 – Present',
    location: 'Bangalore',
    summary:
      'Tools that show teams what their AI agents did, flag where a run went wrong, and help fix it. I look after the AI end to end, from training models to running them.',
    highlights: [
      'Investigation agents: a harness for long-running work with adaptive parallel workers, durable recovery, cancellation and background delivery. They use MCP tools, including GitHub, to turn a failed trace into a code-ready change, with bounded verification.',
      'Copilots and search: a Slack agent and in-product copilots over traces, with hybrid BM25 + vector retrieval, RRF fusion, automatic context compaction and source-linked history.',
      'Evals over traces: LLM-as-judge, agent-as-judge and deterministic code evaluators. Source-attributed map-reduce keeps the final verdict prompt bounded on very long runs.',
      'Behaviour detection: LLaMA 3.1 (8B) fine-tuned with QLoRA on ~16K curated samples, 0.83–0.91 F1, trained on A100s with MLflow and served on Azure ML and SageMaker.',
      'Custom detection: a self-service few-shot path with SetFit, covering labelling, versioned datasets, training and deployment on Cloud Run and Azure ML.',
      'The service underneath: FastAPI and Kafka, with fast rules (regex, PII, conditions) in a separate lane from ML inference. Moved it from App Runner to ECS Fargate, with isolated environments and idempotent replay.',
    ],
    tags: ['Python', 'FastAPI', 'Kafka', 'Temporal', 'MCP', 'QLoRA', 'SetFit', 'ClickHouse', 'ECS Fargate'],
    links: [
      { text: 'How I find where an agent went wrong', url: '/blog/quiet-failures/' },
      { text: 'How I think about evals', url: '/blog/grading-agents/' },
    ],
  },
  {
    id: 'thena',
    company: 'Thena.ai',
    companyUrl: 'https://thena.ai',
    role: 'Software Engineer AI/ML II',
    period: 'Jan 2025 – Jan 2026',
    location: 'Bangalore',
    summary:
      'Production AI for B2B support: agents, copilots, logs, and an MCP server on top of the CRM.',
    highlights: [
      'Shipped an agentic chat interface with entity-aware memory and RAG in under three months, then the surrounding CRM workflows (ticket deflection, summarization, platform actions) with idempotency and supersession under concurrent load.',
      'Cut chat latency 85% and workflow time 66% with caching, checkpointing, and queued retrieval.',
      'Tooling around the agents: MCP server, federated retrieval, web search, NL2SQL, charting, Thena API connectors, evals, guardrails, GitHub Actions, and Sentry.',
    ],
    tags: ['LangGraph', 'RAG', 'MCP', 'FastAPI', 'PostgreSQL', 'Redis'],
    links: [{ text: 'That year, in plain words', url: '/blog/thena-ai-year/' }],
  },
  {
    id: 'enphase',
    company: 'Enphase Energy',
    companyUrl: 'https://enphase.com',
    role: 'System Software Engineer',
    period: 'Jul 2023 – Dec 2024',
    location: 'Bangalore',
    summary: 'Firmware analysis and control-system estimation for energy hardware.',
    highlights: [
      'Python parsers for firmware correction analysis, giving 15% better simulated power performance.',
      'SciPy curve-fitting for control parameters; a test framework that cut run time 20%.',
    ],
    tags: ['Python', 'SciPy', 'Control systems'],
  },
  {
    id: 'pischool',
    company: 'Pi School',
    companyUrl: 'https://picampus-school.com/programme/school-of-artificial-intelligence/',
    role: 'AI Fellow',
    period: 'Mar 2023 – May 2023',
    location: 'Remote',
    summary: 'LLM-as-judge for business chatbots. One of ten fellows.',
    highlights: [
      'Evaluation system that writes human-like feedback for chatbot replies.',
      'Workshop on prompt engineering; materials are public.',
    ],
    tags: ['LLMs', 'Eval', 'NLP'],
    links: [
      { text: 'Code', url: 'https://github.com/aadarshgupta1412/pischool-generative-model/' },
      { text: 'Workshop', url: 'https://github.com/aadarshgupta1412/pischool-prompt-guide/' },
      { text: 'Talk', url: 'https://picampus-school.com/pitch-day-pischool-of-ai-session-12/' },
    ],
  },
  {
    id: 'medtronic',
    company: 'Medtronic',
    companyUrl: 'https://www.medtronic.com',
    role: 'Summer Intern',
    period: 'Jun 2022 – Aug 2022',
    location: 'Hyderabad',
    summary: 'Vision for HUGO RAS. US patent application filed.',
    highlights: [
      'Automated masking of laparoscopic surgical video.',
      'Real-time tracking and collision avoidance for the robotic arms.',
    ],
    tags: ['Computer vision', 'Robotics'],
    links: [
      { text: 'Report', url: 'https://github.com/aadarshgupta1412/Medtronic_internship/blob/main/Presentations/2019EE0451_Technical_Report.pdf' },
      { text: 'Code', url: 'https://github.com/aadarshgupta1412/Medtronic_internship/' },
      {
        text: 'Letter of recommendation',
        url: 'https://drive.google.com/file/d/1K6I-O4OPIWpBWJfTDMUIqwAMENpbCahA/view?usp=sharing',
      },
    ],
  },
];

export const EDUCATION = {
  institution: 'Indian Institute of Technology Delhi',
  institutionUrl: 'https://home.iitd.ac.in',
  degree: 'B.Tech, Electrical Engineering',
  minor: 'Cognitive & Intelligent Systems',
  period: '2019 – 2023',
  gpa: '8.0 / 10',
  courses: [
    'Data Structures and Algorithms',
    'Machine Intelligence & Learning',
    'Computer Vision',
    'Computational Cognition and Perception',
    'Control Systems',
  ],
};

export type AwardItem = {
  title: string;
  detail: string;
  year: string;
  group: 'fellowship' | 'scholastic';
  href?: string;
};

export const AWARDS: AwardItem[] = [
  {
    title: 'AI Fellowship, Pi School',
    detail: '1 of 10 fellows. Scholarship, School of AI, Italy.',
    year: '2023',
    group: 'fellowship',
    href: 'https://picampus-school.com/programme/school-of-artificial-intelligence/',
  },
  {
    title: 'Singapore International Pre-Graduate Award',
    detail: 'Visiting research scholar selection, IHPC, A*STAR.',
    year: '2023',
    group: 'fellowship',
  },
  {
    title: 'IHFC Project Fellowship',
    detail: 'Scholarship for a project mentored by Addverb Technologies.',
    year: '2022',
    group: 'fellowship',
    href: 'https://www.ihfc.co.in/',
  },
  {
    title: 'KVPY Fellow',
    detail: 'DST, Govt. of India and IISc Bangalore.',
    year: '2018',
    group: 'scholastic',
  },
  {
    title: 'NTSE',
    detail: 'National scholarship, NCERT.',
    year: '2017',
    group: 'scholastic',
  },
  {
    title: 'INChO / NSEC',
    detail: 'Certificate of Merit, top 1%.',
    year: '2018',
    group: 'scholastic',
  },
  {
    title: 'JEE Advanced',
    detail: 'AIR 467 / ~230,000 shortlisted.',
    year: '2019',
    group: 'scholastic',
  },
  {
    title: 'JEE Mains',
    detail: 'AIR 498 / 1.2M. 99.963 percentile.',
    year: '2019',
    group: 'scholastic',
  },
];

type TeachingItem = {
  role: string;
  course: string;
  with: string;
  withUrl?: string;
  period: string;
  note: string;
};

export const TEACHING: TeachingItem[] = [
  {
    role: 'Teaching Assistant',
    course: 'ELL457: Computation and Cognition',
    with: 'Prof. Sumeet Agarwal',
    withUrl: 'https://web.iitd.ac.in/~sumeet/',
    period: 'Jan 2023 – May 2023',
    note: 'Cognition and deep learning. Resources and eval for 80+ students.',
  },
  {
    role: 'Teaching Assistant',
    course: 'ELL409: Machine Intelligence & Learning',
    with: 'Prof. Brejesh Lall',
    withUrl: 'https://web.iitd.ac.in/~brejesh/',
    period: 'Aug 2022 – Dec 2022',
    note: 'ML and computer vision. Quizzes and question banks for 120+ students.',
  },
  {
    role: 'Mentor',
    course: 'CML101: Introduction to Chemistry',
    with: 'IIT Delhi',
    period: 'Mar 2021 – Jun 2021',
    note: 'Weekly sessions and notes for a group of 30.',
  },
];

export type Publication = {
  kind: 'Patent application' | 'Paper';
  title: string;
  venue: string;
  year: string;
  authors: string[];
  note?: string;
  links: Link[];
};

export const PUBLICATIONS: Publication[] = [
  {
    kind: 'Patent application',
    title: 'Surgical Robotic System with Laparoscopic System',
    venue: 'US patent application, Medtronic Inc.',
    year: '2022',
    authors: ['K V S Manoj Kumar Vadali', 'Sai Gautham Ravipati', 'Aadarsh Gupta'],
    links: [
      { text: 'Report', url: 'https://github.com/aadarshgupta1412/Medtronic_internship/blob/main/Presentations/2019EE0451_Technical_Report.pdf' },
      { text: 'Code', url: 'https://github.com/aadarshgupta1412/Medtronic_internship/' },
      {
        text: 'Letter of recommendation',
        url: 'https://drive.google.com/file/d/1K6I-O4OPIWpBWJfTDMUIqwAMENpbCahA/view?usp=sharing',
      },
    ],
  },
  {
    kind: 'Paper',
    title:
      'Text based diagnosis of COVID-19 using Data mining techniques: A comparative study',
    venue: 'IEEE INDICON',
    year: '2022',
    authors: ['Aadarsh Gupta*', 'Aastha Valecha*', 'Sapna Mishra', 'Tapan Gandhi'],
    note: '* Equal contribution',
    links: [
      { text: 'Paper', url: 'https://ieeexplore.ieee.org/document/10040129/' },
      { text: 'Code', url: 'https://github.com/aadarshgupta1412/covid-symptoms-classification/' },
      {
        text: 'Slides',
        url: 'https://drive.google.com/file/d/1uzPiXztPDv-8mYI5ayAbPW8zjBweFH2B/view?usp=share_link',
      },
    ],
  },
];

export const SKILLS: Record<string, string[]> = {
  Languages: ['Python', 'TypeScript', 'SQL', 'C/C++'],
  'ML / AI': ['PyTorch', 'Transformers', 'PEFT', 'QLoRA', 'SetFit', 'MLflow', 'LangGraph', 'MCP'],
  Systems: ['FastAPI', 'Kafka', 'Temporal', 'PostgreSQL', 'ClickHouse', 'Redis', 'Next.js'],
  Cloud: ['AWS (ECS Fargate, SageMaker, Bedrock)', 'Azure ML', 'GCP (Vertex AI, Cloud Run)', 'Docker', 'GitHub Actions', 'Grafana', 'Sentry'],
};
