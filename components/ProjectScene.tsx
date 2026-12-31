import type { ReactNode } from 'react';
import type { ProjectId } from '@/content/projects';

/** The site's bird, standing. Feet land 76 below `y`. */
function Bird({ x, y = 74, flip, asleep, children }: { x: number; y?: number; flip?: boolean; asleep?: boolean; children?: ReactNode }) {
  return (
    <g transform={flip ? `translate(${x + 88} ${y}) scale(-1 1)` : `translate(${x} ${y})`}>
      <path d="m37 68-2 8m3-1-7 1m20-8 2 8m-2-1 7 1" />
      <path d="M24 55 13 48l8 17 12-1" className="paper" />
      <path d="M26 36c0-14 10-22 23-20 13 1 20 13 17 28-1 5 1 9-1 14-4 12-22 16-33 8-8-6-9-17-6-30Z" className="paper" />
      <path d="m42 16-4-7m8 7 2-9m3 10 6-6" />
      <path d="m65 35 10 5-11 4Z" className="gold" />
      {asleep ? <path d="M40 32q3 2.5 6 0m8 0q3 2.5 6 0" /> : <path d="M43 32v.1M57 32v.1" strokeWidth="4.5" />}
      {children}
      <path d="M32 44c-3 13 8 16 16 9-6 1-11-3-16-9Z" className="teal" />
    </g>
  );
}

function Robot({ x, y = 90, children }: { x: number; y?: number; children?: ReactNode }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M22 0v-9M22-11v.1" />
      <path d="M22-12v.1" className="gold-line" strokeWidth="6" />
      <path d="M12 52v8m20-8v8" />
      <path d="M8 30h28v22H8Z" className="teal" />
      <path d="M6 0h32q4 0 4 4v20q0 4-4 4H6q-4 0-4-4V4q0-4 4-4Z" className="paper" />
      {children ?? <path d="M14 12v.1M30 12v.1" strokeWidth="4.5" />}
    </g>
  );
}

const SCENES: Record<ProjectId, ReactNode> = {
  // Every step hung out to dry, and one has slipped its peg
  traces: (
    <>
      <path d="M22 150V42m276 108V42M22 48q138 22 276 0" />
      {[42, 92, 222, 260].map((x) => (
        <g key={x} transform={`translate(${x} ${x === 92 ? 59 : x === 260 ? 53 : 57})`}>
          <path d="M0 0h34v42H0Z" className="paper" />
          <path d="M8 13h18M8 21h18M8 29h10" className="faint" />
          <path d="M17-6V5" strokeWidth="4" />
        </g>
      ))}
      <g transform="translate(168 60) rotate(20)">
        <path d="M0 0h34v42H0Z" className="gold" />
        <path d="M8 13h18M8 21h18M8 29h10" />
        <path d="M3-6V5" strokeWidth="4" />
      </g>
      <Bird x={82}>
        <path d="m78 41-22 20" strokeWidth="3" />
        <circle cx="87" cy="33" r="12" className="glass" />
      </Bird>
    </>
  ),
  // One agent looks the other one over
  investigators: (
    <>
      <Robot x={196}>
        <path d="m11 9 6 6m0-6-6 6M15 21q7-4 14 0" />
        <path d="M29 13v.1" strokeWidth="4.5" />
        <path d="m27-3 13 9" className="gold-line" strokeWidth="7" />
      </Robot>
      <path d="M246 150q14-22 30-6t22-8" className="gold-line" />
      <path d="M218 143q14 8 28 7" />
      <Bird x={92}>
        <path d="M29 20q18-14 36-1l6 3H24Z" className="teal" />
        <path d="m78 51-22 14" strokeWidth="3" />
        <circle cx="87" cy="44" r="12" className="glass" />
      </Bird>
      <path d="M44 150v-34h38v34Z" className="paper" />
      <path d="M52 126h20M52 134h14" className="faint" />
    </>
  ),
  // The verdict, tied by a thread to the page that earned it
  evals: (
    <>
      <path d="M184 34h108v78H184Z" className="paper" />
      <path d="M196 46h26v28h-26ZM254 46h26v28h-26ZM226 78h24v26h-24Z" className="teal" />
      <path d="M209 48q30 36 58 2M209 48q8 34 29 33" className="gold-line" />
      <path d="M209 48v.1M267 50v.1M238 81v.1" strokeWidth="6" />
      <Bird x={56} y={46} />
      <path d="M44 112h126v38H44ZM36 102h142v10H36Z" className="teal" />
      <path d="M146 98h22v5h-22Z" className="paper" />
      <path d="m112 98 30-16" strokeWidth="3.5" />
      <path d="m135 74 12-6 10 18-12 6Z" className="gold" />
    </>
  ),
  // Headset on, post piling up
  'support-agents': (
    <>
      <path d="M206 28h72q8 0 8 8v24q0 8-8 8h-44l-14 12v-12h-14q-8 0-8-8V36q0-8 8-8Z" className="paper" />
      <path d="M212 42h58M212 54h36" className="faint" />
      <path d="M44 40h48q7 0 7 7v14q0 7-7 7l2 11-14-11H44q-7 0-7-7V47q0-7 7-7Z" className="teal" />
      <path d="M53 54v.1M68 54v.1M83 54v.1" strokeWidth="5" />
      <Bird x={104} y={52}>
        <path d="M30 32q0-20 19-20 17 1 18 17" strokeWidth="3" />
        <path d="M26 30h8v14h-8Z" className="gold" />
        <path d="M31 44q4 9 22 5" />
      </Bird>
      <path d="M52 128h216v22H52ZM40 120h240v8H40Z" className="paper" />
      <path d="M210 100h44v20h-44ZM216 80h44v20h-44Z" className="paper" />
      <path d="m210 100 22 12 22-12M216 80l22 12 22-12" />
      <path d="M92 104h36v16H92Z" className="paper" />
    </>
  ),
  // Two birds, one ticket: after you
  workflows: (
    <>
      <Bird x={62} />
      <Bird x={186} flip />
      <g transform="translate(132 88) rotate(-6)">
        <path d="M0 0h56v10q-7 1-7 7t7 7v10H0V24q7-1 7-7T0 10Z" className="gold" />
        <path d="M18 11h22M18 21h14" />
      </g>
      <path d="M256 104q14 4 14 18m-8 8q14 4 16 14" className="faint" />
      <path d="M192 40h64q7 0 7 7v14q0 7-7 7h-18l-8 10-2-10h-36q-7 0-7-7V47q0-7 7-7Z" className="paper" />
      <path d="M238 54h-34m9-8-9 8 9 8" />
    </>
  ),
  // Tuning the panel until the curve behaves
  firmware: (
    <>
      <circle cx="262" cy="46" r="17" className="gold" />
      <path d="M262 18v-6m0 74v-6M234 46h-6m68 0h-6M242 26l-4-4m48 48-4-4M282 26l4-4m-48 48 4-4" />
      <path d="M176 122v28m-14 0h28" />
      <path d="m132 122 28-58h82l-26 58Z" className="teal" />
      <path d="m146 93 83 0M187 64l-27 58M214 64l-26 58" />
      <Bird x={56}>
        <path d="m58 58 14-13" strokeWidth="3.5" />
        <path d="M70 48q-2-9 7-12l-1 7 5 3 5-4q1 10-10 10Z" className="gold" />
      </Bird>
      <path d="M24 34h64v42H24Z" className="paper" />
      <path d="M32 68q18 0 24-14t24-12" className="gold-line" />
      <path d="M38 65v.1M48 64v.1M57 52v.1M68 47v.1" strokeWidth="4" />
    </>
  ),
  // The chatbot talks, the bird marks it
  'llm-judge': (
    <>
      <Robot x={42} />
      <path d="M92 28h92v90H92Z" className="paper" />
      <path d="M102 44h54M102 60h62M102 76h44M102 92h58M102 104h30" className="faint" />
      <path d="M102 66h62" className="gold-line" />
      <path d="m156 80 7 7 14-18" className="gold-line" strokeWidth="3" />
      <path d="m92 88-10 10 10 2" className="paper" />
      <Bird x={190} flip>
        <path d="m56 62 22-20 5 5-22 20-8 3Z" className="gold" />
      </Bird>
      <path d="M276 150v-8h30v8M280 142v-8h24v8" className="teal" />
    </>
  ),
  // Fast asleep, and still being recorded
  'brain-states': (
    <>
      <path d="M272 28q-22 2-20 21t23 17q-15-5-15-19t12-19Z" className="gold" />
      <path d="M226 34v.1M296 76v.1M206 56v.1M36 32v.1" strokeWidth="4" />
      <path d="M40 72v78M40 134h226M266 112v38" strokeWidth="3" />
      <path d="M46 108q0-12 12-12h34q10 0 10 12v14H46Z" className="paper" />
      <g transform="rotate(-62 84 104)">
        <Bird x={38} y={66} asleep />
      </g>
      <path d="M104 134V100q26-12 54-3 40 12 108 15v22Z" className="teal" />
      <path d="M112 134v-34m24 34V95" className="faint" />
      <path d="M62 84Q56 48 92 46h10l6-14 9 28 8-20 7 10h10l5-8 6 12 5-4h32" className="gold-line" />
    </>
  ),
  // The robot's view, with the room outside covered up
  'surgical-vision': (
    <>
      <path d="M170 26h122v84H170ZM231 110v40m-22 0h44" className="paper" />
      <circle cx="231" cy="68" r="34" className="teal" />
      <path d="M197 68a34 34 0 0 0 48 31Z" className="ink" />
      <path d="m262 40-24 24m0 0-9 1m9-1-1 9" />
      <path d="M22 150h46M45 150v-34l-14-32 34-32 22 18" strokeWidth="7" />
      <path d="M45 116v.1M31 84v.1M65 52v.1" className="gold-line" strokeWidth="9" />
      <path d="m87 70 9 5m-9-5 1 11" strokeWidth="3" />
      <Bird x={90}>
        <path d="M27 29q-1-17 21-18 19 1 19 18-20-6-40 0Z" className="teal" />
      </Bird>
    </>
  ),
  // Under the weather
  covid: (
    <>
      <path d="M198 26h72v62h-72ZM234 26v62M198 57h72" className="paper" />
      <path d="M192 88h84" strokeWidth="3" />
      <Bird x={96}>
        <path d="M72 41 92 32" strokeWidth="5" />
        <path d="m80 37 12-5" className="gold-line" strokeWidth="2.5" />
        <path d="M27 45q18 9 39 0l1 9q-20 9-41 0Z" className="gold" />
        <path d="m30 55-5 17 9 2 5-17Z" className="gold" />
      </Bird>
      <path d="M206 122h26v28h-26Zm26 6q11 0 11 8t-11 8" className="teal" />
      <path d="M213 114q-4-6 0-11t0-10M225 114q-4-6 0-11t0-10" className="faint" />
      <path d="M46 126h44v24H46Z" className="teal" />
      <path d="M56 126q2-16 11-18 0 8 5 6 7-2 9 12Z" className="paper" />
      <path d="M254 150q-4-12 8-12 10-4 12 5 8 3 3 7Z" className="paper" />
    </>
  ),
  // The clock-drawing test
  dementia: (
    <>
      <path d="m172 118-14 32m82-32 14 32M206 118v26" strokeWidth="3" />
      <path d="M152 24h108v94H152Z" className="paper" />
      <circle cx="206" cy="71" r="36" className="teal" />
      <path d="M206 42v5m29 24h-5m-24 29v-5m-29-24h5" />
      <path d="m206 71-12-16m12 16 18-8" className="gold-line" strokeWidth="3" />
      <Bird x={70}>
        <path d="m55 62 22-20 5 5-22 20-8 3Z" className="gold" />
      </Bird>
      <path d="M30 150v-26h28v26Z" className="teal" />
      <path d="m36 124-4-20m12 20 1-24m7 24 6-18" strokeWidth="3" />
    </>
  ),
};

export function ProjectScene({ id }: { id: ProjectId }) {
  return (
    <svg viewBox="0 0 320 166" className="project-scene" aria-hidden>
      <path d="M14 150h292" />
      {SCENES[id]}
    </svg>
  );
}
