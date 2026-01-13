import clsx from 'clsx'
import type { ReactNode } from 'react'
import type { Source } from '@/content/sources'

interface CheckedProps {
  /** ISO date the facts were last looked at. */
  on: string
  sources?: readonly Source[]
  /** Anything we could not pin down. */
  children?: ReactNode
  className?: string
}

const formatDate = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

/** Says when a price, time or rule was last checked, and against what. */
export function Checked({ on, sources = [], children, className }: CheckedProps) {
  return (
    <p className={clsx('narrow max-w-wide text-sm leading-relaxed', className)}>
      Checked {formatDate.format(new Date(on))}.{children ? <> {children}</> : null}
      {sources.length > 0 && (
        <>
          {' '}
          Sources:{' '}
          {sources.map((source, i) => (
            <span key={source.href}>
              <a href={source.href} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:decoration-2">
                {source.label}
              </a>
              {i < sources.length - 1 ? ', ' : '.'}
            </span>
          ))}
        </>
      )}
    </p>
  )
}
