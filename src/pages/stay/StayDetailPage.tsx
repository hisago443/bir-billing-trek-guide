import { useParams } from 'react-router-dom'
import { Checked } from '@/components/page/Checked'
import { Masthead } from '@/components/page/Masthead'
import { Meta } from '@/components/page/Meta'
import { NearList } from '@/components/page/NearList'
import { Onward } from '@/components/page/Onward'
import { Outside } from '@/components/page/Outside'
import { Slip } from '@/components/page/Slip'
import { Story, Ticks } from '@/components/page/Story'
import { areaById } from '@/content/areas'
import { CAFES } from '@/content/cafes'
import { STAY_KINDS, STAYS, STAYS_CHECKED, stayBySlug, type Stay } from '@/content/stays'
import { nearest } from '@/lib/nearby'
import NotFoundPage from '@/pages/NotFoundPage'
import { Permit } from './Permit'

/** Beyond this, "cafés nearby" would be a joke. */
const WALK_TO_DINNER_KM = 3

export default function StayDetailPage() {
  const stay = stayBySlug(useParams().slug)
  if (!stay) return <NotFoundPage what="place to stay" />
  const area = areaById(stay.area)
  const dinner = nearest(stay, CAFES, 3).filter(({ km }) => km <= WALK_TO_DINNER_KM)
  return (
    <>
      <Meta title={stay.name} description={`${stay.line} ${STAY_KINDS[stay.kind]} in ${area.name}. ${stay.price}.`} />
      <Masthead tone="stay" back={{ to: '/stay', label: 'All places to stay' }} title={stay.name} lede={stay.line} aside={<PriceCard stay={stay} />} />
      <Story
        body={stay.body}
        aside={
          <>
            <Slip title="Ask them">
              <p>{stay.ask}</p>
            </Slip>
            {stay.permit && <Permit />}
            <Outside query={`${stay.name}, Bir, Himachal Pradesh`} site={stay.site} instagram={stay.instagram} />
          </>
        }
      >
        <div className="mt-10 max-w-[42rem] space-y-12">
          <Ticks title="What it has going for it" items={stay.good} />
          <section>
            <h2 className="text-sub">
              {area.name}, {stay.altitude.toLocaleString('en-IN')} m
            </h2>
            <p className="mt-2 leading-snug">{stay.where}.</p>
            <p className="mt-2 leading-snug">{area.line}</p>
          </section>
          {dinner.length > 0 && <NearList title="Dinner" items={dinner} under="/eat" />}
        </div>
      </Story>
      <div className="page-x pb-section">
        <Checked on={STAYS_CHECKED}>Ask for the price in writing before you travel, and again if it is a holiday week.</Checked>
      </div>
      <Onward
        title="Or sleep somewhere else"
        links={nearest(stay, STAYS, 2).map(({ item }, i) => ({ to: `/stay/${item.slug}`, title: item.name, hint: item.line, tone: i ? 'walk' : 'stay' }))}
      />
    </>
  )
}

function PriceCard({ stay }: { stay: Stay }) {
  return (
    <section className="border-[3px] border-ink bg-white px-6 pb-5 pt-5">
      <h2 className="label">{STAY_KINDS[stay.kind]}</h2>
      {stay.low !== null ? (
        <>
          <p className="data mt-1 text-[clamp(2.4rem,4vw,3.6rem)] leading-none">₹{stay.low.toLocaleString('en-IN')}</p>
          <p className="mt-1 font-semibold">for {stay.lowBuys}</p>
        </>
      ) : (
        <p className="mt-1 font-display text-head font-bold">Ask for the price</p>
      )}
      <p className="mt-3 border-t-2 border-ink pt-3 leading-snug">{stay.price}</p>
    </section>
  )
}
