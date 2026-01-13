import { useEffect, useState } from 'react'

/** The time in Bir, wherever the visitor happens to be. India has one zone and no daylight saving. */

const IST_OFFSET_MINUTES = 330

export interface BirTime {
  year: number
  month: number
  day: number
  hours: number
  minutes: number
  /** Minutes since midnight. */
  ofDay: number
  weekday: number
  iso: string
}

export function birTime(at: number = Date.now()): BirTime {
  const local = new Date(at + IST_OFFSET_MINUTES * 60_000)
  const hours = local.getUTCHours()
  const minutes = local.getUTCMinutes()
  return {
    year: local.getUTCFullYear(),
    month: local.getUTCMonth() + 1,
    day: local.getUTCDate(),
    hours,
    minutes,
    ofDay: hours * 60 + minutes,
    weekday: local.getUTCDay(),
    iso: local.toISOString().slice(0, 16),
  }
}

/** 13:05 becomes "1:05 pm". */
export function clockLabel(minutesOfDay: number): string {
  const wrapped = ((Math.round(minutesOfDay) % 1440) + 1440) % 1440
  const hours = Math.floor(wrapped / 60)
  const minutes = String(wrapped % 60).padStart(2, '0')
  return `${hours % 12 || 12}:${minutes} ${hours < 12 ? 'am' : 'pm'}`
}

export function isoClock(iso: string): string {
  return clockLabel(Number(iso.slice(11, 13)) * 60 + Number(iso.slice(14, 16)))
}

const TICK_MS = 20_000

export function useBirTime(): BirTime {
  const [time, setTime] = useState(() => birTime())
  useEffect(() => {
    const id = window.setInterval(() => setTime(birTime()), TICK_MS)
    return () => window.clearInterval(id)
  }, [])
  return time
}
