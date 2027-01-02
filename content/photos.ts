export type Photo = {
  /** Also the file name: public/images/photography/<id>-{640,1080,1600}.webp */
  id: string;
  alt: string;
  title: string;
  note: string;
  width: number;
  height: number;
  /** Its average colour, shown while it loads. `pnpm images` prints it. */
  tint: string;
};

export const PHOTOS: Photo[] = [
  {
    id: 'confluence',
    alt: 'Devprayag, where two rivers meet in a steep valley',
    title: 'Devprayag',
    note: 'Stopped above town for this. Two colours of water.',
    width: 1800,
    height: 1200,
    tint: '#6f6866',
  },
  {
    id: 'flute',
    alt: 'A musician playing flute into a microphone at night',
    title: 'Flute',
    note: 'Caught him after the crowd thinned. Sprite bottle still there.',
    width: 1200,
    height: 1800,
    tint: '#925b2e',
  },
  {
    id: 'kudremukh',
    alt: 'Green grassland dropping into a shola forest patch, Kudremukh',
    title: 'Kudremukh',
    note: 'The colour is not a filter.',
    width: 1800,
    height: 811,
    tint: '#79873c',
  },
  {
    id: 'hampi',
    alt: 'Gnarled tree in front of Lotus Mahal, Hampi',
    title: 'Hampi',
    note: 'Lotus Mahal is behind the tree, if you care.',
    width: 1012,
    height: 1800,
    tint: '#8d7d50',
  },
  {
    id: 'aarti',
    alt: 'Priests in a line holding fire lamps during Ganga aarti',
    title: 'Aarti',
    note: 'Phones in the front row.',
    width: 1800,
    height: 1200,
    tint: '#462921',
  },
  {
    id: 'pondicherry',
    alt: 'Black stone sculpture with a gold sphere, Pondicherry',
    title: 'Pondi',
    note: 'October. No idea who made it.',
    width: 1350,
    height: 1800,
    tint: '#646c47',
  },
  {
    id: 'kuari-night',
    alt: 'Snow peaks and a lit village at night, Kuari Pass',
    title: 'Kuari',
    note: 'Long exposure from camp. Village still on.',
    width: 1800,
    height: 1200,
    tint: '#43464c',
  },
  {
    id: 'nag-tibba',
    alt: 'A goat at a terraced hillside under a clear sky, Nag Tibba',
    title: 'Nag Tibba',
    note: 'The goat walked in. Jan 2023.',
    width: 1800,
    height: 1350,
    tint: '#738092',
  },
  {
    id: 'netravati',
    alt: 'A river running through dense forest, Netravati trek',
    title: 'Netravati',
    note: 'Overcast. The water barely moved.',
    width: 1800,
    height: 811,
    tint: '#727c4d',
  },
];
