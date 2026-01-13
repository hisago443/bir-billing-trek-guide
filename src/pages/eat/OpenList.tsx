import { useState } from 'react'
import { Head } from '@/components/page/Band'
import { Choice, type Option } from '@/components/page/Choice'
import { CordSlider } from '@/components/page/CordSlider'
import { Row, Rows } from '@/components/page/Rows'
import { AREAS, areaById, type AreaId } from '@/content/areas'
import { CAFES, type Cafe } from '@/content/cafes'
import { useBirTime } from '@/lib/clock'
import { isOpen, shortClock, statusLine, WEEKDAYS } from '@/lib/hours'

const DAY = { first: 0, last: 24 * 60 - 15, step: 15 }

type Where = 'all' | AreaId
const AreaChoice = Choice<Where>
const AREA_OPTIONS: readonly Option<Where>[] = [
  { id: 'all', label: 'Anywhere' },
  ...AREAS.filter(area => CAFES.some(cafe => cafe.area === area.id)).map(area => ({ id: area.id, label: area.name })),
]
const DAY_OPTIONS: readonly Option<string>[] = WEEKDAYS.map((name, i) => ({ id: String(i), label: name.slice(0, 3) }))

const clampToDay = (minute: number) => Math.min(DAY.last, Math.max(DAY.first, minute))

/** Every café, open ones first, at whatever hour you ask about. Starts at now. */
export function OpenList() {
  const now = useBirTime()
  const [pickedDay, setDay] = useState<number | null>(null)
  const [pickedMinute, setMinute] = useState<number | null>(null)
  const [where, setWhere] = useState<Where>('all')
  const weekday = pickedDay ?? now.weekday
  const ofDay = pickedMinute ?? (pickedDay === null ? now.ofDay : clampToDay(now.ofDay))
  const asked = pickedDay !== null || pickedMinute !== null

  const cafes = CAFES.filter(cafe => where === 'all' || cafe.area === where)
  const open = cafes.filter(cafe => isOpen(cafe.hours, weekday, ofDay))
  const shut = cafes.filter(cafe => !open.includes(cafe))
  const row = (cafe: Cafe) => (
    <Row
      key={cafe.slug}
      to={`/eat/${cafe.slug}`}
      title={cafe.name}
      line={
        <>
          {cafe.line}
          <span className="narrow block text-sm">{areaById(cafe.area).name}</span>
        </>
      }
      data={statusLine(cafe.hours, { weekday, ofDay })}
      dim={!open.includes(cafe)}
    />
  )

  return (
    <section id="open" aria-labelledby="open-title" className="page-x py-section">
      <Head
        id="open-title"
        title={
          <span aria-live="polite">
            {open.length || 'Nobody'} open {asked ? `at ${shortClock(ofDay)} on ${WEEKDAYS[weekday]}` : 'right now'}
          </span>
        }
      >
        <p>
          {asked ? 'Kitchens often stop before the door shuts.' : `It is ${shortClock(ofDay)} on ${WEEKDAYS[weekday]} in Bir.`} These are usual
          hours, and in winter usual is a loose word.
        </p>
      </Head>
      <div className="mb-10 grid gap-x-14 gap-y-7 lg:grid-cols-2 lg:items-start">
        <div className="space-y-6">
          <Choice legend="Day" showLegend name="eat-day" options={DAY_OPTIONS} value={String(weekday)} onChange={day => setDay(Number(day))} />
          <AreaChoice legend="Part of Bir" showLegend name="eat-area" options={AREA_OPTIONS} value={where} onChange={setWhere} />
        </div>
        <div>
          <CordSlider
            label="Time"
            min={DAY.first}
            max={DAY.last}
            step={DAY.step}
            value={Math.round(clampToDay(ofDay) / DAY.step) * DAY.step}
            onChange={setMinute}
            format={shortClock}
          />
          {asked && (
            <button
              type="button"
              className="link mt-3"
              onClick={() => {
                setDay(null)
                setMinute(null)
              }}
            >
              Back to now
            </button>
          )}
        </div>
      </div>
      <Rows>{[...open, ...shut].map(row)}</Rows>
    </section>
  )
}
