import type { ReactNode } from 'react';
import type { ProjectId } from '@/content/projects';

/** One object per project: a loose colour wash, then the pencil lines on top. */
const SKETCHES: Record<ProjectId, { wash: ReactNode; lines: ReactNode }> = {
  // A thread that runs fine until it tangles
  traces: {
    wash: <path d="M88 46q34-26 62 2t2 58-58 8-6-68Z" className="gold" />,
    lines: (
      <>
        <path d="M6 96q34-14 66-10c26 3 50-6 52-26s-28-24-34-4 20 44 42 34 22-46-2-48-42 22-32 42 44 22 50 0-24-42-40-26-6 46 20 44 40-20 66-18 28 6 46 2" />
      </>
    ),
  },
  // A magnifying glass with a little robot in it
  investigators: {
    wash: <path d="M62 26q42-22 70 8t2 66-70 6-2-80Z" className="teal" />,
    lines: (
      <>
        <path d="M98 14c30 0 52 22 52 50s-22 50-52 50-50-22-50-50 20-50 50-50Z" />
        <path d="m135 101 9 8M140 106l44 40M146 100l43 39M184 146q6 2 5-7" />
        <path d="M76 50h44v32H76ZM98 50V38M98 37v.1" />
        <path d="M88 63v.1M108 63v.1" strokeWidth="5" />
        <path d="M89 74q9-5 18 0" />
      </>
    ),
  },
  // A gavel
  evals: {
    wash: <path d="M64 38q34-30 68-4t-2 54-62 6-4-56Z" className="gold" />,
    lines: (
      <>
        <g transform="rotate(-38 100 62)">
          <path d="M70 40h60v44H70ZM60 34h10v56H60ZM130 34h10v56h-10Z" />
          <path d="M95 84v82q5 7 11 0V84" />
          <path d="M78 76l10-14M88 76l10-14" className="light" />
        </g>
        <path d="M24 126h56v14H24ZM14 146h80" />
      </>
    ),
  },
  // Two speech bubbles
  'support-agents': {
    wash: <path d="M100 62q50-22 90 4t-6 58-84-4 0-58Z" className="teal" />,
    lines: (
      <>
        <path d="M28 20q50-8 98 0 8 24 0 52-34 6-62 4L42 94l2-20q-10 0-16-2-7-28 0-52Z" />
        <path d="M48 38h58M48 54h38" />
        <path d="M138 58q32-4 60 2 7 24 0 48l-12 2 4 20-24-18q-32 2-56-2-5-10-5-20" />
        <path d="M134 86v.1M154 86v.1M174 86v.1" strokeWidth="6" />
      </>
    ),
  },
  // One ticket, locked
  workflows: {
    wash: <path d="M26 54q60-20 112-8l2 66Q90 124 30 114Z" className="gold" />,
    lines: (
      <>
        <path d="M22 44q74-8 150-2v18q-13 3-13 17t13 17v18q-76 6-150 2V96q13-4 13-19T22 60Z" />
        <path d="M58 50v58" strokeDasharray="5 7" />
        <path d="M76 66h50M76 82h34" />
        <path d="M144 92h56v44h-56Z" className="cover" />
        <path d="M154 92V78q1-18 18-18t18 18v14" />
        <path d="M172 110v12M172 109v.1" strokeWidth="5" />
      </>
    ),
  },
  // Sun on a solar panel
  firmware: {
    wash: <path d="M160 12q30-12 44 14t-18 42-42-14 16-42Z" className="gold" />,
    lines: (
      <>
        <path d="M176 22c12 0 20 8 20 20s-8 20-20 20-20-8-20-20 8-20 20-20ZM176 12V4M205 42h9M196 21l7-7M156 21l-7-7M197 63l6 6" />
        <path d="M54 62h88l-28 60H22ZM83 62l-30 60M112 62l-29 60M44 82h88M34 102h89" />
        <path d="M74 122v24M52 146h46" />
        <path d="m60 78 8-12M68 78l8-12M90 98l8-12M98 98l8-12M44 118l8-12M52 118l8-12" className="light" />
      </>
    ),
  },
  // A pencil ticking off a reply
  'llm-judge': {
    wash: <path d="M36 28q56-20 104 2t-6 64-96-2-2-64Z" className="teal" />,
    lines: (
      <>
        <path d="M26 20q62-8 126 0 8 34 0 72-38 6-78 4l-26 22 4-23q-16 0-26-3-8-38 0-72Z" />
        <path d="m62 58 18 20 40-44" strokeWidth="4" />
        <path d="m134 100 56-62 17 15-56 62-24 9ZM182 47l17 15M134 100l17 15M127 124l8-3" className="cover" />
        <path d="m142 104 52-57" className="light" />
      </>
    ),
  },
  // A moon with a brain wave running past it
  'brain-states': {
    wash: <path d="M70 18q46-16 70 22t-14 82-74-14 18-90Z" className="gold" />,
    lines: (
      <>
        <path d="M118 12C82 16 58 42 60 76s32 60 68 56c14-2 24-8 32-16-34 4-60-10-66-42-4-26 6-50 24-62Z" />
        <path d="M66 98l14-8M70 108l18-10M78 117l18-10M87 124l16-9" className="light" />
        <path d="M106 74h22l7-16 11 38 11-54 11 44 8-20 7 8h34" />
        <path d="M176 22v12M170 28h12M208 40v8M204 44h8" />
      </>
    ),
  },
  // A video camera with a plaster over the lens
  'surgical-vision': {
    wash: <path d="M52 44q60-20 112 4l2 74q-56 18-116 2Z" className="teal" />,
    lines: (
      <>
        <path d="M36 44h38l12-20h52l12 20h38q8 0 8 8v76q0 8-8 8H36q-8 0-8-8V52q0-8 8-8ZM44 44v-8h16v8M168 60h14" />
        <path d="M112 52c22 0 38 16 38 37s-16 37-38 37-38-16-38-37 16-37 38-37ZM112 66c14 0 23 10 23 23s-9 23-23 23-23-10-23-23 9-23 23-23Z" />
        <path d="M40 126l10-14M50 126l10-14" className="light" />
        <g transform="rotate(-32 112 90)">
          <path d="M66 74h92q14 0 14 16t-14 16H66q-14 0-14-16t14-16Z" className="cover" />
          <path d="M94 74v32M130 74v32" />
          <path d="M106 84v.1M118 84v.1M106 96v.1M118 96v.1" strokeWidth="4" />
        </g>
      </>
    ),
  },
  // A thermometer and a virus
  covid: {
    wash: <path d="M142 42q34-14 48 18t-22 46-46-20 20-44Z" className="teal" />,
    lines: (
      <>
        <path d="M58 98V28q1-14 14-14t14 14v70q14 10 9 26t-24 16-24-18 11-24Z" />
        <path d="M72 116V48" className="gold-line" strokeWidth="7" />
        <path d="M72 120v.1" className="gold-line" strokeWidth="20" />
        <path d="M96 32h10M96 48h7M96 64h10M96 80h7" />
        <path d="M156 48c18 0 28 11 28 27s-11 27-28 27-28-11-28-27 10-27 28-27Z" />
        <path d="M156 48V34M150 33h12M156 102v14M150 117h12M128 75h-13M114 69v12M184 75h14M199 69v12M137 55l-9-9M124 50l8-8M176 55l9-9M181 42l8 8M137 95l-9 10M124 101l8 8M176 95l9 10M181 109l8-8" />
        <path d="M148 68v.1M165 74v.1M152 86v.1" strokeWidth="5" />
      </>
    ),
  },
  // A clock losing its hours
  dementia: {
    wash: <path d="M84 22q46-16 70 18t-10 78-76-8 16-88Z" className="gold" />,
    lines: (
      <>
        <path d="M112 12c-38 0-66 28-66 66s28 66 66 66c22 0 40-9 52-24M112 12c18 0 34 7 46 19" />
        <path d="M172 48q4 8 5 16M178 82q0 8-3 16" className="light" />
        <path d="M112 24v10M112 132v-10M58 78h10M85 31l5 9M66 51l8 5M66 105l8-5M85 125l5-9" />
        <path d="M112 78 90 54M112 78l30-14" strokeWidth="3.5" />
        <path d="M112 78v.1" strokeWidth="7" />
        <path d="M184 40v.1M196 62v.1M192 88v.1M208 76v.1M202 34v.1M214 52v.1" strokeWidth="3.5" className="light" />
      </>
    ),
  },
};

/** Turns clean strokes into pencil: a slight wobble, then paper grain. Render once per page. */
export function PencilFilters() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden>
      {[3, 11].map((seed, pass) => (
        <filter key={seed} id={`pencil-${pass}`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed={seed} result="wobble" />
          <feDisplacementMap in="SourceGraphic" in2="wobble" scale={pass ? 9 : 5} xChannelSelector="R" yChannelSelector="G" result="line" />
          <feTurbulence type="fractalNoise" baseFrequency="0.7" numOctaves="2" seed={seed} />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -5 3.6" result="grain" />
          <feComposite in="line" in2="grain" operator="in" />
        </filter>
      ))}
      <filter id="wash" x="-15%" y="-15%" width="130%" height="130%">
        <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" seed="5" />
        <feDisplacementMap in="SourceGraphic" scale="16" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}

export function ProjectSketch({ id }: { id: ProjectId }) {
  const { wash, lines } = SKETCHES[id];
  return (
    <svg viewBox="0 0 224 156" className="project-sketch" aria-hidden>
      <g filter="url(#wash)" stroke="none">{wash}</g>
      <g filter="url(#pencil-0)">{lines}</g>
      <g filter="url(#pencil-1)" opacity="0.4" strokeWidth="1.2">{lines}</g>
    </svg>
  );
}
