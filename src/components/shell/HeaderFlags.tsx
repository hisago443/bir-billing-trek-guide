import clsx from 'clsx'
import type { CSSProperties } from 'react'
import { NavLink } from 'react-router-dom'
import { SECTIONS } from '@/content/sections'
import { Emblem } from '@/components/ui/Emblem'

interface HeaderFlagsProps {
  shown: boolean
  /** Pulls the long flag up out of the way once the page is being read. */
  compact: boolean
}

/** Desktop navigation: five small flags on a cord. The one you are under hangs lower. */
export function HeaderFlags({ shown, compact }: HeaderFlagsProps) {
  return (
    <nav
      aria-label="Sections"
      className={clsx(
        'absolute left-1/2 top-0 hidden -translate-x-1/2 transition-[opacity,visibility] duration-300 lg:block',
        shown ? 'visible opacity-100' : 'invisible opacity-0',
      )}
    >
      <ul className="flex gap-1.5">
        {SECTIONS.map((section, i) => (
          <li key={section.id} style={{ '--i': i } as CSSProperties} className="sways">
            <NavLink
              to={section.path}
              viewTransition
              title={section.plain}
              className={({ isActive }) =>
                clsx(
                  section.tone,
                  'cloth frayed hemmed folds relative flex w-[80px] flex-col items-center justify-end overflow-hidden pb-3.5 text-ink transition-[height] duration-500 ease-drop [--fray:7px] [--hem:14px] focus-visible:outline-offset-[-5px]',
                  isActive ? (compact ? 'h-[84px]' : 'h-[116px]') : 'h-[72px] hover:h-[84px]',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <Emblem id={section.id} className={clsx('absolute top-[1.15rem] h-14 w-14 transition-opacity', isActive && !compact ? 'opacity-100' : 'opacity-0')} />
                  <span className="relative font-display text-[1.4rem] font-extrabold leading-none">{section.verb}</span>
                  <span className="sr-only">: {section.plain}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
