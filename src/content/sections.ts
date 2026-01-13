import type { FlagId } from '@/cloth/emblems'

/**
 * The five flags, in the only order prayer flags are ever strung: blue, white, red, green, yellow.
 * They are the site's navigation, so this list decides the header, the menu, the tabs and the hero.
 */

export interface Section {
  id: FlagId
  verb: string
  path: string
  /** What the section covers, for people and screen readers who need plain words. */
  plain: string
  /** The element each colour stands for. */
  element: string
  colour: string
  /** Sun-lit cloth colour used on the WebGL flags. */
  flagCloth: string
  /** Two short lines printed above the emblem on the big flag. */
  notes: readonly [string, string]
  /** Tailwind cannot build class names at runtime, so the tone class is spelled out. */
  tone: `tone-${FlagId}`
}

export const SECTIONS: readonly Section[] = [
  {
    id: 'fly',
    verb: 'Fly',
    path: '/fly',
    plain: 'Paragliding',
    element: 'sky',
    colour: 'blue',
    flagCloth: '#4f8bea',
    notes: ['tandem flights pilot courses and', 'what the wind is up to right now'],
    tone: 'tone-fly',
  },
  {
    id: 'pray',
    verb: 'Pray',
    path: '/pray',
    plain: 'Monasteries and culture',
    element: 'air',
    colour: 'white',
    flagCloth: '#f6f4ec',
    notes: ['monasteries festivals debate and', 'which way to walk around a stupa'],
    tone: 'tone-pray',
  },
  {
    id: 'eat',
    verb: 'Eat',
    path: '/eat',
    plain: 'Cafés and food',
    element: 'fire',
    colour: 'red',
    flagCloth: '#e8583f',
    notes: ['thukpa momos siddu wood fired', 'pizza and who is open right now'],
    tone: 'tone-eat',
  },
  {
    id: 'walk',
    verb: 'Walk',
    path: '/walk',
    plain: 'Treks and day walks',
    element: 'water',
    colour: 'green',
    flagCloth: '#33a36c',
    notes: ['day walks and long treks from', 'forty minutes to a fortnight'],
    tone: 'tone-walk',
  },
  {
    id: 'stay',
    verb: 'Stay',
    path: '/stay',
    plain: 'Places to sleep',
    element: 'earth',
    colour: 'yellow',
    flagCloth: '#f9c530',
    notes: ['bunk beds mud houses cabins and', 'tents on the take off meadow'],
    tone: 'tone-stay',
  },
]

export function sectionById(id: FlagId): Section {
  const section = SECTIONS.find(s => s.id === id)
  if (!section) throw new Error(`No section called ${id}`)
  return section
}

export function sectionForPath(pathname: string): Section | null {
  return SECTIONS.find(s => pathname === s.path || pathname.startsWith(`${s.path}/`)) ?? null
}
