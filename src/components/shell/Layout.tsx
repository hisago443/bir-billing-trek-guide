import { Suspense, useCallback, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { InkFilters } from '@/components/ui/InkFilters'
import { sectionForPath } from '@/content/sections'
import { useWeather } from '@/lib/weather'
import { windShare } from '@/lib/wind'
import { Footer } from './Footer'
import { Header } from './Header'
import { Menu } from './Menu'
import { ScrollManager } from './ScrollManager'

const DEFAULT_TONE = 'tone-fly'

/** Lets every swaying thing on the page move at the speed of the wind at Billing. */
function useWindVariable(): void {
  const { weather } = useWeather()
  const kmh = weather?.now.wind
  useEffect(() => {
    if (kmh !== undefined) document.documentElement.style.setProperty('--wind', windShare(kmh).toFixed(2))
  }, [kmh])
}

export function Layout() {
  const { pathname } = useLocation()
  const [menuOpen, setMenuOpen] = useState(false)
  const openMenu = useCallback(() => setMenuOpen(true), [])
  const openSearch = useCallback(() => undefined, [])
  useWindVariable()

  return (
    <div className={sectionForPath(pathname)?.tone ?? DEFAULT_TONE}>
      <a href="#main" className="fixed left-4 top-0 z-[70] -translate-y-[130%] bg-ink px-5 py-3 font-bold text-white focus:translate-y-4">
        Skip to the page
      </a>
      <InkFilters />
      <ScrollManager />
      <Header onMenu={openMenu} onSearch={openSearch} />
      <main id="main" tabIndex={-1} className="outline-none">
        <Suspense fallback={<div className="min-h-screen" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <Menu open={menuOpen} onOpenChange={setMenuOpen} />
    </div>
  )
}
