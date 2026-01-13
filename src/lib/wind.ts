import type { FlagId } from '@/cloth/emblems'
import type { Wind } from '@/cloth/sim'
import type { HourReading, Weather } from './weather'

/** Turns weather readings into words, into cloth movement, and into a cautious opinion on flying. */

const POINTS = ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'] as const

export function compass(degrees: number): (typeof POINTS)[number] {
  return POINTS[Math.round(degrees / 45) % 8]
}

const SPEECH: readonly [limit: number, words: string][] = [
  [3, 'barely moving'],
  [9, 'a light breeze'],
  [17, 'a steady breeze'],
  [26, 'a fresh wind'],
  [38, 'a strong wind'],
  [Infinity, 'a gale'],
]

export function windWords(kmh: number): string {
  return SPEECH.find(([limit]) => kmh < limit)?.[1] ?? 'a gale'
}

/** The hero photo looks from the ridge down the valley, roughly south-south-west. */
const CAMERA_AZIMUTH = 205
const PUSH = { base: 230, perKmh: 27, max: 760 }

/** Cloth forces for a visitor standing at take-off, looking down at the valley. */
export function clothWind(kmh: number, gust: number, from: number): Wind {
  const heading = ((from + 180 - CAMERA_AZIMUTH) * Math.PI) / 180
  const push = Math.min(PUSH.max, PUSH.base + kmh * PUSH.perKmh)
  const across = Math.sin(heading)
  return {
    // Keep some sideways movement even when the wind is dead ahead: flags are never quite still.
    x: push * (Math.abs(across) < 0.45 ? 0.45 * (across < 0 ? -1 : 1) : across),
    z: -Math.cos(heading) * push * 0.55,
    gust: Math.min(1, 0.45 + Math.max(0, gust - kmh) / 30),
  }
}

export const CALM_DAY = { wind: 9, gust: 16, from: 215 } as const

export function windShare(kmh: number): number {
  return Math.min(1, Math.max(0.12, kmh / 32))
}

export type FlyVerdict = 'closed' | 'dark' | 'wet' | 'strong' | 'still' | 'good' | 'maybe'

const LIMITS = { rainChance: 45, windGood: 18, windMax: 26, gustMax: 34, stillBelow: 2 }

/** Every year tandem flying stops for the monsoon. Dates are day-of-year friendly month/day pairs. */
export const MONSOON_BAN = { from: [7, 15], to: [9, 15] } as const

export function inMonsoonBan(isoDate: string): boolean {
  const [, month, day] = isoDate.slice(0, 10).split('-').map(Number)
  const stamp = month * 100 + day
  return stamp >= MONSOON_BAN.from[0] * 100 + MONSOON_BAN.from[1] && stamp <= MONSOON_BAN.to[0] * 100 + MONSOON_BAN.to[1]
}

/** A guess for planning a day, never a clearance to fly. The pilot at the launch decides. */
export function flyVerdict(hour: HourReading): FlyVerdict {
  if (inMonsoonBan(hour.time)) return 'closed'
  const clock = Number(hour.time.slice(11, 13))
  if (!hour.isDay || clock < 8 || clock > 17) return 'dark'
  if (hour.rainChance > LIMITS.rainChance || hour.rain > 0.2 || hour.code >= 95) return 'wet'
  if (hour.wind > LIMITS.windMax || hour.gust > LIMITS.gustMax) return 'strong'
  if (hour.wind < LIMITS.stillBelow) return 'still'
  return hour.wind <= LIMITS.windGood ? 'good' : 'maybe'
}

/** How each verdict is said and which cloth it is shown on. The word always goes with the colour. */
export const VERDICTS: Record<FlyVerdict, { word: string; tone: FlagId }> = {
  good: { word: 'Looks flyable', tone: 'walk' },
  maybe: { word: 'Up to the pilot', tone: 'stay' },
  still: { word: 'Not enough wind', tone: 'pray' },
  strong: { word: 'Too windy', tone: 'eat' },
  wet: { word: 'Rain about', tone: 'eat' },
  dark: { word: 'Too early or late', tone: 'pray' },
  closed: { word: 'Monsoon ban', tone: 'eat' },
}

export const FLYING_HOURS = { first: 8, last: 17 } as const

/** The flyable part of one day, today being 0. */
export function flyingHours(weather: Weather, day = 0): HourReading[] {
  const date = weather.days[day]?.date
  return weather.hours.filter(hour => {
    const clock = Number(hour.time.slice(11, 13))
    return hour.time.slice(0, 10) === date && clock >= FLYING_HOURS.first && clock <= FLYING_HOURS.last
  })
}

/** One sentence about a day: the longest run of hours that look flyable, or why there are none. */
export function dayOutlook(hours: readonly HourReading[]): string {
  const verdicts = hours.map(flyVerdict)
  let best = { start: 0, length: 0 }
  let run = 0
  verdicts.forEach((verdict, i) => {
    run = verdict === 'good' ? run + 1 : 0
    if (run > best.length) best = { start: i - run + 1, length: run }
  })
  if (best.length >= 2) {
    const from = Number(hours[best.start].time.slice(11, 13))
    return `The wind looks kindest between ${hourWord(from)} and ${hourWord(from + best.length)}.`
  }
  const worst = (['closed', 'wet', 'strong', 'still'] as const).find(v => verdicts.filter(x => x === v).length > hours.length / 3)
  const REASONS = {
    closed: 'All flying is banned until 15 September.',
    wet: 'Rain is likely for much of the day. Walk, eat, try again tomorrow.',
    strong: 'More wind than tandem pilots like.',
    still: 'Hardly any wind. Pilots may be waiting on the grass.',
  } as const
  return worst ? REASONS[worst] : 'A mixed day. The pilots at the launch will decide.'
}

const hourWord = (hour: number) => (hour === 12 ? 'noon' : `${hour % 12 || 12} ${hour < 12 ? 'am' : 'pm'}`)
