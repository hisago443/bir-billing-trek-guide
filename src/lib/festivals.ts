import type { Festival } from '@/content/festivals'

/** Dates go stale. These helpers make sure last year's never get printed as if they were still ahead. */

/** The day after a dated festival ends, its exact date is history. */
export const isPast = (festival: Festival, today: string): boolean => festival.next !== undefined && festival.next.to < today

/** The year starting from this month, so whatever is coming up is at the top. */
export function fromMonth(festivals: readonly Festival[], month: number, today: string): readonly Festival[] {
  const wait = (festival: Festival) => {
    const months = (festival.month - month + 12) % 12
    return months === 0 && isPast(festival, today) ? 12 : months
  }
  return [...festivals].sort((a, b) => wait(a) - wait(b) || (a.next?.from ?? '').localeCompare(b.next?.from ?? ''))
}

const MS_PER_DAY = 86_400_000

/** "On now", "Tomorrow", "In 46 days". Nothing for festivals without an exact date. */
export function countdown(festival: Festival, today: string): string | null {
  if (!festival.next || isPast(festival, today)) return null
  const days = Math.round((Date.parse(festival.next.from) - Date.parse(today)) / MS_PER_DAY)
  if (days <= 0) return 'On now'
  return days === 1 ? 'Tomorrow' : `In ${days} days`
}
