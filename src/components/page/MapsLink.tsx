import clsx from 'clsx'
import type { ReactNode } from 'react'

interface MapsLinkProps {
  /** What to look for, as you would type it into the map. */
  query: string
  className?: string
  children?: ReactNode
}

const SEARCH = 'https://www.google.com/maps/search/?api=1&query='

export function MapsLink({ query, className, children = 'Find it on Google Maps' }: MapsLinkProps) {
  return (
    <a href={SEARCH + encodeURIComponent(query)} target="_blank" rel="noreferrer" className={clsx('link', className)}>
      {children}
      <span className="sr-only"> (opens a new tab)</span>
    </a>
  )
}
