import { Link } from 'react-router-dom'
import { WindNow } from '@/components/live/WindNow'
import { YearLine } from '@/components/live/YearLine'
import { Band, Head } from '@/components/page/Band'
import { Checked } from '@/components/page/Checked'
import { Meta } from '@/components/page/Meta'
import { Onward } from '@/components/page/Onward'
import { ActionLink } from '@/components/ui/Action'
import { Film } from '@/components/ui/Film'
import { Poster } from '@/components/ui/Poster'
import { Snapshots } from '@/components/ui/Snapshots'
import { FLYING_CHECKED, FLYING_SOURCES, GROUNDED, PRICE_QUESTIONS } from '@/content/flying'
import { Descent } from './Descent'
import { Prices } from './Prices'
import './fly.css'

export default function FlyPage() {
  return (
    <>
      <Meta
        title="Fly: paragliding at Billing"
        description="How a first tandem flight from Billing really goes, what it costs in 2026, who may not fly, what to ask before you pay, and the live wind at take-off."
      />
      <Poster id="fly" photo="wingLeaning" aside={<WindNow />}>
        A meadow at 2,430 metres, a field a thousand metres below it, and fifteen to twenty minutes in between. Somebody qualified does the flying. You
        do the running, which is over before you have thought about it.
      </Poster>

      <Descent />
      <Snapshots className="page-x py-section" ids={['billingSign', 'threeWings', 'wingAndRidge', 'pilotDown']} />
      <Prices />
      <Grounded />
      <BeforeYouPay />
      <Season />
      <Honest />

      <div className="page-x py-section">
        <Checked on={FLYING_CHECKED} sources={FLYING_SOURCES}>
          Longer flights and extras are advertised prices, not official ones, so ask again before you pay.
        </Checked>
      </div>
      <Onward
        links={[
          { to: '/fly/first-flight', title: 'The night before', hint: 'What to wear, when to eat, and how to pick an operator without a coin toss.', tone: 'stay' },
          { to: '/fly/learn', title: 'Learn to fly', hint: 'P1 to P4, what each one costs, and how long before you are any good.', tone: 'walk' },
          { to: '/fly/solo', title: 'Bring your own wing', hint: 'Papers, radio, rescue cover, and the rules that changed in October 2026.', tone: 'pray' },
        ]}
      />
    </>
  )
}

function Grounded() {
  return (
    <Band surface="cloth" tone="eat">
      <p className="label mb-4">State rules, not the pilot’s mood</p>
      <h2 className="grounded">
        You stay on the ground if you are{' '}
        {GROUNDED.map((reason, i) => (
          <span key={reason}>
            <span className="grounded-reason">{reason}</span>
            {i < GROUNDED.length - 2 ? ', ' : i === GROUNDED.length - 2 ? ', or ' : '.'}
          </span>
        ))}
      </h2>
      <p className="mt-8 max-w-measure text-lede leading-snug">
        The same rules ban saris, long skirts and neckties in the air. Wear trousers, laced shoes and a windproof jacket. Leave the tie.
      </p>
    </Band>
  )
}

function BeforeYouPay() {
  return (
    <Band>
      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <h2 className="text-title">Five questions, before any money moves</h2>
          <p className="mt-5 max-w-measure text-lede leading-snug">
            Take a picture of the card and hold it up at the counter. About 250 pilots work here and most will answer all five without blinking. If one
            of them annoys somebody, you have saved ₹3,000.
          </p>
        </div>
        <ol className="ask-card tone-stay cloth stitched lg:col-span-7">
          {PRICE_QUESTIONS.map(question => (
            <li key={question}>{question}</li>
          ))}
        </ol>
      </div>
    </Band>
  )
}

function Season() {
  return (
    <section aria-labelledby="season" className="overflow-hidden bg-fly-tint py-section">
      <div className="page-x">
        <Head id="season" title="October and November first. Spring if you like it bumpier.">
          <p>
            All flying stops from 15 July to 15 September, by order. In winter it is a matter of clear, still days, and nobody can promise you one.
          </p>
        </Head>
      </div>
      <YearLine />
    </section>
  )
}

/** The part most sites leave out. */
function Honest() {
  return (
    <Band surface="ink">
      <div className="grid gap-x-14 gap-y-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 className="text-title">People have died here, some of them passengers</h2>
          <div className="mt-6 max-w-measure space-y-4 text-lede leading-snug">
            <p>
              The Tribune counted seventeen deaths in about thirty accidents over the ten years to November 2026, one of them that same month. More than
              25,000 people a year were reported to fly from Billing. Both numbers are true, and you should have both.
            </p>
            <p>
              You cannot make flying safe by choosing well. You can make it a good deal safer.{' '}
              <Link to="/fly/safety" viewTransition className="link">
                Here is how
              </Link>
              .
            </p>
          </div>
          <ActionLink to="/today" look="cloth" className="mt-8">
            Check today’s wind
          </ActionLink>
        </div>
        <Film id="landing" ratio={4 / 5} className="lg:col-span-5" />
      </div>
    </Band>
  )
}
