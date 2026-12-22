import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { FlagId } from '@/cloth/emblems'
import { Checked } from '@/components/page/Checked'
import './in-short.css'

/** The whole guide in one paragraph, for people who only have a minute. */
export function InShort() {
  return (
    <section aria-label="Bir in one paragraph" className="page-x pb-10 pt-section lg:pb-section">
      <p className="in-short">
        Come in{' '}
        <Mark to="/when-to-go" tone="stay">
          October or November
        </Mark>
        , when the air is settled, or between March and May, when it is livelier. Nobody flies from{' '}
        <Mark to="/when-to-go#july" tone="eat">
          15 July to 15 September
        </Mark>
        : that is the monsoon, and the law. A first{' '}
        <Mark to="/fly/first-flight" tone="fly">
          tandem flight
        </Mark>{' '}
        costs about ₹3,000 and lasts fifteen to twenty minutes. The{' '}
        <Mark to="/getting-here" tone="pray">
          night bus from Delhi
        </Mark>{' '}
        takes around twelve hours. Give Bir{' '}
        <Mark to="/plan" tone="walk">
          three nights
        </Mark>
        : one day for the sky, one for the monasteries, one for a walk. The cafés will find their own way in.
      </p>
      <Checked
        on="2026-12-22"
        className="mt-10 text-ink-soft"
        sources={[
          { label: 'The Tribune', href: 'https://www.tribuneindia.com/news/himachal/ban-on-paragliding-in-bir-billing-from-july-15-to-september-15/' },
          { label: 'Cross Country magazine', href: 'https://xcmag.com/travel-guide/guide-to-bir-india/' },
        ]}
      />
    </section>
  )
}

function Mark({ to, tone, children }: { to: string; tone: FlagId; children: ReactNode }) {
  return (
    <Link to={to} viewTransition className={`tone-${tone} mark cloth`}>
      {children}
    </Link>
  )
}
