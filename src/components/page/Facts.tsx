import clsx from 'clsx'
import type { ReactNode } from 'react'

export interface Fact {
  label: string
  value: ReactNode
  /** A few words of small print under the value. */
  note?: ReactNode
}

interface FactsProps {
  items: readonly Fact[]
  /** "large" is for numbers, "text" for short phrases. */
  size?: 'large' | 'text'
  className?: string
}

/** The block of key facts. Same rules and rhythm on every detail page so it can be scanned blind. */
export function Facts({ items, size = 'large', className }: FactsProps) {
  return (
    <dl className={clsx('grid grid-cols-[repeat(auto-fit,minmax(9.75rem,1fr))] gap-x-6 gap-y-7', className)}>
      {items.map(({ label, value, note }) => (
        <div key={label} className="border-t-4 border-current pt-2.5">
          <dt className="narrow text-sm font-semibold leading-tight">{label}</dt>
          <dd
            className={clsx(
              size === 'large' ? 'data mt-1 text-[clamp(1.75rem,2.3vw,2.35rem)] leading-[1.02]' : 'mt-1 text-[1.15rem] font-bold leading-snug',
            )}
          >
            {value}
          </dd>
          {note && <dd className="narrow mt-1.5 text-sm leading-snug">{note}</dd>}
        </div>
      ))}
    </dl>
  )
}
