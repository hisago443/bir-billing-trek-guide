import { useParams } from 'react-router-dom'
import { Checked } from '@/components/page/Checked'
import { Facts } from '@/components/page/Facts'
import { Masthead } from '@/components/page/Masthead'
import { Meta } from '@/components/page/Meta'
import { NoticeSlip, noticeToday } from '@/components/page/NoticeSlip'
import { Onward, type OnwardLink } from '@/components/page/Onward'
import { Outside } from '@/components/page/Outside'
import { Slip } from '@/components/page/Slip'
import { Story, Ticks } from '@/components/page/Story'
import { Film } from '@/components/ui/Film'
import { Photo } from '@/components/ui/Photo'
import { FESTIVALS } from '@/content/festivals'
import { TREK_BAN, TREK_BAN_LINE } from '@/content/notices'
import { PLACES, PLACES_CHECKED, placeBySlug, type Place } from '@/content/places'
import { useBirTime } from '@/lib/clock'
import { isPast } from '@/lib/festivals'
import { nearest } from '@/lib/nearby'
import NotFoundPage from '@/pages/NotFoundPage'

/** The page elsewhere on this site that a place leads to, where there is an obvious one. */
const LEADS_TO: Record<string, OnwardLink> = {
  gunehar: { to: '/walk/gunehar-waterfall', title: 'The waterfall', hint: 'Where the lane ends and the boulders begin.', tone: 'walk' },
  'billing-meadow': { to: '/walk/bir-to-billing', title: 'Walk up', hint: 'A thousand metres of climb, no bends.', tone: 'walk' },
  rajgundha: { to: '/walk/billing-to-rajgundha', title: 'Walk there', hint: 'Over Chhina Pass from Billing.', tone: 'walk' },
  'barot-valley': { to: '/walk/rajgundha-to-barot', title: 'Walk there', hint: 'By the back door, from Rajgundha.', tone: 'walk' },
  mcleodganj: { to: '/pray', title: 'Closer to home', hint: 'The monasteries in Bir itself.', tone: 'pray' },
}

export default function PlacePage() {
  const place = placeBySlug(useParams().slug)
  const today = useBirTime().iso.slice(0, 10)
  if (!place) return <NotFoundPage what="place" />
  const feasts = FESTIVALS.filter(festival => festival.to === `/places/${place.slug}`)
  const affected = place.altitude >= TREK_BAN_LINE && noticeToday(TREK_BAN) !== 'gone'
  return (
    <div className={`tone-${place.tone}`}>
      <Meta title={place.name} description={`${place.line} ${place.km} km from Bir. ${place.drive}.`} />
      <Masthead
        tone={place.tone}
        back={{ to: '/places', label: 'All places' }}
        title={place.name}
        lede={place.opening}
        aside={place.film ? <Film id={place.film} ratio={4 / 3} /> : place.photo && <Photo id={place.photo} sizes="(min-width: 1024px) 40vw, 100vw" ratio={4 / 3} priority className="edge-to-edge" />}
      />
      <div className="page-x pt-section">
        {affected && <NoticeSlip className="mb-12 max-w-[52rem]" />}
        <Facts
          size="text"
          items={[
            { label: 'By road', value: `${place.km} km`, note: place.drive },
            { label: 'Height', value: `${place.altitude.toLocaleString('en-IN')} m` },
            ...place.facts,
          ]}
        />
      </div>
      <Story
        body={place.body}
        unsure={place.unsure}
        aside={
          <>
            <Slip title="Skip it if" tone={place.tone === 'pray' ? 'stay' : undefined}>
              <p>{place.skipIf}</p>
            </Slip>
            <Ticks title="When" items={[place.season]} />
            {feasts.map(feast => (
              <Ticks key={feast.id} title={feast.name} items={[isPast(feast, today) ? feast.line : `${feast.when}. ${feast.text}`]} />
            ))}
            <Outside query={`${place.name}, Himachal Pradesh`} site={place.site} siteLabel="Official page" />
          </>
        }
      />
      <div className="page-x pb-section">
        <Checked on={PLACES_CHECKED} sources={place.sources} />
      </div>
      <Onward title="While you are out that way" links={onward(place)} />
    </div>
  )
}

function onward(place: Place): readonly OnwardLink[] {
  const lead = LEADS_TO[place.slug]
  const others = nearest(place, PLACES, 2).map(({ item }) => ({ to: `/places/${item.slug}`, title: item.name, hint: item.line, tone: item.tone }))
  return lead ? [lead, ...others] : others
}
