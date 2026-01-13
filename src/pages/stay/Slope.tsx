import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { Band, Head } from '@/components/page/Band'
import { AREAS } from '@/content/areas'
import { STAYS } from '@/content/stays'

const DOWNHILL = [...AREAS].sort((a, b) => b.altitude - a.altitude)
const LOWEST = DOWNHILL[DOWNHILL.length - 1].altitude
const RISE = DOWNHILL[0].altitude - LOWEST

function bedsLabel(count: number): string {
  if (!count) return ''
  return count === 1 ? 'See the one we know' : `See ${count} places`
}

/** Eight parts of Bir, from the top of the hill to the bottom. */
export function Slope() {
  return (
    <Band id="areas" surface="tint" aria-labelledby="areas-title">
      <Head id="areas-title" title="First pick a height">
        <p>Top of the list is top of the hill. If you have no car, no scooter and a heavy bag, start reading from the bottom.</p>
      </Head>
      <ol className="border-b-2 border-ink">
        {DOWNHILL.map(area => {
          const beds = STAYS.filter(stay => stay.area === area.id).length
          return (
            <li key={area.id} className="rung" style={{ '--up': (area.altitude - LOWEST) / RISE } as CSSProperties}>
              <p className="rung-height data">{area.altitude.toLocaleString('en-IN')} m</p>
              <h3 className="text-head">{area.name}</h3>
              <div className="max-w-measure leading-snug">
                <p>{area.line}</p>
                <p className="mt-1.5">
                  <strong>Good for:</strong> {area.suits}
                </p>
              </div>
              <p className="narrow font-semibold leading-snug lg:text-right">
                {beds > 0 ? (
                  <Link to={`/stay?area=${area.id}#beds`} className="underline decoration-2 underline-offset-4 hover:decoration-4">
                    {bedsLabel(beds)}
                    <span className="sr-only"> in {area.name}</span>
                  </Link>
                ) : (
                  'None we could confirm yet'
                )}
              </p>
            </li>
          )
        })}
      </ol>
    </Band>
  )
}
