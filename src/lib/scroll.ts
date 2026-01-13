import { useEffect, useState, type RefObject } from 'react'

type Measure = (box: DOMRect, viewport: number) => number

const clamp = (n: number) => Math.min(1, Math.max(0, n))
const PRECISION = 1000

/** Follows how far the reader is through an element, as a share from 0 to 1. Pass a stable `measure`. */
export function useScrollShare(ref: RefObject<HTMLElement>, measure: Measure): number {
  const [share, setShare] = useState(0)
  useEffect(() => {
    let frame = 0
    const read = () => {
      frame = 0
      const box = ref.current?.getBoundingClientRect()
      if (!box) return
      if (box.top > window.innerHeight * 1.5 || box.bottom < -window.innerHeight) return
      setShare(Math.round(clamp(measure(box, window.innerHeight)) * PRECISION) / PRECISION)
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(read)
    }
    read()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
    }
  }, [ref, measure])
  return share
}

/** 0 when the top edge appears at the bottom of the window, 1 when it reaches the header. */
export const arriving: Measure = (box, viewport) => (viewport - box.top) / (viewport * 0.92)

/** 0 when a tall element's top meets the top of the window, 1 when its bottom meets the bottom. */
export const through: Measure = (box, viewport) => -box.top / Math.max(1, box.height - viewport)
