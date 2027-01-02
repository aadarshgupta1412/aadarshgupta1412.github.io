/** Chat latency before and after, drawn to scale: 85% shorter. */
export function LatencySketch() {
  return (
    <figure>
      <svg viewBox="0 0 400 118" className="w-full fill-none" strokeLinecap="round" aria-hidden>
        <path d="M4 42c70-3 128 2 196-1s130 2 196-1" className="stroke-muted" strokeWidth="9" />
        <path d="M4 98c20-2 38 1 59-1" className="stroke-marigold" strokeWidth="9" />
        <g className="fill-ink font-hand text-[17px]" stroke="none">
          <text x="4" y="24">waiting for a chat reply, before</text>
          <text x="4" y="80">after</text>
        </g>
      </svg>
      <figcaption className="mt-3 text-sm text-muted">Drawn to scale. We cached what didn’t change, saved progress between steps, and moved slow lookups into a queue.</figcaption>
    </figure>
  );
}
