'use client';

import { useState } from 'react';
import { track } from '@/lib/analytics';

const REQUEST = 'Cancel my March order please. Keep the April one.';

const STEPS = [
  { did: 'Read the customer’s message', verdict: 'Nope, it read the message just fine.' },
  { did: 'Looked up orders. Found #1042 (March) and #1077 (April)', verdict: 'Not here. Both orders are right.' },
  { did: 'Decided to cancel “the most recent order”', verdict: 'That’s the one. The customer said March, and the most recent order is April’s.' },
  { did: 'Cancelled #1077. Success', verdict: 'Close! This is where the damage happened, but it was only following the plan. Look one step up.' },
  { did: 'Replied: “All done, your March order is cancelled!”', verdict: 'This is a wrong answer, but it isn’t where things went wrong. Go further up.' },
];

const MISTAKE = 2;

/** A tiny agent run to debug by hand. */
export function SpotTheMistake() {
  const [picked, setPicked] = useState<number>();
  const solved = picked === MISTAKE;

  function pick(index: number) {
    setPicked(index);
    if (index === MISTAKE && !solved) track('puzzle_solved');
  }

  return (
    <div className="rounded-lg bg-surface p-5 sm:p-7">
      <h3 className="mb-1 text-xl">Your turn: find the mistake</h3>
      <p className="mb-5">
        A customer wrote “{REQUEST}” Click the step that broke it.
      </p>

      <ol className="space-y-1.5">
        {STEPS.map(({ did }, index) => (
          <li key={did}>
            <button
              type="button"
              onClick={() => pick(index)}
              aria-pressed={picked === index}
              className="agent-step"
              data-mistake={(solved && index === MISTAKE) || undefined}
            >
              <span className="w-4 shrink-0 text-muted">{index + 1}</span>
              {did}
            </button>
          </li>
        ))}
      </ol>

      <p role="status" className="mt-4 min-h-[5rem] text-[15px] sm:min-h-[3.25rem]">
        {picked === undefined ? (
          'As far as the agent is concerned, all five went fine.'
        ) : (
          <>
            {STEPS[picked].verdict}
            {solved && ' Real runs are much longer, and nobody is there to click. That’s my job.'}
          </>
        )}
      </p>
    </div>
  );
}
