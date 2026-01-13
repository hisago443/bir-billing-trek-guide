import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { Cord } from '@/components/ui/Cord'
import { FLYING_SEASONS, MONTHS } from '@/content/months'
import { useBirTime } from '@/lib/clock'
import './year-line.css'

/** Twelve flags, one a month, coloured by whether you can fly. Each opens that month's page section. */
export function YearLine() {
  const { month } = useBirTime()
  return (
    <div className="year-line">
      <Cord sag={22} className="absolute inset-x-0 top-0 z-[1]" />
      <ol className="year-flags">
        {MONTHS.map((entry, i) => {
          const season = FLYING_SEASONS[entry.flying]
          return (
            <li key={entry.id} className="sways" style={{ '--i': i } as CSSProperties}>
              <Link to={`/when-to-go#${entry.id}`} viewTransition className={`tone-${season.tone} year-flag cloth frayed hemmed`}>
                <span className="font-display text-[clamp(1.1rem,1.7vw,1.7rem)] font-extrabold leading-none">
                  {entry.name.slice(0, 3)}
                  <span className="sr-only">{entry.name.slice(3)}</span>
                </span>
                <span className="narrow text-sm font-semibold leading-tight">{season.word}</span>
                {i === month - 1 && <span className="narrow text-sm font-bold leading-tight underline underline-offset-2">Now</span>}
              </Link>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
