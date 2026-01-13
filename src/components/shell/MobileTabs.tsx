import clsx from 'clsx'
import { NavLink } from 'react-router-dom'
import { SECTIONS } from '@/content/sections'

/** Phone and tablet navigation: the same five cloths, edge to edge at the bottom of the screen. */
export function MobileTabs({ shown }: { shown: boolean }) {
  return (
    <nav
      aria-label="Sections"
      className={clsx(
        'fixed inset-x-0 bottom-0 z-40 transition-[transform,visibility] duration-500 ease-out lg:hidden',
        shown ? 'visible translate-y-0' : 'invisible translate-y-full',
      )}
    >
      <ul className="flex items-end">
        {SECTIONS.map(section => (
          <li key={section.id} className="flex-1">
            <NavLink
              to={section.path}
              viewTransition
              className={({ isActive }) =>
                clsx(
                  section.tone,
                  'cloth flex flex-col items-center justify-start pt-2.5 text-ink transition-[padding] duration-300 focus-visible:outline-offset-[-5px]',
                  isActive ? 'pb-[calc(env(safe-area-inset-bottom)+1.35rem)]' : 'pb-[calc(env(safe-area-inset-bottom)+0.6rem)]',
                )
              }
            >
              <span className="font-display text-[1.3rem] font-extrabold leading-none">{section.verb}</span>
              <span className="sr-only">: {section.plain}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
