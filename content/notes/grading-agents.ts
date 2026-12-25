import type { Note } from './types';

export const gradingAgents: Note = {
  slug: 'grading-agents',
  title: 'Who grades the grader?',
  date: '2026-12-25',
  excerpt: 'I built an LLM that reviews chatbots in 2023, and I’m still building judges. What they’re good at, and where I don’t trust them.',
  tags: ['LLM evaluation', 'AI agents'],
  sections: [
    {
      paragraphs: [
        'In spring 2023 I was one of ten fellows at Pi School. Neeraj Rajpurohit, Shubhanshu Saxena and I had a simple-sounding problem: businesses were putting chatbots on their websites, and nobody had a good way to say whether they worked.',
        'So we had a language model talk to them. It opened the site, held a conversation up to a set length, and then wrote the kind of feedback a person would.',
        'I now build evaluations at Neatlogs, for agents that do far more than chat. The question hasn’t changed: if a model is doing the grading, who grades the grader?',
      ],
    },
    {
      heading: 'The case for a model as judge',
      paragraphs: [
        'It’s better than it sounds. When researchers compared strong LLM judges with people, they agreed more than 80% of the time, which is about as often as people agreed with each other [1].',
        'The same paper lists the catches. Judges can be swayed by which answer comes first, by longer answers, and by answers that sound like their own. A later study found that models can often recognise their own writing, and that the better they are at it, the more they favour it [2].',
      ],
    },
    {
      heading: 'Three kinds of judge',
      paragraphs: ['At Neatlogs you can choose who does the grading, because the right answer depends on the question:'],
      list: [
        'Plain code, when the answer is checkable. Was the refund under the limit? Is the output valid JSON? Code is cheap and gives the same answer every time.',
        'A model, when it’s a matter of judgement. Was the reply kind? Did it answer what was asked?',
        'An agent, when the judge has to look things up before it can decide.',
      ],
    },
    {
      heading: 'When the run is longer than the judge can read',
      paragraphs: [
        'Agent runs get long. You could paste everything into one enormous prompt, but models are worst at using what sits in the middle of a long input [3], and the middle is often where the mistake is.',
        'What I built works more like a team of readers. Each one takes a piece of the run and writes notes, with every note pointing back to where it came from. The judge then reads the notes. Its prompt stays a manageable size however long the run was, and you can follow any claim in the verdict back to the original step.',
        'That last part matters most to me. A score of 6 out of 10 is an opinion. A score with the exact line that caused it is something you can argue with.',
      ],
    },
    {
      heading: 'If you’re setting up evals',
      paragraphs: ['What I’d suggest to anyone starting:'],
      list: [
        'Write code checks first. Save the model for what code can’t decide.',
        'Ask for one thing at a time. “Is this good?” gets you a mood. “Did it cancel the order the customer named?” gets you an answer.',
        'Make the judge quote its evidence.',
        'Grade some runs yourself and compare. That’s who grades the grader: you, on a sample, regularly.',
      ],
    },
  ],
  references: [
    { title: 'Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena', source: 'Zheng et al., 2023', url: 'https://arxiv.org/abs/2306.05685' },
    { title: 'LLM Evaluators Recognize and Favor Their Own Generations', source: 'Panickssery et al., 2024', url: 'https://arxiv.org/abs/2404.13076' },
    { title: 'Lost in the Middle: How Language Models Use Long Contexts', source: 'Liu et al., 2023', url: 'https://arxiv.org/abs/2307.03172' },
  ],
  links: [
    { text: 'The Pi School code', url: 'https://github.com/aadarshgupta1412/pischool-generative-model/' },
    { text: 'Our prompting workshop', url: 'https://github.com/aadarshgupta1412/pischool-prompt-guide/' },
    { text: 'The talk', url: 'https://picampus-school.com/pitch-day-pischool-of-ai-session-12/' },
  ],
};
