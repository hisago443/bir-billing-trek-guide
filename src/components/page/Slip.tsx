import clsx from 'clsx'
import type { ReactNode } from 'react'
import type { FlagId } from '@/cloth/emblems'

interface SlipProps {
  title?: string
  tone?: FlagId
  /** "ink" is for things that can hurt you or cost you. */
  look?: 'cloth' | 'ink'
  className?: string
  children: ReactNode
}

/** A label sewn into the page: warnings, exceptions, the thing people get wrong. */
export function Slip({ title, tone, look = 'cloth', className, children }: SlipProps) {
  return (
    <aside
      aria-label={title}
      className={clsx(
        tone && `tone-${tone}`,
        'stitched rounded-[3px] px-6 pb-5 pt-6 sm:px-7',
        look === 'cloth' ? 'cloth text-ink' : 'bg-ink text-white',
        className,
      )}
    >
      {title && <h2 className="mb-1.5 text-sub">{title}</h2>}
      <div className="max-w-measure space-y-2 leading-snug">{children}</div>
    </aside>
  )
}
