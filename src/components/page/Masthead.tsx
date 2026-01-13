import clsx from 'clsx'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { FlagId } from '@/cloth/emblems'

interface MastheadProps {
  /** Which cloth the page hangs under. */
  tone: FlagId
  back?: { to: string; label: string }
  title: ReactNode
  /** The working fact this page opens with. Never a slogan. */
  lede: ReactNode
  /** Right-hand column on wide screens: a print, a photo, a drawing. */
  aside?: ReactNode
  /** Runs the full width at the foot of the cloth: a profile, a timeline, the key facts. */
  children?: ReactNode
  className?: string
}

/** The top of every page that is not one of the five posters. */
export function Masthead({ tone, back, title, lede, aside, children, className }: MastheadProps) {
  return (
    <header className={clsx(`tone-${tone}`, 'cloth frayed hemmed pb-12 pt-[104px] [--hem:76px] lg:pb-16 lg:pt-[128px]', className)}>
      <div className={clsx('page-x grid gap-x-12 gap-y-8', aside && 'lg:grid-cols-12 lg:items-end')}>
        <div className={clsx(aside ? 'lg:col-span-7' : 'max-w-[62rem]')}>
          {back && (
            <Link to={back.to} viewTransition className="narrow mb-4 inline-flex items-center gap-2 rounded-sm py-1 font-semibold underline-offset-4 hover:underline">
              <span aria-hidden="true">←</span> {back.label}
            </Link>
          )}
          <h1 className="-ml-[0.04em] text-hero">{title}</h1>
          <div className="mt-5 max-w-measure text-lede font-medium leading-snug lg:mt-7">{lede}</div>
        </div>
        {aside && <div className="lg:col-span-5">{aside}</div>}
      </div>
      {children}
    </header>
  )
}
