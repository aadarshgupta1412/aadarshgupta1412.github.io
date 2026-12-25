import type { Link } from './types';

export type Note = {
  slug: string;
  title: string;
  /** ISO date. */
  date: string;
  excerpt: string;
  tags: string[];
  body: string[];
  linksNote?: string;
  links: Link[];
};

export const NOTES: Note[] = [
  {
    slug: 'thena-ai-year',
    title: 'A year of shipping agents at Thena',
    date: '2026-01-15',
    excerpt: 'What I built, which numbers I still quote, and why the model was the easy part.',
    tags: ['AI agents', 'customer support'],
    body: [
      'I joined Thena in January 2025 to put agents inside a B2B support product that already lived in Slack, email and tickets.',
      'The first three months were a chat interface with memory and retrieval. Then came everything around it: workflows that change tickets, a copilot that can call tools, logs that show what the model did, and a way for Claude or Raycast to talk to the same data.',
      'The numbers I still quote are 85% lower chat latency and 66% faster workflows. Those came from caching, checkpointing and queued retrieval.',
      'The model was the easy part. The hard part was two agent turns trying to update the same ticket at the same moment, and writing evals that catch a bad tool call before a customer sees it.',
    ],
    linksNote: 'Thena’s own posts about the features I worked on. I built these; I didn’t write the articles.',
    links: [
      { text: 'AI Logs', url: 'https://www.thena.ai/post/ai-logs-for-transparent-customer-support' },
      { text: 'Web chat', url: 'https://www.thena.ai/post/thena-ai-web-chat-smart-24-7-engagement-for-your-website' },
      { text: 'Copilot', url: 'https://www.thena.ai/post/ai-copilot-b2b-customer-support' },
      { text: 'Auto-responder', url: 'https://www.thena.ai/post/thena-auto-responder-for-multichannel-support' },
      { text: 'Agentic chat', url: 'https://www.thena.ai/post/agentic-ai-chat-agents' },
      { text: 'MCP for Claude', url: 'https://www.thena.ai/post/customer-support-data-in-claude-ai' },
      { text: 'MCP for Raycast', url: 'https://www.thena.ai/post/customer-support-tickets-now-in-raycast-that-easy-with-thena' },
    ],
  },
  {
    slug: 'reading-sleep',
    title: 'You can’t ask someone if they’re asleep',
    date: '2023-05-01',
    excerpt: 'My thesis on reading sleep stages, lucid dreams and microsleeps from EEG.',
    tags: ['sleep EEG', 'neuroscience'],
    body: [
      'My B.Tech thesis was a classification problem on overnight recordings: brain activity (EEG), eye movement (EOG) and muscle activity (EMG). I did it with Prof. Saurabh Gandhi at CSND Lab, IIT Delhi.',
      'The standard sleep stages are the well-trodden part. Wake, N1 to N3, and REM come with labels, and plenty of people have trained models on them.',
      'Lucid dreams and microsleeps are rarer and much worse labelled. You can’t ask someone in the moment, because asking wakes them up. So you infer it from the recording.',
    ],
    links: [
      {
        text: 'Thesis',
        url: 'https://drive.google.com/file/d/18Okc9WLLyHJkzXcqNayY5lLpSSfAILBD/view?usp=sharing',
      },
      {
        text: 'Slides',
        url: 'https://drive.google.com/file/d/1hWRyexxCHhPFrs9_Ty6T683C5selSqQs/view?usp=sharing',
      },
    ],
  },
  {
    slug: 'masking-the-or',
    title: 'What should a surgical camera show?',
    date: '2022-08-15',
    excerpt: 'A summer at Medtronic on video masking and robot arms, and the patent application that came out of it.',
    tags: ['computer vision', 'surgical robotics'],
    body: [
      'I spent the summer of 2022 at Medtronic in Hyderabad, working on HUGO, their surgical robot.',
      'One half of the work was masking laparoscopic video automatically: deciding, while the video is streaming, what should stay in the frame. The other half was tracking the robot’s arms in real time so they don’t collide.',
      'Most software treats latency as a number on a dashboard. In an operating room it is a safety property.',
      'The masking work went into a US patent application with Medtronic.',
    ],
    links: [
      { text: 'Report', url: 'https://github.com/aadarshgupta1412/Medtronic_internship/' },
      {
        text: 'Letter of recommendation',
        url: 'https://drive.google.com/file/d/1K6I-O4OPIWpBWJfTDMUIqwAMENpbCahA/view?usp=sharing',
      },
    ],
  },
];
