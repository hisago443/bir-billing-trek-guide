import { useParams } from 'react-router-dom'
import { Checked } from '@/components/page/Checked'
import { Facts } from '@/components/page/Facts'
import { Lines } from '@/components/page/Lines'
import { Masthead } from '@/components/page/Masthead'
import { Meta } from '@/components/page/Meta'
import { NearList } from '@/components/page/NearList'
import { Onward } from '@/components/page/Onward'
import { Outside } from '@/components/page/Outside'
import { Slip } from '@/components/page/Slip'
import { Story, Ticks } from '@/components/page/Story'
import { Photo } from '@/components/ui/Photo'
import { FESTIVALS } from '@/content/festivals'
import { MONASTERIES, MONASTERIES_CHECKED, monasteryBySlug } from '@/content/monasteries'
import { useBirTime } from '@/lib/clock'
import { isPast } from '@/lib/festivals'
import { nearest } from '@/lib/nearby'
import NotFoundPage from '@/pages/NotFoundPage'

export default function MonasteryPage() {
  const place = monasteryBySlug(useParams().slug)
  const today = useBirTime().iso.slice(0, 10)
  if (!place) return <NotFoundPage what="monastery" />
  const feasts = FESTIVALS.filter(festival => festival.to === `/pray/${place.slug}`)
  return (
    <>
      <Meta title={place.name} description={`${place.line} ${place.where}. How to visit, what to look for, and how to behave.`} />
      <Masthead
        tone="pray"
        back={{ to: '/pray', label: 'All monasteries' }}
        title={place.name}
        lede={place.opening}
        aside={place.photo && <Photo id={place.photo} sizes="(min-width: 1024px) 40vw, 100vw" ratio={4 / 3} priority className="edge-to-edge" />}
      />
      <div className="page-x pt-section">
        <Facts
          size="text"
          items={[
            { label: 'Hours', value: place.visit.hours },
            { label: 'Cost', value: place.visit.cost },
            { label: 'Going in', value: place.visit.goingIn },
            { label: 'Getting there', value: place.visit.onFoot },
          ]}
        />
      </div>
      <Story
        body={place.body}
        unsure={place.unsure}
        aside={
          <>
            <Ticks title="Look for" items={place.look} />
            {feasts.map(feast => (
              <Slip key={feast.id} title={feast.name} tone="stay">
                <p>
                  {!isPast(feast, today) && <strong>{feast.when}. </strong>}
                  {feast.text}
                </p>
              </Slip>
            ))}
            <Outside query={`${place.name}, Himachal Pradesh`} site={place.site} />
          </>
        }
      >
        <Lines
          className="mt-10 max-w-[42rem]"
          items={[
            { label: 'Where', value: place.where },
            { label: 'Tradition', value: place.school },
            { label: 'Also called', value: place.aka.join(', ') },
          ]}
        />
        <div className="mt-12 max-w-[42rem]">
          <NearList title="Closest to it" items={nearest(place, MONASTERIES, 3)} under="/pray" />
        </div>
      </Story>
      <div className="page-x pb-section">
        <Checked on={MONASTERIES_CHECKED} sources={place.sources} />
      </div>
      <Onward
        links={[
          { to: '/pray#manners', title: 'Before you go in', hint: 'Shoes, feet, cameras and which way to walk.', tone: 'stay' },
          { to: '/pray#year', title: 'Festival dates', hint: 'What is on, and how sure we are.', tone: 'eat' },
        ]}
      />
    </>
  )
}
