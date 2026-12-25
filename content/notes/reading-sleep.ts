import type { Note } from './types';

export const readingSleep: Note = {
  slug: 'reading-sleep',
  title: 'You can’t ask someone if they’re asleep',
  date: '2023-05-01',
  updated: '2026-12-25',
  excerpt: 'My thesis on lucid dreams and microsleeps, two states that don’t fit neatly into the usual sleep stages.',
  tags: ['sleep EEG', 'neuroscience'],
  sections: [
    {
      paragraphs: [
        'Asking wakes them up. So you infer it from a recording, usually three at once: brain activity (EEG), eye movement (EOG) and muscle activity (EMG).',
        'My B.Tech thesis at IIT Delhi, with Prof. Saurabh Gandhi at CSND Lab, was about the states those recordings struggle with.',
      ],
    },
    {
      heading: 'What the lines say',
      paragraphs: [
        'Awake, the EEG is small and fast. In deep sleep it turns into tall, slow waves. In REM, when the most vivid dreams happen, it looks almost awake again, except that the eyes dart about and most of the muscles are switched off.',
        'A full cycle takes around 90 to 110 minutes, with more deep sleep early in the night and more REM towards morning. These stages are well studied. The edges between them are the interesting part.',
      ],
    },
    {
      heading: 'Asleep, and aware of it',
      paragraphs: [
        'In a lucid dream you know you’re dreaming. One lovely experiment had lucid dreamers follow a moving target inside the dream. Their eyes tracked it smoothly, as they would when awake, and not in the jerky way they move when you only imagine a target [1].',
        'A 2009 study described lucid dreaming as having features of both waking and ordinary dreaming [2]. A later review was more cautious, pointing out that most EEG studies of it are small and their results are mixed [3].',
        'Work on interpretable deep learning separates two things we usually lump together: arousal, or how awake the body is, and awareness, or how much you’re experiencing [4]. I used that split to propose a way of telling lucid dreams from REM, deep sleep and waking, by reading brain, eye and muscle signals together, since no single one settles it.',
      ],
    },
    {
      heading: 'Awake, except for a moment',
      paragraphs: [
        'A microsleep is the opposite problem: someone who seems awake drops off for a few seconds. At a desk that’s funny. At the wheel it can be fatal.',
        'Earlier work had detected them from EEG with recurrent networks [5]. I tried an LSTM, a model with a kind of short-term memory, on 36-channel EEG recorded in a driving simulator. It was an early experiment and not a finished detector.',
      ],
    },
    {
      heading: 'What stayed with me',
      paragraphs: [
        'The shape of the problem: a long recording, a brief moment that matters, and labels that are scarce because the moment is rare. It describes my work on AI agents quite well too.',
      ],
    },
  ],
  references: [
    {
      title: 'Smooth tracking of visual targets distinguishes lucid REM sleep dreaming and waking perception from imagination',
      source: 'LaBerge, Baird and Zimbardo, 2018',
      url: 'https://doi.org/10.1038/s41467-018-05547-0',
    },
    {
      title: 'Lucid Dreaming: a State of Consciousness with Features of Both Waking and Non-Lucid Dreaming',
      source: 'Voss et al., 2009',
      url: 'https://doi.org/10.1093/sleep/32.9.1191',
    },
    {
      title: 'The cognitive neuroscience of lucid dreaming',
      source: 'Baird, Mota-Rolim and Dresler, 2019',
      url: 'https://doi.org/10.1016/j.neubiorev.2019.03.008',
    },
    {
      title: 'Quantifying arousal and awareness in altered states of consciousness using interpretable deep learning',
      source: 'Lee et al., 2022',
      url: 'https://doi.org/10.1038/s41467-022-28451-0',
    },
    {
      title: 'Optimized echo state networks with leaky integrator neurons for EEG-based microsleep detection',
      source: 'Ayyagari et al., 2015',
      url: 'https://doi.org/10.1109/embc.2015.7319215',
    },
  ],
  links: [
    { text: 'Thesis', url: 'https://drive.google.com/file/d/18Okc9WLLyHJkzXcqNayY5lLpSSfAILBD/view?usp=sharing' },
    { text: 'Slides', url: 'https://drive.google.com/file/d/1hWRyexxCHhPFrs9_Ty6T683C5selSqQs/view?usp=sharing' },
  ],
};
