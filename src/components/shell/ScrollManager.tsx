import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

const FOCUS_TARGET = 'main'
/** Pages load on demand, so the target of a #link may turn up a little after the address changes. */
const PATIENCE_MS = 4000

function scrollToId(id: string): () => void {
  const since = performance.now()
  let frame = 0
  const look = () => {
    const target = document.getElementById(id)
    if (target) target.scrollIntoView()
    else if (performance.now() - since < PATIENCE_MS) frame = requestAnimationFrame(look)
  }
  look()
  return () => cancelAnimationFrame(frame)
}

/**
 * New page: start at the top and move focus into it. Back button: leave the browser's position alone.
 * A filter that rewrites the address of the same page does not move anything.
 */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const action = useNavigationType()
  const lastPath = useRef<string | null>(null)

  useEffect(() => {
    const samePage = lastPath.current === pathname
    lastPath.current = pathname
    if (samePage && action === 'REPLACE') return
    if (hash) return scrollToId(decodeURIComponent(hash.slice(1)))
    if (action === 'POP') return
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.getElementById(FOCUS_TARGET)?.focus({ preventScroll: true })
  }, [pathname, hash, key, action])

  return null
}
