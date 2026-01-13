import { useMemo, useRef, type CSSProperties } from 'react'
import { FlightDrawing } from '@/components/live/FlightDrawing'
import { altitudeAt } from '@/components/live/flightPath'
import { FLIGHT_STEPS } from '@/content/flying'
import { useDesktop } from '@/lib/media'
import { through, useScrollShare } from '@/lib/scroll'
import './descent.css'

const FLIGHT_MINUTES = 17
/** The glider is drawn hanging a little above the ground; the altimeter reads the ground at both ends. */
const SEAT = 14

/** Turns "how far through the text" into "how far through the flight", step by step. */
function flownAt(share: number): number {
  const at = share * (FLIGHT_STEPS.length - 1)
  const i = Math.min(FLIGHT_STEPS.length - 2, Math.floor(at))
  const from = FLIGHT_STEPS[i].flown
  return from + (FLIGHT_STEPS[i + 1].flown - from) * (at - i)
}

/** A first flight told on the way down. The drawing stays put; the glider follows your scrolling. */
export function Descent() {
  const scene = useRef<HTMLDivElement>(null)
  const share = useScrollShare(scene, through)
  const flown = flownAt(share)
  const wide = useDesktop()
  const altitude = useMemo(() => Math.round((altitudeAt(flown) - SEAT) / 10) * 10, [flown])

  return (
    <section aria-labelledby="descent" className="descent" ref={scene}>
      <div className="descent-stage" aria-hidden="true">
        <div className="descent-meter">
          <p className="descent-altitude data">{altitude.toLocaleString('en-IN')} m</p>
          <p className="narrow font-semibold">
            {flown <= 0 ? 'Still on the ground' : flown >= 1 ? 'Down, after about a quarter of an hour' : `Minute ${Math.max(1, Math.round(flown * FLIGHT_MINUTES))}`}
          </p>
        </div>
        <FlightDrawing progress={flown} fit="meet" names={wide} className="descent-drawing" />
      </div>
      <h2 id="descent" className="sr-only">
        A first flight, from the meadow to the field
      </h2>
      <ol className="descent-steps">
        {FLIGHT_STEPS.map((step, i) => (
          <li key={step.id} className="descent-step" style={{ '--i': i } as CSSProperties}>
            <div className="descent-card">
              <h3 className="text-head">{step.title}</h3>
              <p className="mt-2 leading-relaxed">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
