/** The year in Bir, month by month. Weather is a long-run average from a model grid cell, so round it in your head. */

export type FlyingSeason = 'best' | 'good' | 'chancy' | 'part' | 'closed'

export interface Month {
  id: string
  name: string
  flying: FlyingSeason
  /** Celsius, in Bir itself. */
  high: number
  low: number
  /** Millimetres of rain (and at Billing, snow). */
  rain: number
}

export const MONTHS: readonly Month[] = [
  { id: 'january', name: 'January', flying: 'chancy', high: 13, low: 0, rain: 105 },
  { id: 'february', name: 'February', flying: 'chancy', high: 15, low: 2, rain: 147 },
  { id: 'march', name: 'March', flying: 'good', high: 20, low: 6, rain: 117 },
  { id: 'april', name: 'April', flying: 'good', high: 26, low: 11, rain: 84 },
  { id: 'may', name: 'May', flying: 'good', high: 30, low: 15, rain: 103 },
  { id: 'june', name: 'June', flying: 'chancy', high: 29, low: 18, rain: 200 },
  { id: 'july', name: 'July', flying: 'closed', high: 26, low: 20, rain: 510 },
  { id: 'august', name: 'August', flying: 'closed', high: 25, low: 20, rain: 465 },
  { id: 'september', name: 'September', flying: 'part', high: 25, low: 16, rain: 146 },
  { id: 'october', name: 'October', flying: 'best', high: 23, low: 11, rain: 34 },
  { id: 'november', name: 'November', flying: 'best', high: 20, low: 6, rain: 24 },
  { id: 'december', name: 'December', flying: 'chancy', high: 16, low: 3, rain: 45 },
]

/** Said the same way everywhere, and always next to the colour that stands for it. */
export const FLYING_SEASONS: Record<FlyingSeason, { word: string; tone: 'walk' | 'fly' | 'stay' | 'eat' }> = {
  best: { word: 'Best', tone: 'walk' },
  good: { word: 'Good', tone: 'fly' },
  chancy: { word: 'Some days', tone: 'stay' },
  part: { word: 'From the 16th', tone: 'stay' },
  closed: { word: 'Banned', tone: 'eat' },
}
