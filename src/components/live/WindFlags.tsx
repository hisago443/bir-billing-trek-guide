import clsx from 'clsx'
import { clockLabel } from '@/lib/clock'
import type { HourReading } from '@/lib/weather'
import { flyVerdict, VERDICTS } from '@/lib/wind'

/**
 * Hour-by-hour wind as pilots read it at a launch: a strip of cloth on a stick. Hanging straight down
 * is still air, straight out is more than anyone wants. The pale strip behind shows the gusts.
 */

const FULL_WIND = 34
const MAST = { x: 12, top: 8, bottom: 92 }
const RIBBON = 46

function ribbon(kmh: number): string {
  const lift = Math.min(1, kmh / FULL_WIND) ** 0.75 * (Math.PI / 2)
  const end = { x: MAST.x + Math.sin(lift) * RIBBON, y: MAST.top + 8 + Math.cos(lift) * RIBBON }
  const mid = { x: (MAST.x + end.x) / 2, y: (MAST.top + 8 + end.y) / 2 }
  // Bows down on the first half and up on the second, so it reads as cloth and not as a needle.
  const bow = 5 + Math.sin(lift) * 5
  const nx = Math.cos(lift) * bow
  const ny = -Math.sin(lift) * bow
  return `M${MAST.x} ${MAST.top + 8}Q${(mid.x + MAST.x) / 2 - nx} ${(mid.y + MAST.top + 8) / 2 - ny} ${mid.x} ${mid.y}T${end.x} ${end.y}`
}

function hourLabel(time: string): string {
  return clockLabel(Number(time.slice(11, 13)) * 60).replace(':00', '')
}

interface WindFlagsProps {
  hours: readonly HourReading[]
  className?: string
}

export function WindFlags({ hours, className }: WindFlagsProps) {
  return (
    <ol className={clsx('grid auto-cols-fr grid-flow-col', className)}>
      {hours.map(hour => {
        const verdict = VERDICTS[flyVerdict(hour)]
        const flag = ribbon(hour.wind)
        return (
          <li key={hour.time} className={`tone-${verdict.tone} min-w-0`}>
            <svg viewBox="0 0 66 100" aria-hidden="true" className="block w-full overflow-visible">
              <path d={ribbon(hour.gust)} fill="none" stroke="rgb(var(--ink))" strokeOpacity="0.18" strokeWidth="13" />
              <path d={`M${MAST.x} ${MAST.top}V${MAST.bottom}`} stroke="rgb(var(--ink))" strokeWidth="3.5" strokeLinecap="round" />
              <path d={flag} fill="none" stroke="rgb(var(--ink))" strokeWidth="17" />
              <path d={flag} fill="none" stroke="rgb(var(--cloth))" strokeWidth="13" />
              <circle cx={MAST.x} cy={MAST.top} r="4" fill="rgb(var(--ink))" />
            </svg>
            <span className="data block text-[clamp(1.05rem,1.7vw,1.6rem)] leading-none">{Math.round(hour.wind)}</span>
            <span className="narrow block text-xs leading-tight sm:text-sm">{hourLabel(hour.time)}</span>
            <span className="sr-only">
              , {Math.round(hour.wind)} kilometres an hour, gusting {Math.round(hour.gust)}. {verdict.word}.
            </span>
          </li>
        )
      })}
    </ol>
  )
}
