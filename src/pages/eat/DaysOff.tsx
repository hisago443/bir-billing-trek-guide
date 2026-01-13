import clsx from 'clsx'
import { Link } from 'react-router-dom'
import { Band, Head } from '@/components/page/Band'
import { CAFES } from '@/content/cafes'
import { useBirTime } from '@/lib/clock'
import { WEEKDAYS } from '@/lib/hours'

const RESTING = CAFES.filter(cafe => cafe.hours.some(day => day === null))
const WEEK = [1, 2, 3, 4, 5, 6, 0] as const

/** Who takes which day off, on one card. */
export function DaysOff() {
  const { weekday } = useBirTime()
  return (
    <Band surface="tint" aria-labelledby="days-off">
      <Head id="days-off" title="Everybody needs a day off. Mostly Wednesday.">
        <p>
          The other {CAFES.length - RESTING.length} say they open all week. Before a long walk for a particular cake, check this first.
        </p>
      </Head>
      <div className="relative -mx-gutter overflow-x-auto px-gutter" tabIndex={0} role="region" aria-label="Table of days off">
        <table className="shut-table">
          <thead>
            <tr>
              <td />
              {WEEK.map(day => (
                <th key={day} scope="col" className={clsx(day === weekday && 'shut-today')}>
                  {WEEKDAYS[day].slice(0, 3)}
                  <span className="sr-only">{WEEKDAYS[day].slice(3)}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {RESTING.map(cafe => (
              <tr key={cafe.slug}>
                <th scope="row">
                  <Link to={`/eat/${cafe.slug}`} viewTransition className="underline-offset-4 hover:underline">
                    {cafe.name}
                  </Link>
                </th>
                {WEEK.map(day =>
                  cafe.hours[day] ? (
                    <td key={day} className="cloth">
                      <span className="sr-only">Open</span>
                    </td>
                  ) : (
                    <td key={day} className="is-shut">
                      Shut
                    </td>
                  ),
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Band>
  )
}
