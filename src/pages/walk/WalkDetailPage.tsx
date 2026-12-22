import { useParams } from 'react-router-dom'
import { isRough, RouteMap, runsOffMap } from '@/components/map/RouteMap'
import { Band, Head } from '@/components/page/Band'
import { Checked } from '@/components/page/Checked'
import { Facts } from '@/components/page/Facts'
import { Masthead } from '@/components/page/Masthead'
import { Meta } from '@/components/page/Meta'
import { MonthStrip } from '@/components/page/MonthStrip'
import { NoticeSlip, noticeToday } from '@/components/page/NoticeSlip'
import { Onward } from '@/components/page/Onward'
import { Slip } from '@/components/page/Slip'
import { Story, Ticks } from '@/components/page/Story'
import { Photo, PhotoCredit } from '@/components/ui/Photo'
import { PHOTOS } from '@/content/photos'
import { TREK_BAN, TREK_BAN_LINE } from '@/content/notices'
import { GROUND, isAboveBanLine, LEGS, WALKS, WALKS_CHECKED, walkBySlug, walkShape, type Walk, type WalkStop } from '@/content/walks'
import NotFoundPage from '@/pages/NotFoundPage'
import { down, edgeOf, HEIGHT, ownScale, WIDTH, type Scale } from './profile'
import './walk.css'

const metres = (n: number) => `${n.toLocaleString('en-IN')} m`

export default function WalkDetailPage() {
  const walk = walkBySlug(useParams().slug)
  if (!walk) return <NotFoundPage what="walk" />
  const shape = walkShape(walk)
  const affected = isAboveBanLine(walk) && noticeToday(TREK_BAN) !== 'gone'
  return (
    <>
      <Meta title={walk.name} description={`${walk.line} ${walk.total}. ${walk.time}. Highest point ${metres(walk.top)}.`} />
      <Masthead tone="walk" back={{ to: '/walk', label: 'All nine walks' }} title={walk.name} lede={walk.opening} className="!pb-0">
        <Climb walk={walk} />
      </Masthead>

      <div className="page-x pt-section">
        {affected && <NoticeSlip className="mb-12 max-w-[52rem]" />}
        <Facts
          items={[
            { label: 'Distance', value: `${walk.km} km`, note: `One way. ${walk.total}.` },
            { label: 'Highest point', value: metres(walk.top) },
            { label: 'Climb on the way out', value: metres(shape.up), note: shape.down > 0 ? `And ${metres(shape.down)} down.` : 'No descents to speak of.' },
            { label: 'Days', value: walk.days, note: walk.time },
            { label: 'Underfoot', value: <span className="text-[1.3rem]">{GROUND[walk.ground]}</span> },
            { label: 'On the legs', value: <span className="text-[1.3rem]">{LEGS[walk.legs]}</span> },
          ]}
        />
      </div>

      <Story
        body={walk.body}
        unsure={walk.unsure}
        aside={
          <>
            <MonthStrip months={walk.months}>{walk.season}</MonthStrip>
            <Slip title="Permits and paperwork">
              <p>{walk.rules}</p>
            </Slip>
          </>
        }
      >
        {walk.photo && (
          <figure className="mt-12 max-w-[42rem]">
            <Photo id={walk.photo} ratio={3 / 2} sizes="(min-width: 1024px) 42rem, 100vw" credit="none" silent className="edge-to-edge" />
            <figcaption className="mt-3 text-sm leading-snug">
              {PHOTOS[walk.photo].alt} <PhotoCredit id={walk.photo} />
            </figcaption>
          </figure>
        )}
        <div className="mt-12 max-w-[42rem]">
          <Ticks title="What goes wrong here" items={walk.careful} />
        </div>
      </Story>

      <Band surface="tint" aria-labelledby="way">
        <Head id="way" title={walk.stages.length > 1 ? 'Day by day' : 'The way'} />
        <div className="grid gap-x-14 gap-y-10 lg:grid-cols-12">
          <Stages walk={walk} />
          <div className="lg:col-span-7">
            <RouteMap trail={shape.trail} stops={walk.stops} className="lg:sticky lg:top-24" />
          </div>
        </div>
      </Band>

      <div className="page-x py-section">
        <Checked on={WALKS_CHECKED} sources={walk.sources}>
          {isRough(shape.trail, walk.stops)
            ? 'The dashed line on the map joins the places you pass. It is not the path.'
            : 'The line on the map is for choosing a walk, not for following one.'}
          {runsOffMap(shape.trail) && ' The last stretch runs off the edge of our map.'}
        </Checked>
      </div>
      <Onward title="Or walk something else" links={others(walk).map(({ slug, name, line }, i) => ({ to: `/walk/${slug}`, title: name, hint: line, tone: i ? 'stay' : 'walk' }))} />
    </>
  )
}

/** One easier or equal, one harder: the neighbours in a list that runs from gentle to grim. */
function others(walk: Walk): readonly Walk[] {
  const at = WALKS.indexOf(walk)
  const start = Math.min(Math.max(0, at - 1), WALKS.length - 3)
  return WALKS.slice(start, start + 3).filter(other => other !== walk)
}

/** Labels closer than this, in shares of the width and of the height, would print over each other. */
const CROWDED = { across: 0.12, up: 0.15 }
/** How far in from the edge the first and last names reach. */
const EDGE_NAME = 0.1

interface Name {
  stop: WalkStop
  share: number
  /** Height of the drawing, 0 to 100, at which the name stands. */
  bottom: number
}

/** Stops with room for a name. The list under the map has all of them. */
function namesFor(walk: Walk, scale: Scale): readonly Name[] {
  const { profile } = walkShape(walk)
  const last = walk.stops.length - 1
  const names: Name[] = []
  walk.stops.forEach((stop, i) => {
    const share = stop.km / walk.km
    const isEdge = i === 0 || i === last
    // Names at the edges run inwards, so they have to clear the ground beside them as well.
    const beside = isEdge ? profile.filter(([km]) => Math.abs(km / walk.km - share) <= EDGE_NAME).map(([, height]) => height) : []
    const bottom = HEIGHT - down(Math.max(stop.altitude, ...beside), scale)
    const before = names[names.length - 1]
    const crowded = before && share - before.share < CROWDED.across && Math.abs(bottom - before.bottom) < CROWDED.up * HEIGHT
    if (isEdge || !crowded) names.push({ stop, share, bottom })
  })
  return names
}

function Climb({ walk }: { walk: Walk }) {
  const { profile } = walkShape(walk)
  const scale = ownScale(profile)
  const showLine = walk.top > TREK_BAN_LINE && noticeToday(TREK_BAN) !== 'gone'
  return (
    <div className="climb" aria-hidden="true">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none">
        <path d={`M0 ${HEIGHT}L${edgeOf(profile, scale)}L${WIDTH} ${HEIGHT}Z`} className="climb-ground" />
      </svg>
      {showLine && <span className="climb-ban" style={{ top: `${down(TREK_BAN_LINE, scale)}%` }} />}
      <ol className="climb-stops">
        {namesFor(walk, scale).map(({ stop, share, bottom }) => (
          <li key={stop.name} style={{ left: `${share * 100}%`, bottom: `${bottom}%` }}>
            {stop.name.split(',')[0]}
            <br />
            <span className="data">{metres(stop.altitude)}</span>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Stages({ walk }: { walk: Walk }) {
  return (
    <div className="lg:col-span-5">
      <ol className="border-b-2 border-ink">
        {walk.stages.map((stage, i) => (
          <li key={stage.title} className="grid grid-cols-[2.5rem_1fr] border-t-2 border-ink pb-5 pt-4">
            <span className="data text-[1.6rem] leading-none">{walk.stages.length > 1 ? i + 1 : '→'}</span>
            <div>
              <h3 className="text-sub">{stage.title}</h3>
              <p className="narrow mt-1 font-semibold leading-snug">{stage.km ? `${stage.km} km. ${stage.time}.` : 'No walking.'}</p>
              <p className="mt-2 leading-snug">{stage.text}</p>
              {stage.sleep && <p className="narrow mt-2 text-sm leading-snug">Sleep: {stage.sleep}</p>}
            </div>
          </li>
        ))}
      </ol>
      <h3 className="mt-10 text-sub">Along the way</h3>
      <ol className="mt-3">
        {walk.stops.map(stop => (
          <li key={stop.name} className="flex items-baseline justify-between gap-4 border-t border-ink/40 pb-1.5 pt-2 leading-snug">
            <span>{stop.name}</span>
            <span className="data whitespace-nowrap">
              {stop.km} km, {metres(stop.altitude)}
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
