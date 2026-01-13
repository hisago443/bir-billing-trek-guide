import clsx from 'clsx'
import type { ReactNode } from 'react'
import type { FlagId } from '@/cloth/emblems'

type Surface = 'paper' | 'cloth' | 'tint' | 'ink'

interface BandProps {
  id?: string
  /** Hangs this band under another flag's colour. Defaults to the page's own. */
  tone?: FlagId
  surface?: Surface
  /** Lets the content run to the edges of the window. */
  bleed?: boolean
  className?: string
  'aria-labelledby'?: string
  children: ReactNode
}

const SURFACES: Record<Surface, string> = {
  paper: 'py-section',
  tint: 'bg-cloth-tint py-section',
  ink: 'bg-ink py-section text-white',
  cloth: 'cloth frayed hemmed pb-[calc(var(--section)+14px)] pt-[calc(var(--section)+18px)]',
}

/** One horizontal stretch of a page. */
export function Band({ tone, surface = 'paper', bleed = false, className, children, ...rest }: BandProps) {
  return (
    <section className={clsx(tone && `tone-${tone}`, SURFACES[surface], className)} {...rest}>
      {bleed ? children : <div className="page-x">{children}</div>}
    </section>
  )
}

interface HeadProps {
  id?: string
  title: ReactNode
  /** One short paragraph beside or under the heading. */
  children?: ReactNode
  className?: string
}

/** A band's heading, with an optional paragraph hung from the same line on wide screens. */
export function Head({ id, title, children, className }: HeadProps) {
  return (
    <div className={clsx('mb-10 grid gap-x-12 gap-y-4 lg:mb-14 lg:grid-cols-12', className)}>
      <h2 id={id} className={clsx('text-title', children ? 'lg:col-span-7' : 'lg:col-span-10')}>
        {title}
      </h2>
      {children && <div className="max-w-measure text-lede lg:col-span-5 lg:pt-2">{children}</div>}
    </div>
  )
}
