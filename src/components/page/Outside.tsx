import { MapsLink } from './MapsLink'

interface OutsideProps {
  /** What to look for on the map. */
  query: string
  site?: string
  siteLabel?: string
  instagram?: string
}

const OUT = { target: '_blank', rel: 'noreferrer' } as const

/** The links that leave: map, website, Instagram. */
export function Outside({ query, site, siteLabel = 'Their website', instagram }: OutsideProps) {
  return (
    <ul className="space-y-2.5">
      <li>
        <MapsLink query={query} />
      </li>
      {site && (
        <li>
          <a href={site} {...OUT} className="link">
            {siteLabel}
            <span className="sr-only"> (opens a new tab)</span>
          </a>
        </li>
      )}
      {instagram && (
        <li>
          <a href={instagram} {...OUT} className="link">
            Instagram
            <span className="sr-only"> (opens a new tab)</span>
          </a>
        </li>
      )}
    </ul>
  )
}
