import type { ReactNode } from 'react';

export type Tool = 'map' | 'magnifier' | 'camera' | 'book' | 'letter';

const TOOLS: Record<Tool, ReactNode> = {
  map: (
    <>
      <path d="m41 50 9-3 9 3 10-3v20l-10 3-9-3-9 3Z" />
      <path d="M50 47v20m9-17v20" opacity=".4" />
      <path d="m45 62 7-8 6 9 7-8" className="bird-accent" strokeDasharray="2 3" />
    </>
  ),
  magnifier: (
    <>
      <path d="m66 54 7 9" />
      <circle cx="60" cy="48" r="8" />
    </>
  ),
  camera: (
    <>
      <path d="m43 51 4-5h12l3 5h6v15H42V51Z" />
      <circle cx="55" cy="58" r="5" className="bird-accent" />
    </>
  ),
  book: (
    <>
      <path d="M42 50q8-3 13 1 6-4 14-1v17q-8-3-14 1-5-4-13-1Z" />
      <path d="M55 51v17m-9-13 5 1m8 0 6-1m-19 5 5 1m8 0 6-1" opacity=".6" />
    </>
  ),
  letter: (
    <>
      <path d="M43 49h26v17H43Z" />
      <path d="m43 49 13 10 13-10" className="bird-accent" />
    </>
  ),
};

/** The drawing only. TrailBird decides what it does; bird.css decides how it moves. */
export function BirdArt({ tool }: { tool: Tool }) {
  return (
    <svg viewBox="0 0 88 88" className="bird-art" aria-hidden>
      <path d="m37 68-2 8m3-1-7 1m20-8 2 8m-2-1 7 1" />

      <g className="bird-body">
        <path d="M24 55 13 48l8 17 12-1" />

        <path d="M17 39v-4q0-5 5-5h3" />
        <path d="M13 39q7-5 16 0l2 24q-9 6-18 0Z" className="bird-pack" />
        <path d="M16 51h12v10H16Z" opacity=".65" />
        <path d="M13 39q8-4 16 0l-2 9H15Z" className="bird-pack bird-flap" />

        <path d="M26 36c0-14 10-22 23-20 13 1 20 13 17 28-1 5 1 9-1 14-4 12-22 16-33 8-8-6-9-17-6-30Z" />
        <path d="M28 38q6 5 6 16" className="bird-accent" />
        <path d="m42 16-4-7m8 7 2-9m3 10 6-6" />
        <path d="m65 35 10 5-11 4" className="bird-beak" />

        <g className="bird-eyes-open">
          <circle cx="43" cy="32" r="2.2" />
          <circle cx="57" cy="32" r="2.2" />
        </g>
        <path d="M40 32q3 2.5 6 0m8 0q3 2.5 6 0" className="bird-eyes-shut" />
        <path d="M47 39q4 3 7 0" opacity=".65" />

        <g key={tool} className="bird-tool">{TOOLS[tool]}</g>
        <path d="M32 44c-3 13 8 16 16 9-6 1-11-3-16-9Z" className="bird-wing" />
      </g>

      <g className="bird-wand">
        <path d="m32 44 14-27" strokeWidth="3" />
        <path d="M46 6v7m-3.5-3.5h7M56 14v5m-2.5-2.5h5" className="bird-accent" />
      </g>
      <path d="M68 18h6l-6 7h6M78 6h5l-5 6h5" className="bird-snore" />
    </svg>
  );
}
