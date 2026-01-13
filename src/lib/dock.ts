import { useSyncExternalStore } from 'react'

/**
 * On the home page the big flags shrink into the header as you scroll. This tiny store tells the
 * header when they have arrived, so the two sets of flags are never on screen together.
 */

let docked = false
const listeners = new Set<() => void>()

export function setDocked(next: boolean): void {
  if (next === docked) return
  docked = next
  listeners.forEach(notify => notify())
}

export function useDocked(): boolean {
  return useSyncExternalStore(
    onChange => {
      listeners.add(onChange)
      return () => listeners.delete(onChange)
    },
    () => docked,
  )
}
