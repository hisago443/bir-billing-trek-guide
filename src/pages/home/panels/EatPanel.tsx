import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CordSlider } from '@/components/page/CordSlider'
import { ActionLink } from '@/components/ui/Action'
import { Emblem } from '@/components/ui/Emblem'
import { CAFES } from '@/content/cafes'
import { useBirTime } from '@/lib/clock'
import { isOpen, shortClock, statusLine, WEEKDAYS } from '@/lib/hours'
import { Panel } from './Panel'
import './eat-panel.css'

const DAY = { first: 7 * 60, last: 23 * 60, step: 15 }

export function EatPanel() {
  return (
    <Panel
      id="eat"
      lede="Tibetan noodles, steamed hill buns, trout, and a dosa two thousand kilometres from home. Mind the Wednesdays, when four kitchens shut at once and the blueberry cheesecake goes with them."
      actions={
        <>
          <ActionLink to="/eat">All {CAFES.length} cafés</ActionLink>
          <Link to="/eat#words" viewTransition className="link">
            What is a siddu?
          </Link>
        </>
      }
    >
      <div aria-hidden="true" className="eat-panel-art">
        <Emblem id="eat" className="w-full" />
      </div>
      <OpenNow />
    </Panel>
  )
}

/** Every café by name, struck through when it is shut. Pull the flag to move the clock. */
function OpenNow() {
  const now = useBirTime()
  const [picked, setPicked] = useState<number | null>(null)
  const minute = picked ?? Math.min(DAY.last, Math.max(DAY.first, now.ofDay))
  const open = CAFES.filter(cafe => isOpen(cafe.hours, now.weekday, minute))

  return (
    <section aria-labelledby="open-now" className="relative z-[1] flex flex-col lg:h-full">
      <h3 id="open-now" className="text-sub" aria-live="polite">
        {open.length === 0 ? 'Nobody is' : `${open.length} of ${CAFES.length}`} open at {shortClock(minute)} on {WEEKDAYS[now.weekday]}
      </h3>
      <ul className="eat-panel-names">
        {CAFES.map(cafe => (
          <li key={cafe.slug} className={isOpen(cafe.hours, now.weekday, minute) ? undefined : 'eat-panel-shut'}>
            <Link to={`/eat/${cafe.slug}`} viewTransition>
              {cafe.name}
              <span className="sr-only">, {statusLine(cafe.hours, { weekday: now.weekday, ofDay: minute })}</span>
            </Link>
          </li>
        ))}
      </ul>
      <CordSlider
        label="Pull the flag to change the time"
        min={DAY.first}
        max={DAY.last}
        step={DAY.step}
        value={Math.round(minute / DAY.step) * DAY.step}
        onChange={setPicked}
        format={shortClock}
        className="mt-auto"
      />
    </section>
  )
}
