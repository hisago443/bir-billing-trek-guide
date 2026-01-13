import clsx from 'clsx'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Head } from '@/components/page/Band'
import { Choice, type Option } from '@/components/page/Choice'
import { noticeToday } from '@/components/page/NoticeSlip'
import { TREK_BAN, TREK_BAN_LINE } from '@/content/notices'
import { GROUND, isAboveBanLine, LEGS, WALKS, walkShape, type Walk } from '@/content/walks'
import { down, edgeOf, HEIGHT, SHARED, WIDTH } from './profile'

type Length = 'all' | 'day' | 'nights' | 'low'

const LengthChoice = Choice<Length>

const TESTS: Record<Length, (walk: Walk) => boolean> = {
  all: () => true,
  day: walk => walk.days === 1,
  nights: walk => walk.days > 1,
  low: walk => !isAboveBanLine(walk),
}

export function WalkList() {
  const [length, setLength] = useState<Length>('all')
  const ban = noticeToday(TREK_BAN)
  const options: readonly Option<Length>[] = [
    { id: 'all', label: `All ${WALKS.length}` },
    { id: 'day', label: 'A day or less' },
    { id: 'nights', label: 'Several days' },
    { id: 'low', label: 'Below 2,500 m' },
  ]
  const shown = WALKS.filter(TESTS[length])
  return (
    <section id="walks" aria-labelledby="walks-title" className="page-x py-section">
      <Head id="walks-title" title="Nine walks, one ruler">
        <p>
          Every shape below uses the same scale for height, so a hill that looks small is small. The widths are stretched to fit; read the kilometres.
          {ban !== 'gone' && ' The dashed line is 2,500 metres, where the winter order begins.'}
        </p>
      </Head>
      <LengthChoice legend="How long have you got?" name="walk-length" options={options} value={length} onChange={setLength} className="mb-8" />
      <p className="sr-only" aria-live="polite">
        {shown.length} walks shown
      </p>
      <ul className="border-b-2 border-ink">
        {shown.map(walk => (
          <Trail key={walk.slug} walk={walk} ban={ban !== 'gone'} closed={ban === 'in-force' && isAboveBanLine(walk)} />
        ))}
      </ul>
    </section>
  )
}

function Trail({ walk, ban, closed }: { walk: Walk; ban: boolean; closed: boolean }) {
  const edge = edgeOf(walkShape(walk).profile, SHARED)
  return (
    <li>
      <Link to={`/walk/${walk.slug}`} viewTransition className={clsx('trail', closed && 'trail-closed')}>
        <div className="trail-words">
          <h3 className="text-head">{walk.name}</h3>
          <p className="mt-2 max-w-measure leading-snug">{walk.line}</p>
          <p className="narrow mt-3 text-sm font-semibold">
            {GROUND[walk.ground]}. {LEGS[walk.legs]}.
          </p>
          {closed && <p className="narrow mt-3 w-fit bg-ink px-3 pb-1 pt-1.5 text-sm font-semibold text-white">Closed this winter by order</p>}
        </div>
        <div className="trail-shape lg:order-none" aria-hidden="true">
          <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none">
            <path d={`M0 ${HEIGHT}L${edge}L${WIDTH} ${HEIGHT}Z`} className="trail-ground" />
            <path d={`M${edge}`} className="trail-edge" />
          </svg>
          {ban && <span className="trail-line" style={{ top: `${down(TREK_BAN_LINE, SHARED)}%` }} />}
        </div>
        <div className="flex flex-wrap items-baseline gap-x-5 pb-5 pt-2 lg:block lg:pt-0 lg:text-right">
          <p className="data text-[1.6rem] leading-tight">{walk.top.toLocaleString('en-IN')} m</p>
          <p className="narrow text-sm font-semibold leading-snug">at the highest</p>
          <p className="narrow w-full leading-snug lg:mt-3">{walk.total}</p>
          <p className="narrow w-full leading-snug lg:mt-1">{walk.time}</p>
        </div>
      </Link>
    </li>
  )
}
