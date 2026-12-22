import { Kora } from '@/components/live/Kora'
import { Band, Head } from '@/components/page/Band'
import { Checked } from '@/components/page/Checked'
import { Meta } from '@/components/page/Meta'
import { Onward } from '@/components/page/Onward'
import { Row, Rows } from '@/components/page/Rows'
import { Photo } from '@/components/ui/Photo'
import { Poster } from '@/components/ui/Poster'
import { Snapshots } from '@/components/ui/Snapshots'
import { FESTIVALS } from '@/content/festivals'
import { MANNERS, MONASTERIES, MONASTERIES_CHECKED, type Monastery } from '@/content/monasteries'
import { useBirTime } from '@/lib/clock'
import { countdown, fromMonth, isPast } from '@/lib/festivals'
import { Year } from './Year'
import './pray.css'

const MONKS = MONASTERIES.filter(place => place.kind === 'monastery')
const SCHOOLS = MONASTERIES.filter(place => place.kind === 'institute')

export default function PrayPage() {
  return (
    <>
      <Meta
        title="Pray: monasteries and festivals around Bir"
        description="Eight monasteries and institutes you may visit around Bir, how to behave in them, and festival dates for the coming year with how sure we are of each."
      />
      <Poster id="pray" photo="monasteryRoofFlags" aside={<NextFeast />}>
        Bir’s monasteries are not sights. They are homes, schools and offices that happen to leave the gate open. Come in quietly and you will be
        treated as a guest.
      </Poster>
      <Gates />
      <Snapshots className="pb-section" ids={['monasteryFront', 'maniStones', 'twoMonks', 'monasteryMarigolds']} />
      <Manners />
      <Year />
      <Morning />
      <div className="page-x py-section">
        <Checked on={MONASTERIES_CHECKED}>
          Most of these places publish no visiting hours, so we have not invented any. Each page lists where its facts came from.
        </Checked>
      </div>
      <Onward
        links={[
          { to: '/walk/sherabling', title: 'Walk to Sherabling', hint: 'Fields, then pines, then horns.', tone: 'walk' },
          { to: '/places/mcleodganj', title: 'McLeod Ganj', hint: 'The bigger Tibetan town, up to three hours away.', tone: 'fly' },
          { to: '/flags', title: 'Hang a flag', hint: 'Leave a wish on the line.', tone: 'stay' },
        ]}
      />
    </>
  )
}

function NextFeast() {
  const { month, iso } = useBirTime()
  const today = iso.slice(0, 10)
  const next = fromMonth(FESTIVALS, month, today).find(festival => festival.next && !isPast(festival, today))
  if (!next) return null
  return (
    <a href="#year" className="block bg-ink px-5 pb-4 pt-5 text-white">
      <span className="data block text-[2.1rem] leading-none">{countdown(next, today)}</span>
      <span className="mt-2 block font-display text-sub">{next.name}</span>
      <span className="mt-1 block leading-snug">
        {next.where}
        {next.certainty !== 'fixed' && ', dates to be confirmed'}
      </span>
    </a>
  )
}

function Gates() {
  return (
    <section aria-labelledby="gates" className="page-x py-section">
      <Head id="gates" title="Five monasteries, three places to learn">
        <p>Chokling, Nyingyang and Dirru are in the colony, a few minutes apart. The others need a walk, a scooter or a taxi.</p>
      </Head>
      <div className="grid gap-y-14">
        <Group title="Monasteries" places={MONKS} />
        <Group title="Institutes" places={SCHOOLS} />
      </div>
    </section>
  )
}

function Group({ title, places }: { title: string; places: readonly Monastery[] }) {
  return (
    <div>
      <h3 className="mb-4 text-sub">{title}</h3>
      <Rows>
        {places.map(place => (
          <Row
            key={place.slug}
            to={`/pray/${place.slug}`}
            title={place.name}
            line={
              <>
                {place.line}
                <span className="narrow block text-sm">{place.where}</span>
              </>
            }
            data={place.kind === 'monastery' && place.school.split(',')[0]}
            tone="stay"
          />
        ))}
      </Rows>
    </div>
  )
}

function Manners() {
  return (
    <Band id="manners" surface="cloth" tone="stay" aria-labelledby="manners-title">
      <div className="grid gap-x-14 gap-y-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <h2 id="manners-title" className="text-title">
            Six things, and you will be fine
          </h2>
          <Kora className="mx-auto mt-10 w-full max-w-[28rem]" />
        </div>
        <dl className="border-b-2 border-ink lg:col-span-7">
          {MANNERS.map(manner => (
            <div key={manner.do} className="grid gap-x-8 border-t-2 border-ink pb-3.5 pt-4 sm:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] sm:items-baseline">
              <dt className="font-display text-head font-bold">{manner.do}</dt>
              <dd className="leading-snug">{manner.why}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Band>
  )
}

function Morning() {
  return (
    <Band surface="ink" aria-labelledby="morning">
      <div className="grid items-center gap-x-14 gap-y-10 lg:grid-cols-12">
        <Photo id="monasteryEaves" sizes="(min-width: 1024px) 50vw, 100vw" ratio={3 / 2} className="edge-to-edge lg:col-span-6" />
        <div className="lg:col-span-6">
          <h2 id="morning" className="text-title">
            If you only have a morning
          </h2>
          <p className="mt-6 max-w-measure text-lede leading-snug">
            Walk the circuit at Chokling before the shops open, go up through the colony to the blue walls of Dirru, and come back down the main lane
            past Nyingyang for breakfast. The whole round is a short one and costs nothing.
          </p>
        </div>
      </div>
    </Band>
  )
}
