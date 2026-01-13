import { useEffect, useMemo, useRef } from 'react'
import { FlagLine } from '@/cloth/FlagLine'
import { PhotoCredit } from '@/components/ui/Photo'
import { LOAD_FIRST } from '@/components/ui/loadFirst'
import { HERO_PREVIEW, PHOTOS, photoSrcSet, photoUrl } from '@/content/photos'
import { setDocked } from '@/lib/dock'
import { useDesktop, useReducedMotion } from '@/lib/media'
import { useWeather } from '@/lib/weather'
import { CALM_DAY, clothWind } from '@/lib/wind'
import { WindTag } from './WindTag'
import './hero.css'

/** Where the flags end up: the size and place of the small ones in the header. */
const DOCK = { width: 404, flagHeight: 58, top: 4 }
const DOCK_DISTANCE = 0.62
const HANDOVER = 0.94
const CORD_TOP = 80

const ease = (p: number) => 1 - (1 - p) ** 2.2

/** Shrinks the big flags into the header as the page scrolls. Returns the element to move. */
function useDocking(enabled: boolean) {
  const line = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = line.current
    if (!el) return
    let frame = 0
    const place = () => {
      frame = 0
      const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * DOCK_DISTANCE)))
      setDocked(p >= HANDOVER)
      if (!enabled) {
        el.style.transform = `translateY(${-window.scrollY}px)`
        el.style.opacity = '1'
        return
      }
      const e = ease(p)
      const width = el.clientWidth
      const scale = 1 + (DOCK.width / (width * 0.96) - 1) * e
      const x = (width - width * scale) / 2
      const y = (DOCK.top - CORD_TOP * scale) * e
      el.style.transform = `translate(${x}px, ${y}px) scale(${scale})`
      el.style.opacity = p >= HANDOVER ? '0' : '1'
      el.style.visibility = p >= 1 ? 'hidden' : 'visible'
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(place)
    }
    place()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      setDocked(false)
    }
  }, [enabled])
  return line
}

export function Hero() {
  const state = useWeather()
  const desktop = useDesktop()
  const reduced = useReducedMotion()
  const line = useDocking(desktop && !reduced)
  const photo = PHOTOS.tandemOverBir

  const wind = useMemo(() => {
    const now = state.weather?.now
    return now ? clothWind(now.wind, now.gust, now.from) : clothWind(CALM_DAY.wind, CALM_DAY.gust, CALM_DAY.from)
  }, [state.weather])

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-sky" aria-hidden="true" />
      <img
        className="hero-photo"
        style={{ backgroundImage: `url("${HERO_PREVIEW}")` }}
        src={photoUrl(photo, 1700)}
        srcSet={photoSrcSet(photo)}
        sizes="(min-aspect-ratio: 135/100) 100vw, 135vh"
        width={photo.width}
        height={photo.height}
        alt={photo.alt}
        {...LOAD_FIRST}
      />
      <div className="hero-shade" aria-hidden="true" />

      <div ref={line} className="hero-line">
        <FlagLine wind={wind} />
      </div>

      <div className="hero-copy">
        <h1 id="hero-title" className="hero-title font-display text-hero text-white">
          A village that runs&nbsp;on&nbsp;wind
        </h1>
        <p className="mt-4 max-w-[34rem] text-lede leading-snug text-white">
          Two things in Bir are made of cloth and need wind: prayer flags and paragliders. One carries wishes. The other
          carries you, off a meadow at 2,400 metres and down to a field full of cows.
        </p>
      </div>

      <div className="hero-tag">
        <WindTag state={state} />
      </div>
      <PhotoCredit id="tandemOverBir" className="hero-credit" />
    </section>
  )
}
