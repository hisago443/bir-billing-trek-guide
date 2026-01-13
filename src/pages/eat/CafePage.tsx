import clsx from 'clsx'
import { useParams } from 'react-router-dom'
import { Checked } from '@/components/page/Checked'
import { Lines } from '@/components/page/Lines'
import { Masthead } from '@/components/page/Masthead'
import { Meta } from '@/components/page/Meta'
import { NearList } from '@/components/page/NearList'
import { Onward } from '@/components/page/Onward'
import { Outside } from '@/components/page/Outside'
import { Story } from '@/components/page/Story'
import { areaById } from '@/content/areas'
import { CAFES, CAFES_CHECKED, cafeBySlug, type Cafe } from '@/content/cafes'
import { useBirTime } from '@/lib/clock'
import { hoursLabel, shortClock, statusLine, WEEKDAYS } from '@/lib/hours'
import { nearest } from '@/lib/nearby'
import NotFoundPage from '@/pages/NotFoundPage'

export default function CafePage() {
  const cafe = cafeBySlug(useParams().slug)
  if (!cafe) return <NotFoundPage what="café" />
  return (
    <>
      <Meta title={cafe.name} description={`${cafe.line} ${cafe.where}. ${hoursLabel(cafe.hours)}.`} />
      <Masthead tone="eat" back={{ to: '/eat', label: 'All cafés' }} title={cafe.name} lede={cafe.line} aside={<OrderCard cafe={cafe} />} />
      <Story
        body={cafe.body}
        aside={
          <>
            <Hours cafe={cafe} />
            <Outside query={`${cafe.name}, Bir, Himachal Pradesh`} site={cafe.site} instagram={cafe.instagram} />
          </>
        }
      >
        <Lines
          className="mt-10 max-w-[42rem]"
          items={[
            { label: 'Find it', value: cafe.where },
            ...(cafe.price ? [{ label: 'Costs', value: cafe.price }] : []),
            ...(cafe.diet ? [{ label: 'Cooks', value: cafe.diet }] : []),
            { label: 'Part of Bir', value: areaById(cafe.area).name },
          ]}
        />
        <div className="mt-12 max-w-[42rem]">
          <NearList title="If it is shut, or full" items={nearest(cafe, CAFES, 3)} under="/eat" />
        </div>
      </Story>
      <div className="page-x pb-section">
        <Checked on={CAFES_CHECKED}>Hours and prices move with the season. If you are walking a long way for one dish, ring first.</Checked>
      </div>
      <Onward
        links={[
          { to: '/eat#words', title: 'Words on the menu', hint: 'Siddu, thenthuk, babru and the rest, explained.', tone: 'eat' },
          { to: '/eat#open', title: 'Who else is open', hint: 'All of them, sorted by the clock.', tone: 'stay' },
        ]}
      />
    </>
  )
}

/** What a regular would tell you to have. */
function OrderCard({ cafe }: { cafe: Cafe }) {
  return (
    <section className="border-[3px] border-ink bg-white px-6 pb-4 pt-5">
      <h2 className="label">Order this</h2>
      <ul className="mt-1 font-display text-head font-bold">
        {cafe.order.map((dish, i) => (
          <li key={dish} className={clsx('pb-1.5 pt-2.5', i > 0 && 'border-t-2 border-ink')}>
            {dish}
          </li>
        ))}
      </ul>
    </section>
  )
}

function Hours({ cafe }: { cafe: Cafe }) {
  const now = useBirTime()
  return (
    <section>
      <h2 className="text-head">{statusLine(cafe.hours, now)}</h2>
      <table className="mt-3 w-full border-b-2 border-ink text-left">
        <caption className="sr-only">Usual opening hours</caption>
        <tbody>
          {[1, 2, 3, 4, 5, 6, 0].map(day => {
            const span = cafe.hours[day]
            return (
              <tr key={day} className={clsx('border-t border-ink', day === now.weekday && 'cloth font-bold')}>
                <th scope="row" className="px-2 pb-1 pt-1.5 font-[inherit]">
                  {WEEKDAYS[day]}
                  {day === now.weekday && <span className="sr-only"> (today)</span>}
                </th>
                <td className="data px-2 pb-1 pt-1.5 text-right">{span ? `${shortClock(span[0])} to ${shortClock(span[1])}` : 'Shut'}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      {cafe.hoursNote && <p className="mt-3 leading-snug">{cafe.hoursNote}</p>}
    </section>
  )
}
