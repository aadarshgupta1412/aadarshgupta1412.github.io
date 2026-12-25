import type { Note } from './types';

export const quietFailures: Note = {
  slug: 'quiet-failures',
  title: 'Most agent failures look like success',
  date: '2026-12-25',
  excerpt: 'How I go about finding the step where an AI agent went wrong, when nothing crashed and every step is green.',
  tags: ['AI agents', 'observability'],
  sections: [
    {
      paragraphs: [
        'A crash is easy to find. You get an error, a line number and a bad mood.',
        'An AI agent can fail much more politely. It picks the wrong order, cancels it, gets a success code back, and tells the customer everything is sorted. Nothing crashed. Every step is green.',
        'I’m the founding AI engineer at Neatlogs, and finding those failures is what I work on. This is how I think about the problem, and what I’ve built for each part of it.',
      ],
    },
    {
      heading: 'Start with the trace',
      paragraphs: [
        'A trace is the record of one run: every model call, every tool call and every result, nested in the order they happened. The idea comes from distributed systems [1]. With agents there’s a twist, because a trace can be technically perfect and still describe a terrible decision.',
        'One group of researchers studied traces from seven multi-agent frameworks and sorted what went wrong into 14 kinds of failure. They fall into three groups: the system was designed badly, the agents misunderstood each other, or nobody checked the work properly [2]. Those aren’t the kind of thing that throws an exception.',
      ],
    },
    {
      heading: 'Which runs deserve a look?',
      paragraphs: [
        'Nobody can read every run, so the first job is choosing. Some checks are plain rules. Did a card number leak into the output? Did a step take far too long? Those are cheap and quick.',
        'Others need judgement, like noticing that a user is getting frustrated. For those I fine-tuned LLaMA 3.1 8B with QLoRA, which trains a small set of extra weights on top of a compressed model, so it needs much less memory [3]. It learned from about 16,000 curated examples and scores between 0.83 and 0.91 F1, depending on the behaviour.',
        'Two details matter a lot here:',
      ],
      list: [
        'Rules and models run in separate lanes. A regex shouldn’t queue behind a GPU, so quick results arrive first and the model’s verdict follows.',
        'A score has to mean something. Modern networks tend to be overconfident, and ours was too. The fix, temperature scaling, is a single number you tune afterwards [4].',
      ],
    },
    {
      heading: 'What if your problem is unusual?',
      paragraphs: [
        'Every team has a failure nobody else has. For those, I built a way to label a handful of examples and train a small classifier from them. It uses SetFit, which was designed to learn from very few labels [5]. The labels and datasets are versioned, so you can tell which examples taught it what.',
      ],
    },
    {
      heading: 'Has this happened before?',
      paragraphs: [
        'Once you find one bad run, that’s the next question. Keyword search misses runs that describe the same thing in different words. Vector search gets the meaning but can miss an exact order number or error code.',
        'So I run both and merge the two lists with reciprocal rank fusion [6]. It’s a small formula from 2009 that only looks at where each result ranked, so you never have to compare two scores that were measured on different scales.',
      ],
    },
    {
      heading: 'Let an agent do the digging',
      paragraphs: [
        'The newest part is agents that investigate other agents. One starts from a failure, reads the trace, looks at the code through GitHub, and comes back with a change you can review.',
        'These runs are long, so most of the engineering is unglamorous. The work is split between parallel workers. It can be cancelled, it picks up again after an interruption, and the result is waiting for you if you’ve closed the tab. Checking its own work has a fixed budget, because an agent told to be thorough will be thorough forever.',
      ],
    },
    {
      heading: 'If you’re debugging one today',
      paragraphs: ['You don’t need any of my tools to try this:'],
      list: [
        'Read backwards from the bad outcome. The step that did the damage often isn’t the step that made the mistake.',
        'At each step ask what the agent knew at that moment, not what you know now.',
        'Be suspicious of the word “success”. It usually means the tool ran, not that it was the right tool.',
        'When you find the cause, search for it in other runs before you fix it. One odd run and a pattern need different fixes.',
      ],
    },
  ],
  references: [
    { title: 'Traces', source: 'OpenTelemetry documentation', url: 'https://opentelemetry.io/docs/concepts/signals/traces/' },
    { title: 'Why Do Multi-Agent LLM Systems Fail?', source: 'Cemri et al., 2025', url: 'https://arxiv.org/abs/2503.13657' },
    { title: 'QLoRA: Efficient Finetuning of Quantized LLMs', source: 'Dettmers et al., 2023', url: 'https://arxiv.org/abs/2305.14314' },
    { title: 'On Calibration of Modern Neural Networks', source: 'Guo et al., 2017', url: 'https://arxiv.org/abs/1706.04599' },
    { title: 'Efficient Few-Shot Learning Without Prompts', source: 'Tunstall et al., 2022', url: 'https://arxiv.org/abs/2209.11055' },
    {
      title: 'Reciprocal Rank Fusion Outperforms Condorcet and Individual Rank Learning Methods',
      source: 'Cormack, Clarke and Büttcher, 2009',
      url: 'https://cormack.uwaterloo.ca/cormacksigir09-rrf.pdf',
    },
  ],
  links: [
    { text: 'Neatlogs', url: 'https://neatlogs.com' },
    { text: 'Try the puzzle on the home page', url: '/' },
  ],
};
