import { Link } from 'react-router-dom'
import { clockLabel } from '@/lib/clock'
import { useWeather } from '@/lib/weather'
import { compass, flyVerdict, VERDICTS, windWords } from '@/lib/wind'

/** The wind at take-off in three lines: how much, from where, and what it means. */
export function WindNow() {
  const { status, weather } = useWeather()
  if (!weather) {
    return (
      <p className="narrow min-h-24 font-semibold">
        {status === 'loading' ? 'Asking for the wind at take-off.' : 'No wind reading just now.'}
      </p>
    )
  }
  const { now } = weather
  const verdict = VERDICTS[flyVerdict({ ...now, rainChance: 0 })]
  const readAt = Number(now.time.slice(11, 13)) * 60 + Number(now.time.slice(14, 16))
  return (
    <div>
      <p className="data text-[clamp(2.4rem,4vw,4rem)] leading-[0.9]">
        {Math.round(now.wind)} <span className="text-[0.55em]">km/h</span>
      </p>
      <p className="mt-2 font-semibold leading-snug">
        At take-off, {windWords(now.wind)} from the {compass(now.from)}. {verdict.word}.
      </p>
      <p className="narrow mt-1 text-sm">
        Weather model, {clockLabel(readAt)} in Bir.{' '}
        <Link to="/today" viewTransition className="underline underline-offset-2">
          Hour by hour
        </Link>
      </p>
    </div>
  )
}
