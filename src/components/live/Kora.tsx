import clsx from 'clsx'
import type { CSSProperties } from 'react'
import { Emblem } from '@/components/ui/Emblem'
import './kora.css'

/**
 * A kora: the walk round a stupa, always clockwise, so that it stays on your right. Footprints appear
 * and fade in the direction people walk. Seen from the front, that is from right to left.
 */

const STEPS = 34
const RING = { cx: 200, cy: 352, rx: 188, ry: 42 }
const LAP_SECONDS = 17

interface Footprint {
  x: number
  y: number
  /** Direction of travel on screen, in degrees. */
  turn: number
  behind: boolean
  delay: number
}

/** Step 0 is at the back, due north; the count runs clockwise as seen from above. */
const PRINTS: readonly Footprint[] = Array.from({ length: STEPS }, (_, i) => {
  const angle = (i / STEPS) * Math.PI * 2
  const side = i % 2 ? 1.035 : 0.965
  const x = RING.cx + Math.sin(angle) * RING.rx * side
  const y = RING.cy - Math.cos(angle) * RING.ry * side
  const turn = (Math.atan2(Math.sin(angle) * RING.ry, Math.cos(angle) * RING.rx) * 180) / Math.PI
  return { x, y, turn, behind: Math.cos(angle) > 0.12, delay: (i / STEPS) * LAP_SECONDS }
})

export function Kora({ className }: { className?: string }) {
  return (
    <div className={clsx('kora', className)} aria-hidden="true">
      <Prints prints={PRINTS.filter(p => p.behind)} />
      <Emblem id="pray" className="relative w-full overflow-visible" />
      <Prints prints={PRINTS.filter(p => !p.behind)} />
    </div>
  )
}

function Prints({ prints }: { prints: readonly Footprint[] }) {
  return (
    <svg viewBox="0 0 400 400" className="kora-prints">
      {prints.map(print => (
        <g key={print.delay} transform={`translate(${print.x.toFixed(1)} ${print.y.toFixed(1)}) rotate(${print.turn.toFixed(0)}) scale(${print.behind ? 0.72 : 1} ${print.behind ? 0.4 : 0.56})`}>
          <path
            className="kora-print"
            style={{ '--delay': `${(print.delay - LAP_SECONDS).toFixed(2)}s`, '--lap': `${LAP_SECONDS}s` } as CSSProperties}
            d="M-11 0C-11 -5 -5 -6 0 -4.6C6 -3.4 12 -5 12 0.4C12 5.4 5 5.6 0 4.4C-5 5.6 -11 5 -11 0ZM14.5 -3.4a2.3 2.3 0 1 0 0.1 0ZM16 1.2a1.9 1.9 0 1 0 0.1 0Z"
          />
        </g>
      ))}
    </svg>
  )
}
