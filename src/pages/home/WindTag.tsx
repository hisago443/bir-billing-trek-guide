import { Link } from 'react-router-dom'
import { isoClock } from '@/lib/clock'
import type { WeatherState } from '@/lib/weather'
import { compass, windWords } from '@/lib/wind'

/** The live reading behind the moving flags. */
export function WindTag({ state }: { state: WeatherState }) {
  const now = state.weather?.now
  return (
    <Link to="/today" viewTransition className="stitched block w-[15.5rem] rounded-[3px] bg-paper px-5 pb-4 pt-4 text-ink">
      {now ? (
        <>
          <span className="data flex items-baseline gap-1.5 text-[3.6rem] leading-[0.85]">
            {Math.round(now.wind)}
            <span className="text-[1.6rem]">km/h</span>
            <WindArrow from={now.from} />
          </span>
          <span className="narrow mt-3 block text-sm leading-snug">
            {capitalise(windWords(now.wind))} from the {compass(now.from)} at the Billing take-off, says the weather model at{' '}
            {isoClock(now.time)}. The flags are moving in it.
          </span>
        </>
      ) : (
        <span className="narrow block text-sm leading-snug">
          {state.status === 'loading'
            ? 'Asking the wind at Billing what it is doing.'
            : 'The weather feed is not answering, so the flags are moving in a typical morning breeze.'}
        </span>
      )}
    </Link>
  )
}

const capitalise = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

/** Points the way the air is going. */
function WindArrow({ from }: { from: number }) {
  return (
    <svg viewBox="0 0 24 24" className="ml-auto h-9 w-9 self-center" aria-hidden="true" style={{ transform: `rotate(${from + 180}deg)` }}>
      <path d="M12 2L19 21L12 16.5L5 21Z" fill="currentColor" />
    </svg>
  )
}
