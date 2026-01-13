import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

const FOCUS_TARGET = 'main'

/** New page: start at the top and move focus into it. Back button: leave the browser's position alone. */
export function ScrollManager() {
  const { pathname, hash } = useLocation()
  const action = useNavigationType()

  useEffect(() => {
    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView()
      return
    }
    if (action === 'POP') return
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.getElementById(FOCUS_TARGET)?.focus({ preventScroll: true })
  }, [pathname, hash, action])

  return null
}
