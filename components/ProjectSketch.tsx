import type { ReactNode } from 'react';
import type { ProjectId } from '@/content/projects';

/** One small drawing per project, in the same pen as the bird. */
const SKETCHES: Record<ProjectId, ReactNode> = {
  // Steps of a run, with the bad one circled
  traces: (
    <>
      <path d="M12 18h30M22 32h34M34 46h14M34 60h30" />
      <path d="M40 39c-9 0-14 4-13 8s8 6 16 5 13-4 12-8-9-6-18-5" className="accent" />
    </>
  ),
  // A magnifier over the code
  investigators: (
    <>
      <path d="M26 20 12 34l14 14M54 20l6 6" />
      <path d="M46 26c9 0 15 6 15 14s-6 15-15 15-15-6-15-15 6-14 15-14ZM57 51l14 16" className="accent" />
      <path d="M40 40h12" />
    </>
  ),
  // A pair of scales, one side heavier
  evals: (
    <>
      <path d="M40 12v56M26 69h28M14 28l52-9" />
      <path d="M14 28 6 49q8 7 17 0Z" className="accent" />
      <path d="m66 19-9 20q9 7 18 0Z" />
    </>
  ),
  // Two arrows, one ticket: the second gives way
  workflows: (
    <>
      <path d="M44 25h28v8q-6 1-6 7t6 7v8H44v-8q6-1 6-7t-6-7Z" />
      <path d="M8 26h25m-7-7 7 7-7 7" />
      <path d="M8 58h12q8 0 8 8v4" className="accent" />
    </>
  ),
  // Two speech bubbles
  'support-agents': (
    <>
      <path d="M10 14q22-3 40 0 3 11 0 22-12 2-24 1l-9 8 1-9-8-1q-2-10 0-21Z" />
      <path d="M58 32h12q3 11 0 22l-7 1 1 9-10-8q-10 1-18 0-2-5-1-10" className="accent" />
      <path d="M19 22h22M19 28h14" />
    </>
  ),
  // A head with a wave in it
  'brain-states': (
    <>
      <path d="M52 70V58q12-1 11-12l5-3-6-11C61 16 50 9 36 10 20 11 12 23 14 36c1 9 8 13 8 22v12" />
      <path d="M20 34h6l4-9 6 18 5-13 4 6h9" className="accent" />
    </>
  ),
  // The round view of a laparoscope, partly masked
  'surgical-vision': (
    <>
      <path d="M40 9c18 0 31 13 31 31S58 71 40 71 9 58 9 40 22 9 40 9Z" />
      <path d="m62 14-22 24m0 0-7 1m7-1-1 8" />
      <path d="m16 52 12 15M22 46l19 24M31 47l19 22" className="accent" />
    </>
  ),
  // Points and the curve that fits them
  firmware: (
    <>
      <path d="M12 10v58h58" />
      <path d="M17 61c16-1 16-40 50-42" className="accent" />
      <path d="M22 55v.1M29 57v.1M33 41v.1M42 36v.1M47 24v.1M57 25v.1M64 16v.1" strokeWidth="5" />
    </>
  ),
  // A marked answer sheet
  'llm-judge': (
    <>
      <path d="M16 9h36l12 12v50H16ZM52 9v12h12" />
      <path d="M25 30h20M25 41h26M25 52h14" />
      <path d="m44 58 6 6 16-20" className="accent" />
    </>
  ),
  // A thermometer
  covid: (
    <>
      <path d="M33 47V16q1-7 7-7t7 7v31q8 5 6 14-3 10-13 10T27 61q-1-9 6-14Z" />
      <path d="M40 27v30" className="accent" strokeWidth="5" />
      <path d="M56 18h8M56 28h5M56 38h8" />
    </>
  ),
  // A clock-drawing test, a common dementia screen
  dementia: (
    <>
      <path d="M41 10c18 0 30 13 29 31-1 17-13 29-31 29C22 69 10 57 10 40 11 23 23 10 41 10Z" />
      <path d="M40 17v4M63 40h-4M40 63v-4M17 40h4" />
      <path d="M40 41 28 29M40 41l15-7" className="accent" />
    </>
  ),
};

export function ProjectSketch({ id }: { id: ProjectId }) {
  return (
    <svg viewBox="0 0 80 80" width="80" height="80" className="project-sketch" aria-hidden>
      {SKETCHES[id]}
    </svg>
  );
}
