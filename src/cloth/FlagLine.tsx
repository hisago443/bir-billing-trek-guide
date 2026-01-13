import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { SECTIONS } from '@/content/sections'
import { useReducedMotion } from '@/lib/media'
import { cordHeight, lineLayout, type LineLayout } from './lineLayout'
import { PaperFlag } from './PaperFlag'
import { paintSection, printCloth } from './print'
import type { Wind } from './sim'
import { ClothStage } from './stage'

/**
 * The hero's string of flags: simulated cotton on a canvas, with a real link lying over each flag so
 * keyboards, screen readers and search engines see ordinary navigation.
 */

/** Phones hide and show their address bar while scrolling; that is not worth re-hanging flags for. */
const HEIGHT_TOLERANCE = 140
const MAX_DPR = { compact: 2.5, wide: 2 }

type Mode = 'waiting' | 'cloth' | 'paper'

function useLineLayout(host: React.RefObject<HTMLElement>): LineLayout | null {
  const [layout, setLayout] = useState<LineLayout | null>(null)
  useEffect(() => {
    const el = host.current
    if (!el) return
    let lastWidth = 0
    let lastHeight = 0
    const measure = () => {
      const width = el.clientWidth
      const height = window.innerHeight
      if (width === lastWidth && Math.abs(height - lastHeight) < HEIGHT_TOLERANCE) return
      lastWidth = width
      lastHeight = height
      setLayout(lineLayout(width, height, SECTIONS.length))
    }
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    window.addEventListener('resize', measure)
    measure()
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [host])
  return layout
}

function printSections(compact: boolean): Promise<HTMLCanvasElement[]> {
  return Promise.all(
    SECTIONS.map((s, i) =>
      printCloth(s.flagCloth, i + 1, paintSection({ emblem: s.id, word: s.verb, notes: s.notes, compact })),
    ),
  )
}

export function FlagLine({ wind }: { wind: Wind }) {
  const host = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const stage = useRef<ClothStage | null>(null)
  const windNow = useRef(wind)
  const layoutNow = useRef<LineLayout | null>(null)
  const [mode, setMode] = useState<Mode>('waiting')
  const reduced = useReducedMotion()
  const layout = useLineLayout(host)
  const compact = layout?.compact

  windNow.current = wind
  layoutNow.current = layout

  // Hang the flags. Runs again only when the phone and desktop prints swap over.
  useEffect(() => {
    if (compact === undefined || !canvas.current) return
    const target = canvas.current
    let gone = false
    printSections(compact)
      .then(prints => {
        const hang = layoutNow.current
        if (gone || !hang) return
        const made = new ClothStage(target, prints, windNow.current, compact ? MAX_DPR.compact : MAX_DPR.wide)
        stage.current = made
        made.setLayout(hang, !reduced)
        if (reduced) made.still()
        else made.start()
        setMode('cloth')
      })
      .catch(() => {
        if (!gone) setMode('paper')
      })
    return () => {
      gone = true
      stage.current?.dispose()
      stage.current = null
    }
  }, [compact, reduced])

  useEffect(() => {
    const now = stage.current
    if (!layout || !now) return
    now.setLayout(layout, false)
    if (reduced) now.still()
  }, [layout, reduced])

  useEffect(() => stage.current?.setWind(wind), [wind])

  useEffect(() => {
    const el = canvas.current
    if (!el || reduced) return
    const watcher = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) stage.current?.start()
      else stage.current?.stop()
    })
    watcher.observe(el)
    const brush = (event: PointerEvent) => {
      const box = el.getBoundingClientRect()
      const scale = box.width / el.clientWidth || 1
      const y = (event.clientY - box.top) / scale
      if (y < el.clientHeight) stage.current?.moveBrush((event.clientX - box.left) / scale, y)
    }
    window.addEventListener('pointermove', brush, { passive: true })
    return () => {
      watcher.disconnect()
      window.removeEventListener('pointermove', brush)
    }
  }, [reduced])

  return (
    <nav ref={host} aria-label="The five flags" className="relative w-full" style={{ height: layout?.height }}>
      <canvas ref={canvas} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
      {layout &&
        SECTIONS.map((section, i) => (
          <Link
            key={section.id}
            to={section.path}
            viewTransition
            className="pointer-events-auto absolute block rounded-sm outline-offset-0"
            style={{
              left: layout.lefts[i],
              top: cordHeight(layout, layout.lefts[i] + layout.flagWidth / 2) - 6,
              width: layout.flagWidth,
              height: layout.flagHeight,
            }}
          >
            {mode === 'paper' && <PaperFlag section={section} />}
            <span className="sr-only">
              {section.verb}: {section.plain}
            </span>
          </Link>
        ))}
    </nav>
  )
}
