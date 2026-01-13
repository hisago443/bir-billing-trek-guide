import { Band, Head } from '@/components/page/Band'
import { Checked } from '@/components/page/Checked'
import { Meta } from '@/components/page/Meta'
import { NoticeSlip, noticeToday } from '@/components/page/NoticeSlip'
import { Onward } from '@/components/page/Onward'
import { Poster } from '@/components/ui/Poster'
import { Snapshots } from '@/components/ui/Snapshots'
import { TREK_BAN } from '@/content/notices'
import { OPEN_STREET_MAP } from '@/content/sources'
import { isAboveBanLine, WALKS, WALKS_CHECKED } from '@/content/walks'
import { WalkList } from './WalkList'
import './walk.css'

export default function WalkPage() {
  return (
    <>
      <Meta
        title="Walk: day walks and treks from Bir"
        description="Nine walks from Bir and Billing, from a forest stroll to twelve days over two passes, with measured distances, real height profiles and what is closed this winter."
      />
      <Poster id="walk" photo="ridgeRock" aside={<OpenCount />}>
        An afternoon through pine trees, or twelve days over two passes to Manali. Both begin at the edge of the village. The trick is knowing which one
        you are on.
      </Poster>
      {noticeToday(TREK_BAN) !== 'gone' && (
        <div className="page-x pt-section">
          <NoticeSlip className="max-w-[52rem]" />
        </div>
      )}
      <WalkList />
      <Snapshots className="page-x pb-section" ids={['riverDeodar', 'goat', 'dhauladharForest', 'mountainRoad']} />
      <Ready />
      <Register />
      <div className="page-x py-section">
        <Checked on={WALKS_CHECKED} sources={[OPEN_STREET_MAP]}>
          Distances were measured on mapped trails, and heights are good to about 15 metres on open ground. Each walk lists its own sources.
        </Checked>
      </div>
      <Onward
        links={[
          { to: '/places/rajgundha', title: 'Rajgundha', hint: 'The potato village over the ridge, and how to get there without walking.', tone: 'stay' },
          { to: '/pray/palpung-sherabling', title: 'Sherabling', hint: 'What you will find at the end of the easiest walk here.', tone: 'pray' },
          { to: '/when-to-go', title: 'When to go', hint: 'Rain, snow and the weeks in between.', tone: 'fly' },
        ]}
      />
    </>
  )
}

function OpenCount() {
  const state = noticeToday(TREK_BAN)
  const open = WALKS.filter(walk => !isAboveBanLine(walk)).length
  if (state === 'gone') return null
  return (
    <div className="bg-ink px-5 pb-4 pt-5 text-white">
      <p className="data text-[2.4rem] leading-none">
        {open} of {WALKS.length}
      </p>
      <p className="mt-2 leading-snug">
        {state === 'in-force'
          ? 'walks stay below 2,500 metres, where the winter order closes everything.'
          : 'walks stay below 2,500 metres. Ask before you go higher: the winter order may still stand.'}
      </p>
    </div>
  )
}

const CARRY = [
  { what: 'Water', why: 'All of it, from the start. The climb to Billing and the Hanumangarh ridge have almost none on the way.' },
  { what: 'An offline map', why: 'Download it in the village. There are few waymarks, and past Billing you cannot count on a signal.' },
  { what: 'A warm layer and a shell', why: 'Even in May. Billing is about 6 °C colder than Bir, and the ridge catches the wind.' },
  { what: 'A torch', why: 'It is dark under the trees well before it is dark outside them.' },
  { what: 'Shoes with grip', why: 'Leaf litter, wet boulders, loose rock. New white trainers do not come back.' },
  { what: 'Lunch', why: 'Stalls open in season and close when they feel like it.' },
  { what: 'Cash and photo ID', why: 'One for the tea, the other for the check post.' },
  { what: 'Somebody who knows', why: 'Tell a person where you are going and when to start worrying. Then be back by then.' },
] as const

function Ready() {
  return (
    <Band id="ready" surface="cloth" aria-labelledby="ready-title">
      <Head id="ready-title" title="What to carry, even for an afternoon">
        <p>For the passes you need a guide, a tent and a proper kit list. This is for everything lower.</p>
      </Head>
      <dl className="grid gap-x-12 md:grid-cols-2">
        {CARRY.map(({ what, why }) => (
          <div key={what} className="border-t-2 border-ink pb-5 pt-4">
            <dt className="font-display text-head font-bold">{what}</dt>
            <dd className="mt-1 max-w-measure leading-snug">{why}</dd>
          </div>
        ))}
      </dl>
    </Band>
  )
}

function Register() {
  return (
    <Band surface="ink" aria-labelledby="register">
      <div className="grid gap-x-14 gap-y-6 lg:grid-cols-12">
        <h2 id="register" className="text-title lg:col-span-6">
          Past Billing, write your name in the book
        </h2>
        <div className="max-w-measure space-y-4 text-lede leading-snug lg:col-span-6 lg:pt-2">
          <p>Registering at the Rajgundha check post has been compulsory since November 2025. Skipping it can bring legal trouble.</p>
          <p>
            It is also how anybody knows where to look. In October 2026 five walkers near Thamsar went silent for days and a search was started. They
            were fine. Their families were not.
          </p>
          <p>
            In an emergency anywhere in India, ring{' '}
            <a href="tel:112" className="font-bold underline underline-offset-4">
              112
            </a>
            .
          </p>
        </div>
      </div>
    </Band>
  )
}
