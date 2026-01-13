import clsx from 'clsx'
import { Link } from 'react-router-dom'
import { Head } from '@/components/page/Band'
import { Checked } from '@/components/page/Checked'
import { FESTIVALS, FESTIVALS_CHECKED, type Certainty, type Festival } from '@/content/festivals'
import { MONTHS } from '@/content/months'
import type { Source } from '@/content/sources'
import { useBirTime } from '@/lib/clock'
import { countdown, fromMonth, isPast } from '@/lib/festivals'

const SURE: Record<Certainty, string> = {
  fixed: 'The date is settled.',
  'worked out': 'Our best reckoning. Check before you book.',
  'ask first': 'Not announced. Ask first.',
}

const SOURCES: readonly Source[] = [...new Map(FESTIVALS.flatMap(f => f.sources).map(source => [source.href, source])).values()]

/** Twelve months of feasts, starting with whichever is next. */
export function Year() {
  const { month, iso } = useBirTime()
  const today = iso.slice(0, 10)
  return (
    <section id="year" aria-labelledby="year-title" className="page-x py-section">
      <Head id="year-title" title="The year, starting now">
        <p>Tibetan, Hindu and simply local. Many move with the moon, so each one says how sure of its date we are.</p>
      </Head>
      <ol className="border-b-2 border-ink">
        {fromMonth(FESTIVALS, month, today).map(festival => (
          <Feast key={festival.id} festival={festival} today={today} />
        ))}
      </ol>
      <Checked on={FESTIVALS_CHECKED} sources={SOURCES} className="mt-8" />
    </section>
  )
}

function Feast({ festival, today }: { festival: Festival; today: string }) {
  const past = isPast(festival, today)
  const wait = countdown(festival, today)
  const monthName = MONTHS[festival.month - 1].name
  return (
    <li className="feast">
      <p aria-hidden="true" className={clsx(`tone-${festival.tone}`, 'feast-month cloth frayed hemmed')}>
        {monthName.slice(0, 3)}
      </p>
      <div>
        <h3 className="text-head">{festival.name}</h3>
        <p className="mt-1.5 font-semibold leading-snug">{past ? `Usually around ${monthName}` : festival.when}</p>
        <p className="narrow mt-1 leading-snug">
          {festival.to ? (
            <Link to={festival.to} viewTransition className="underline decoration-2 underline-offset-4 hover:decoration-4">
              {festival.where}
            </Link>
          ) : (
            festival.where
          )}
        </p>
        <p className="narrow mt-3 text-sm leading-snug">
          {wait && <strong>{wait}. </strong>}
          {past ? 'The last one has been, and we have not worked out the next.' : SURE[festival.certainty]}
        </p>
      </div>
      <div className="max-w-measure">
        <p className="text-lede font-medium leading-snug">{festival.line}</p>
        <p className="mt-2 leading-snug">{festival.text}</p>
      </div>
    </li>
  )
}
