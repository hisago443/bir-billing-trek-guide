import type { CSSProperties } from 'react'
import { Head } from '@/components/page/Band'
import { FLIGHT_PRICES } from '@/content/flying'
import './prices.css'

const LONGEST = Math.max(...FLIGHT_PRICES.map(p => p.minutes))

/** Time in the air as lengths of ribbon, so that the prices can be compared by eye. */
export function Prices() {
  return (
    <section aria-labelledby="prices" className="page-x py-section">
      <Head id="prices" title="You are paying for minutes">
        <p>
          The ride up is normally in the price; where it is not, expect ₹200 to ₹400. Video is the usual surprise: some include it, others add ₹500
          to ₹800.
        </p>
      </Head>
      <ul className="border-b-2 border-ink">
        {FLIGHT_PRICES.map((price, i) => (
          <li key={price.name} className="price" style={{ '--length': price.minutes / LONGEST, '--i': i } as CSSProperties}>
            <h3 className="font-display text-head">{price.name}</h3>
            <p className="price-ribbon-box">
              <span aria-hidden="true" className="price-ribbon cloth" />
              <span className="narrow font-semibold">{price.duration}</span>
            </p>
            <p className="price-money data">{price.price}</p>
            <p className="price-note">{price.note}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
