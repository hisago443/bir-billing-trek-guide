import { clockLabel, type BirTime } from './clock'

/** Opening hours, counted in minutes since midnight. Sunday comes first, as in JavaScript dates. */

export type DayHours = readonly [open: number, close: number] | null
export type WeekHours = readonly DayHours[]

export const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const
export type Weekday = 'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat'

const ORDER: readonly Weekday[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat']

function minutes(clock: string): number {
  const [h, m] = clock.split(':').map(Number)
  return h * 60 + m
}

type Span = readonly [open: string, close: string]

/** week('09:00', '20:30', { wed: null }) reads: nine to half past eight, shut on Wednesday. */
export function week(open: string, close: string, except: Partial<Record<Weekday, Span | null>> = {}): WeekHours {
  return ORDER.map(day => {
    const span = day in except ? except[day] : ([open, close] as const)
    return span ? ([minutes(span[0]), minutes(span[1])] as const) : null
  })
}

export function isOpen(hours: WeekHours, weekday: number, ofDay: number): boolean {
  const today = hours[weekday]
  return today !== null && today !== undefined && ofDay >= today[0] && ofDay < today[1]
}

/** "Open until 8:30 pm", "Opens at 9:00 am", "Shut on Wednesdays", "Shut for the day". */
export function statusLine(hours: WeekHours, time: Pick<BirTime, 'weekday' | 'ofDay'>): string {
  const today = hours[time.weekday]
  if (!today) return `Shut on ${WEEKDAYS[time.weekday]}s`
  if (time.ofDay < today[0]) return `Opens at ${shortClock(today[0])}`
  return time.ofDay < today[1] ? `Open until ${shortClock(today[1])}` : 'Shut for the day'
}

/** 9:00 am becomes 9 am; 8:30 pm stays as it is. */
export function shortClock(ofDay: number): string {
  return clockLabel(ofDay).replace(':00', '')
}

/** The usual hours plus the exceptions, in words. */
export function hoursLabel(hours: WeekHours): string {
  const counts = new Map<string, number>()
  hours.forEach(day => day && counts.set(day.join(), (counts.get(day.join()) ?? 0) + 1))
  const [usual] = [...counts].sort((a, b) => b[1] - a[1])[0]
  const [open, close] = usual.split(',').map(Number)
  const odd = hours.flatMap((day, i) => {
    if (!day) return [`shut ${WEEKDAYS[i]}`]
    return day.join() === usual ? [] : [`from ${shortClock(day[0])} on ${WEEKDAYS[i]}`]
  })
  const base = `${shortClock(open)} to ${shortClock(close)}`
  return odd.length ? `${base}, ${odd.join(', ')}` : `${base}, every day`
}
