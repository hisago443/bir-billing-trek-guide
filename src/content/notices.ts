import type { Source } from './sources'

/**
 * Orders that are in force for a while and then are not. Each one knows when we stop being sure of it,
 * so that an old notice turns into "ask first" instead of quietly becoming a lie.
 */

export type NoticeState = 'in-force' | 'unsure' | 'gone'

export interface Notice {
  title: string
  /** While it is certainly in force. */
  body: string
  /** After the date we can vouch for. */
  unsure: string
  from: string
  /** Last day we can state it as fact, ISO. */
  sureUntil: string
  /** Last day it is worth mentioning at all, ISO. */
  mentionUntil: string
  sources: readonly Source[]
}

/** The height, in metres, at and above which the winter order closes the trails. */
export const TREK_BAN_LINE = 2500

export const TREK_BAN: Notice = {
  title: 'Closed above 2,500 metres',
  body: 'On 20 December 2026 the Kangra administration banned trekking at 2,500 metres and above across the district until further orders. It is due to be looked at again around February.',
  unsure: 'Trekking at 2,500 metres and above was banned across Kangra from 20 December 2026, with a review expected around February. We cannot see from here whether that has been lifted. Ask at the police post in Bir before you set out.',
  from: '2026-12-20',
  sureUntil: '2027-01-31',
  mentionUntil: '2027-05-31',
  sources: [
    { label: 'UNI', href: 'https://www.uniindia.com/north-india/himachal-kangra-trekking-ban/273362' },
    { label: 'The Tribune', href: 'https://www.tribuneindia.com/news/himachal/as-winter-intensifies-trekking-above-2500-metres-banned-in-kangra-dist' },
    { label: 'The North News', href: 'https://www.thenorthnews.in/kangra-bans-trekking-above-2500-meters-during-winter/' },
  ],
}

/** `today` is an ISO date in Bir. */
export function noticeState(notice: Notice, today: string): NoticeState {
  if (today < notice.from || today > notice.mentionUntil) return 'gone'
  return today <= notice.sureUntil ? 'in-force' : 'unsure'
}
