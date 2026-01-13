import clsx from 'clsx'
import { Menu as MenuIcon, Search as SearchIcon } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ActionLink } from '@/components/ui/Action'
import { useDocked } from '@/lib/dock'
import { HeaderFlags } from './HeaderFlags'
import { Logo } from './Logo'
import { MobileTabs } from './MobileTabs'

const SOLID_AFTER = 24

function useScrolled(): boolean {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const check = () => setScrolled(window.scrollY > SOLID_AFTER)
    check()
    window.addEventListener('scroll', check, { passive: true })
    return () => window.removeEventListener('scroll', check)
  }, [])
  return scrolled
}

interface HeaderProps {
  onMenu: () => void
  onSearch: () => void
}

const ICON_BUTTON = 'grid h-11 w-11 place-items-center rounded-[3px] transition-colors hover:bg-ink/10'

export function Header({ onMenu, onSearch }: HeaderProps) {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const docked = useDocked()
  const scrolled = useScrolled()
  const flagsShown = !isHome || docked
  const solid = isHome ? docked : scrolled

  return (
    <>
      <header className={clsx('fixed inset-x-0 top-0 z-50 text-ink transition-colors duration-300', solid ? 'bg-paper' : 'bg-transparent')}>
        <div className="page-x relative flex h-16 items-center justify-between">
          <Link to="/" viewTransition aria-label="Bir Billing, home" className="rounded-sm">
            <Logo />
          </Link>
          <HeaderFlags shown={flagsShown} compact={scrolled} />
          <div className="flex items-center gap-1">
            <button type="button" onClick={onSearch} className={ICON_BUTTON} aria-label="Search the guide">
              <SearchIcon size={21} strokeWidth={2.4} />
            </button>
            <ActionLink to="/plan" className="mx-1.5 hidden !px-5 !pb-2.5 !pt-3 sm:inline-flex">
              Plan a trip
            </ActionLink>
            <button type="button" onClick={onMenu} className={ICON_BUTTON} aria-label="Open the menu">
              <MenuIcon size={24} strokeWidth={2.4} />
            </button>
          </div>
        </div>
      </header>
      <MobileTabs shown={flagsShown} />
    </>
  )
}
