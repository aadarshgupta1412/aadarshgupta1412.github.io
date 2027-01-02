import type { Note } from './types';

export const thenaYear: Note = {
  slug: 'thena-ai-year',
  title: 'A year of shipping agents at Thena',
  date: '2026-01-15',
  updated: '2026-12-25',
  excerpt: 'Memory, speed, and what to do when two agents reach for the same ticket.',
  tags: ['AI agents', 'customer support'],
  sections: [
    {
      paragraphs: [
        'I joined Thena in January 2025 to put AI agents inside a customer support product for businesses. The support already happened in Slack, email and tickets, so the agents had to fit into conversations that real people were in the middle of.',
        'The model itself was the easy part. Most of the year went into what’s below.',
      ],
    },
    {
      heading: 'Knowing who it’s talking to',
      paragraphs: [
        'The first three months went into a chat agent. A support question rarely makes sense alone: “it’s broken again” depends on which company is asking and what broke last time.',
        'So the agent had two things to draw on. One was memory tied to the people and accounts involved. The other was retrieval, which means looking up the relevant documents first and answering from those rather than from whatever the model happens to remember [1].',
      ],
    },
    {
      heading: 'Two agents, one ticket',
      paragraphs: [
        'Then the agents started doing things: summarising tickets, updating them, answering the simple ones so a person didn’t have to. This is where it got tricky.',
        'Say a customer sends a message, an agent starts working, and the customer sends a correction two seconds later. Now two runs are heading for the same ticket, and the first is working from old information. Two ideas kept that under control:',
      ],
      list: [
        'Idempotency: doing the same action twice has the same effect as doing it once. Payment systems rely on this so that a retry doesn’t charge you again [2].',
        'Supersession: when newer information arrives, the older run gives way instead of racing to finish.',
      ],
    },
    {
      heading: 'Being fast enough to wait for',
      paragraphs: [
        'By the end, chat latency was down 85% and workflows ran 66% faster. To put the first number in human terms, a ten-second wait would become a second and a half.',
        'None of it came from a cleverer model. We cached what didn’t change, saved the agent’s state between steps so it didn’t have to start over, and moved slow retrieval work into a queue in the background.',
      ],
    },
    {
      heading: 'Showing the work',
      paragraphs: [
        'If software acts on your behalf, you should be able to see what it did. AI Logs put a tab on every ticket listing each action the agent took or tried to take. Behind the scenes we had the engineering version of the same idea: evals, guardrails and monitoring, to catch a bad tool call before a customer did.',
      ],
    },
    {
      heading: 'Opening the door to other tools',
      paragraphs: [
        'We also built an MCP server. MCP is an open standard for connecting AI apps to outside data and tools [3], and it meant people could ask about their support tickets from Claude or Raycast without opening Thena at all. Inside the product, the agent’s own toolbox grew to include web search, charts and turning plain questions into database queries.',
        'What I work on now follows from that year: when an agent does get something wrong, how do you find the exact step?',
      ],
    },
  ],
  references: [
    {
      title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks',
      source: 'Lewis et al., 2020',
      url: 'https://arxiv.org/abs/2005.11401',
    },
    { title: 'Idempotent requests', source: 'Stripe API documentation', url: 'https://docs.stripe.com/api/idempotent_requests' },
    { title: 'Model Context Protocol', source: 'Official documentation', url: 'https://modelcontextprotocol.io' },
  ],
  linksNote: 'Thena’s own posts about features I worked on. My colleagues wrote the articles.',
  links: [
    { text: 'AI Logs', url: 'https://www.thena.ai/post/ai-logs-for-transparent-customer-support' },
    { text: 'Agentic chat', url: 'https://www.thena.ai/post/agentic-ai-chat-agents' },
    { text: 'Copilot', url: 'https://www.thena.ai/post/ai-copilot-b2b-customer-support' },
    { text: 'Web chat', url: 'https://www.thena.ai/post/thena-ai-web-chat-smart-24-7-engagement-for-your-website' },
    { text: 'Auto-responder', url: 'https://www.thena.ai/post/thena-auto-responder-for-multichannel-support' },
    { text: 'MCP for Claude', url: 'https://www.thena.ai/post/customer-support-data-in-claude-ai' },
    { text: 'MCP for Raycast', url: 'https://www.thena.ai/post/customer-support-tickets-now-in-raycast-that-easy-with-thena' },
  ],
};
