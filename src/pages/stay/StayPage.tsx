import { Band } from '@/components/page/Band'
import { Checked } from '@/components/page/Checked'
import { Meta } from '@/components/page/Meta'
import { Onward } from '@/components/page/Onward'
import { Poster } from '@/components/ui/Poster'
import { Snapshots } from '@/components/ui/Snapshots'
import { STAYS, STAYS_CHECKED } from '@/content/stays'
import { Beds } from './Beds'
import { Permit } from './Permit'
import { Slope } from './Slope'
import './stay.css'

const CHEAPEST = Math.min(...STAYS.flatMap(stay => (stay.low === null ? [] : [stay.low])))

export default function StayPage() {
  return (
    <>
      <Meta
        title="Stay: where to sleep in Bir"
        description={`${STAYS.length} hostels, guesthouses, homestays and camps around Bir and Billing, sorted by price, with what each part of the hill is like and what to ask before you pay.`}
      />
      <Poster
        id="stay"
        photo="dhauladharForest"
        aside={
          <div className="bg-ink px-5 pb-4 pt-5 text-white">
            <p className="data text-[2.4rem] leading-none">₹{CHEAPEST}</p>
            <p className="mt-2 leading-snug">buys a dorm bed near the landing field. A tent at the take-off is ₹800.</p>
          </div>
        }
      >
        Bir is a slope with a bus stop at the bottom and a launch site at the top. Decide how far up it you want to wake, and the rest is a short list.
      </Poster>
      <Slope />
      <Beds />
      <Snapshots className="page-x pb-section" ids={['landingGround', 'billingDusk', 'monasteryCourt', 'dhauladhar']} />
      <AskFirst />
      <div className="page-x py-section">
        <Checked on={STAYS_CHECKED}>
          Prices were read off each place’s own page or a booking site and will have moved. We take no commission and have not slept in all of them.
        </Checked>
      </div>
      <Onward
        links={[
          { to: '/eat', title: 'Eat', hint: 'Who is cooking within stumbling distance.', tone: 'eat' },
          { to: '/getting-here', title: 'Getting here', hint: 'Bus, train, taxi or plane.', tone: 'fly' },
          { to: '/when-to-go', title: 'When to go', hint: 'And whether you will need a heater.', tone: 'walk' },
        ]}
      />
    </>
  )
}

const QUESTIONS = [
  'Is that the price with tax, and is breakfast in it?',
  'Is there a heater, and does it cost extra?',
  'How far is it from the road, with a bag?',
  'What time does the bonfire go quiet?',
  'What happens to my money if the road shuts?',
] as const

function AskFirst() {
  return (
    <Band surface="cloth" aria-labelledby="ask-first">
      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 id="ask-first" className="text-title">
            Ask before you pay
          </h2>
          <ol className="mt-8 border-b-2 border-ink font-display text-head font-bold">
            {QUESTIONS.map(question => (
              <li key={question} className="border-t-2 border-ink pb-2.5 pt-4">
                {question}
              </li>
            ))}
          </ol>
        </div>
        <div className="lg:col-span-5 lg:pt-3">
          <Permit />
        </div>
      </div>
    </Band>
  )
}
