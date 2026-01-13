import type { ProfilePoint } from '@/content/terrain/mapTypes'

/** Turns a walk's heights into a drawing 1000 wide and 100 tall, to be stretched into any box. */
export interface Scale {
  low: number
  high: number
}

export const WIDTH = 1000
export const HEIGHT = 100

/** Every walk in the list shares this one, so a ridge and a pass can be compared by eye. */
export const SHARED: Scale = { low: 1150, high: 4950 }

const ROUND = 100

/** One walk on its own, with room above the top for names. */
export function ownScale(profile: readonly ProfilePoint[]): Scale {
  const heights = profile.map(([, metres]) => metres)
  const low = Math.min(...heights)
  const range = Math.max(400, Math.max(...heights) - low)
  return { low: Math.floor((low - range * 0.35) / ROUND) * ROUND, high: Math.ceil((low + range * 1.35) / ROUND) * ROUND }
}

export const down = (metres: number, { low, high }: Scale) => ((high - metres) / (high - low)) * HEIGHT

export function edgeOf(profile: readonly ProfilePoint[], scale: Scale): string {
  const length = profile[profile.length - 1][0]
  return profile.map(([km, metres]) => `${((km / length) * WIDTH).toFixed(1)} ${down(metres, scale).toFixed(2)}`).join('L')
}
