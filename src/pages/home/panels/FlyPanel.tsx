import { useMemo, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FlightDrawing } from '@/components/live/FlightDrawing'
import { WindFlags } from '@/components/live/WindFlags'
import { ActionLink } from '@/components/ui/Action'
import { useBirTime } from '@/lib/clock'
import { arriving, useScrollShare } from '@/lib/scroll'
import { useWeather } from '@/lib/weather'
import { dayOutlook, flyingHours, FLYING_HOURS } from '@/lib/wind'
import { Panel } from './Panel'
import './fly-panel.css'

export function FlyPanel() {
  const box = useRef<HTMLDivElement>(null)
  const progress = useScrollShare(box, arriving)
  return (
    <Panel
      id="fly"
      lede="From a meadow at 2,430 metres to a field a thousand metres below. You run eight steps, sit down on nothing, and for fifteen minutes the loudest thing is your own jacket."
      actions={
        <>
          <ActionLink to="/fly">How a first flight goes</ActionLink>
          <Link to="/fly/learn" viewTransition className="link">
            Learn to fly it yourself
          </Link>
        </>
      }
    >
      <WindToday />
      <div ref={box} className="fly-panel-drawing">
        <FlightDrawing progress={progress} fit="slice" className="h-full w-full" />
      </div>
    </Panel>
  )
}

/** Today's wind at take-off, or tomorrow's once flying has finished. */
function WindToday() {
  const { status, weather } = useWeather()
  const { hours } = useBirTime()
  const day = hours >= FLYING_HOURS.last ? 1 : 0
  const readings = useMemo(() => (weather ? flyingHours(weather, day) : []), [weather, day])

  return (
    <section aria-labelledby="wind-today" className="relative z-[1] lg:justify-self-end lg:w-full lg:max-w-[42rem]">
      <h3 id="wind-today" className="text-sub">
        Wind at take-off, {day ? 'tomorrow' : 'today'}
      </h3>
      {readings.length > 0 ? (
        <>
          <p className="narrow mt-1 leading-snug">{dayOutlook(readings)}</p>
          <WindFlags hours={readings} className="mt-4" />
          <p className="narrow mt-3 text-sm">Kilometres an hour, from a weather model. The pilot at the launch has the last word.</p>
        </>
      ) : (
        <p className="narrow mt-1 min-h-40 leading-snug">
          {status === 'loading' ? 'Asking the weather service.' : 'The weather service is not answering. Try again in a while, or ask any pilot at the landing field.'}
        </p>
      )}
    </section>
  )
}
