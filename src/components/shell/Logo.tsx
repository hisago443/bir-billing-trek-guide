/** A wing of five cells in flag colours, its lines meeting at the pilot. */

const CELLS = ['--fly', '--pray', '--eat', '--walk', '--stay'] as const
const SPAN = 52
const PILOT = { x: 32, y: 50 }

/** Point on the wing's leading (0) or trailing (1) edge, u running tip to tip. */
function edge(u: number, trailing: 0 | 1): string {
  const x = 6 + SPAN * u
  const lift = Math.sin(Math.PI * u) ** 0.85
  const y = trailing ? 27 - lift * 11 : 23 - lift * 19
  return `${x.toFixed(1)} ${y.toFixed(1)}`
}

function cell(i: number): string {
  const steps = [0, 0.25, 0.5, 0.75, 1].map(s => (i + s) / CELLS.length)
  const top = steps.map(u => edge(u, 0)).join('L')
  const bottom = [...steps].reverse().map(u => edge(u, 1)).join('L')
  return `M${top}L${bottom}Z`
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 58" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        {[0.04, 0.27, 0.5, 0.73, 0.96].map(u => (
          <path key={u} d={`M${edge(u, 1)}L${PILOT.x} ${PILOT.y}`} />
        ))}
      </g>
      <g stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
        {CELLS.map((colour, i) => (
          <path key={colour} d={cell(i)} fill={`rgb(var(${colour}))`} />
        ))}
      </g>
      <circle cx={PILOT.x} cy={PILOT.y} r="4.6" fill="currentColor" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ''}`}>
      <LogoMark className="h-9 w-10" />
      <span className="translate-y-px font-display text-[1.4rem] font-extrabold leading-none tracking-tight">Bir Billing</span>
    </span>
  )
}
