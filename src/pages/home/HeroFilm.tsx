import clsx from 'clsx'
import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { PhotoCredit } from '@/components/ui/Photo'
import { filmUrl } from '@/content/films'
import { useMedia, useReducedMotion } from '@/lib/media'

type SlowLine = Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }

/** The sharper cut is for screens that can show it. */
const isLargeScreen = () => window.innerWidth * window.devicePixelRatio > 2000

/** Several megabytes is rude on a metered or 2G line, and Bir has both. */
function lineIsThin() {
  const line = (navigator as SlowLine).connection
  return Boolean(line?.saveData || line?.effectiveType?.includes('2g'))
}

/**
 * The film opens on the very photograph it covers, so the hand-over cannot be seen, and it is only
 * fetched once that photograph has had its turn on the network.
 */
export function HeroFilm() {
  const reduced = useReducedMotion()
  const tall = useMedia('(max-aspect-ratio: 4/5)')
  const [large] = useState(isLargeScreen)
  const video = useRef<HTMLVideoElement>(null)
  const [wanted, setWanted] = useState(false)
  const [rolling, setRolling] = useState(false)
  const [stopped, setStopped] = useState(false)

  useEffect(() => {
    if (reduced || lineIsThin()) return setWanted(false)
    const start = () => setWanted(true)
    if (document.readyState === 'complete') start()
    else window.addEventListener('load', start, { once: true })
    return () => window.removeEventListener('load', start)
  }, [reduced])

  useEffect(() => {
    const el = video.current
    if (!el) return
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !stopped) el.play().catch(() => undefined)
      else el.pause()
    })
    watch.observe(el)
    return () => watch.disconnect()
  }, [wanted, stopped, tall])

  return (
    <>
      {wanted && (
        <video
          key={tall ? 'tall' : 'wide'}
          ref={video}
          className={clsx('hero-film', rolling && 'is-rolling')}
          src={filmUrl(tall ? 'hero-tall.mp4' : large ? 'hero-large.mp4' : 'hero.mp4')}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          onPlaying={() => setRolling(true)}
          onError={() => setWanted(false)}
        />
      )}
      <div className={clsx('hero-shade', rolling && 'is-rolling')} aria-hidden="true" />
      <div className="hero-credit">
        {rolling ? (
          <>
            <span className="narrow text-xs leading-none">
              Film: <a href="https://www.pexels.com/@itskarkii/" target="_blank" rel="noreferrer" className="hover:underline">itskarkii</a>. Photos: Arun Kashyap,
              Aadeep Rajput, Abhinav
            </span>
            <button type="button" className="hero-pause" aria-label={stopped ? 'Play the film' : 'Pause the film'} onClick={() => setStopped(!stopped)}>
              {stopped ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
            </button>
          </>
        ) : (
          <PhotoCredit id="tandemOverBir" />
        )}
      </div>
    </>
  )
}
