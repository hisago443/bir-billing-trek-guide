import clsx from 'clsx'
import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { noticeToday } from '@/components/page/NoticeSlip'
import { ActionLink } from '@/components/ui/Action'
import { TREK_BAN, TREK_BAN_LINE } from '@/content/notices'
import { heightAt, LONG_PATH } from '@/content/terrain/longPath'
import { Panel } from './Panel'
import './walk-panel.css'

interface Stop {
  km: number
  name: string
  altitude: number
  line: string
}

const STOPS: readonly Stop[] = [
  { km: 0, name: 'Bir', altitude: 1553, line: 'Lace your boots, fill your bottle, and pull the flag up the hill.' },
  { km: 2.9, name: 'Billing', altitude: 2380, line: 'Straight up through the trees to the take-off meadow. There is tea at the top, and a shared jeep down if your knees vote for it.' },
  { km: 9, name: 'Chhina Pass', altitude: 2730, line: 'The track tips over into the next valley and Bir disappears behind you. There is a tea stall in season. The side trail to Hanumangarh starts here.' },
  { km: 12.9, name: 'Rajgundha', altitude: 2500, line: 'Fields, a few guesthouses, barely any signal. Most people stop here for a night and wish they had said two.' },
  { km: 20.5, name: 'Palachak', altitude: 2680, line: 'A herders’ meadow by the Uhl river. After this the valley stops being kind.' },
  { km: 29.4, name: 'Panihartu', altitude: 3570, line: 'Above the last trees, and the last sensible place to put a tent. The pass is another 1,150 metres up.' },
  { km: 34, name: 'Thamsar Pass', altitude: 4720, line: 'Under snow for most of the year. This is where a walk becomes an expedition: guide, tent, weather window.' },
  { km: 48.3, name: 'Bara Bhangal', altitude: 2530, line: 'The village on the far side, days from the nearest road. Shepherds do this every summer, with the sheep.' },
]

const FIRST_LOOK = 12.9
const BAN = noticeToday(TREK_BAN)
const SCALE = { width: 1000, height: 100, low: 1300, high: 4900 }

const xOf = (km: number) => (km / LONG_PATH.length) * SCALE.width
const yOf = (metres: number) => ((SCALE.high - metres) / (SCALE.high - SCALE.low)) * SCALE.height
const EDGE = `M${LONG_PATH.points.map(([km, metres]) => `${xOf(km).toFixed(1)} ${yOf(metres).toFixed(2)}`).join('L')}`
/** The same hill as a CSS shape, so that the carved lines inside it never get stretched. */
const HILL = `polygon(0 100%, ${LONG_PATH.points.map(([km, metres]) => `${((km / LONG_PATH.length) * 100).toFixed(2)}% ${yOf(metres).toFixed(2)}%`).join(', ')}, 100% 100%)`

/** The last place you passed on the way to this kilometre. */
const lastStop = (km: number): Stop => STOPS.filter(stop => stop.km <= km + 0.15).at(-1) ?? STOPS[0]

export function WalkPanel() {
  const [km, setKm] = useState(FIRST_LOOK)
  const stop = lastStop(km)
  return (
    <Panel
      id="walk"
      lede="One path leaves the back of the village and does not stop for forty-eight kilometres. Everybody turns round somewhere on it. The only question is where."
      actions={
        <>
          <ActionLink to="/walk">Pick a walk</ActionLink>
          <Link to="/walk#ready" viewTransition className="link">
            What to carry
          </Link>
        </>
      }
    >
      <section aria-label="How far will you go?" className="walk-stop">
        <h3 className="text-title">{stop.name}</h3>
        <p className="data mt-1 text-[1.35rem]">
          {km.toFixed(km < 10 ? 1 : 0)} km from Bir, {(Math.round(heightAt(km) / 10) * 10).toLocaleString('en-IN')} m up
        </p>
        <p className="mt-3 max-w-[29rem] text-lede font-medium leading-snug">{stop.line}</p>
        {BAN !== 'gone' && heightAt(km) >= TREK_BAN_LINE && (
          <p className="narrow mt-3 w-fit bg-ink px-3 pb-1.5 pt-2 font-semibold leading-snug text-white">
            {BAN === 'in-force' ? 'Closed this winter by order, above 2,500 m.' : 'Above 2,500 m, ask first whether the winter order still stands.'}
          </p>
        )}
      </section>
      <LongPath km={km} onChange={setKm} current={stop} />
    </Panel>
  )
}

function LongPath({ km, onChange, current }: { km: number; onChange: (km: number) => void; current: Stop }) {
  const left = `${(km / LONG_PATH.length) * 100}%`
  return (
    <div className="walk-path">
      <div aria-hidden="true" className="walk-hill" style={{ clipPath: HILL, '--walked': left } as CSSProperties} />
      <svg viewBox={`0 0 ${SCALE.width} ${SCALE.height}`} preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
        <path d={EDGE} className="walk-edge" />
      </svg>
      <ul aria-hidden="true" className="walk-stops">
        {STOPS.slice(1).map(stop => (
          <li key={stop.name} className={clsx(stop === current && 'walk-stops-now')} style={{ left: `${(stop.km / LONG_PATH.length) * 100}%`, bottom: `${100 - yOf(stop.altitude)}%` }}>
            {stop.name}
          </li>
        ))}
      </ul>
      <span aria-hidden="true" className="walk-flag" style={{ left, bottom: `${100 - yOf(heightAt(km))}%` }} />
      <input
        type="range"
        min={0}
        max={LONG_PATH.length}
        step={0.1}
        value={km}
        onChange={event => onChange(Number(event.target.value))}
        aria-label="Kilometres from Bir"
        aria-valuetext={`${km.toFixed(1)} kilometres, past ${current.name}`}
        className="walk-range"
      />
    </div>
  )
}
