import { FLIGHT } from '@/content/terrain/flight'

/**
 * The drawing of a tandem flight, side on, seen the way you see it from the landing field: the launch
 * high on the right, the field low on the left. Ground, height and distance share one scale, in metres.
 *
 * The ground is measured. The line through the air is a typical one: out from the hill, two turns in
 * a thermal, a long glide over the forest, then a few bends to lose height above the field.
 */

export interface AirPoint {
  /** Metres out from the launch. */
  x: number
  /** Metres above sea level. */
  altitude: number
}

export const VIEW = { width: FLIGHT.distance, top: 2720, bottom: 1330 } as const
export const VIEW_HEIGHT = VIEW.top - VIEW.bottom

const y = (altitude: number) => VIEW.top - altitude
const across = (fromLaunch: number) => VIEW.width - fromLaunch

export function groundPath(floor: number = VIEW.bottom): string {
  const line = surfacePath.replace('M', 'L')
  const beyond = 6000
  return `M${across(-beyond)} ${y(floor)}V${y(FLIGHT.takeOff + 60)}H${across(-420)}L${across(-40)} ${y(FLIGHT.takeOff)}${line}H${across(beyond + VIEW.width)}V${y(floor)}Z`
}

const GROUND_STEP = FLIGHT.distance / (FLIGHT.ground.length - 1)

/** Just the line of the slope, without the earth under it. */
export const surfacePath = FLIGHT.ground.map((altitude, i) => `${i ? 'L' : 'M'}${Math.round(across(i * GROUND_STEP))} ${Math.round(y(altitude))}`).join('')

/** Drawing height of the ground a given distance out from the launch. */
export function surfaceAt(fromLaunch: number): number {
  return Math.round(y(FLIGHT.ground[Math.min(FLIGHT.ground.length - 1, Math.round(fromLaunch / GROUND_STEP))]))
}

const THERMAL = { x: 860, radius: 105, turns: 2, climb: 95 }
const FIELD = { x: 3420, swing: 230, bends: 2.5 }
const STEPS = 60

const steps = (n: number) => Array.from({ length: n + 1 }, (_, i) => i / n)
const mix = (a: number, b: number, t: number) => a + (b - a) * t

function buildPath(): AirPoint[] {
  const away = steps(12).map(t => ({ x: mix(0, THERMAL.x, t), altitude: FLIGHT.takeOff + 4 - 62 * t ** 1.4 }))
  const thermalBase = FLIGHT.takeOff - 58
  const turning = steps(STEPS)
    .slice(1)
    .map(t => {
      const angle = t * THERMAL.turns * Math.PI * 2
      return {
        x: THERMAL.x + Math.sin(angle) * THERMAL.radius + t * 130,
        altitude: thermalBase + t * THERMAL.climb + (1 - Math.cos(angle)) * THERMAL.radius * 0.42,
      }
    })
  const top = turning[turning.length - 1]
  const over = { x: FIELD.x - FIELD.swing * 0.4, altitude: 1700 }
  const glide = steps(24)
    .slice(1)
    .map(t => ({ x: mix(top.x, over.x, t), altitude: mix(top.altitude, over.altitude, t) + Math.sin(t * Math.PI * 3) * 9 }))
  const landing = steps(STEPS)
    .slice(1)
    .map(t => ({
      x: mix(over.x, FLIGHT.distance - 40, t ** 1.6) + Math.sin(t * FIELD.bends * Math.PI * 2) * FIELD.swing * (1 - t) ** 0.7,
      altitude: mix(over.altitude, FLIGHT.landing + 6, t),
    }))
  return [...away, ...turning, ...glide, ...landing]
}

export const AIR = buildPath()

const lengths = AIR.reduce<number[]>((sum, point, i) => {
  const last = AIR[i - 1]
  return [...sum, last ? sum[i - 1] + Math.hypot(point.x - last.x, point.altitude - last.altitude) : 0]
}, [])
const total = lengths[lengths.length - 1]

export const airPath = AIR.map((p, i) => `${i ? 'L' : 'M'}${across(p.x).toFixed(1)} ${y(p.altitude).toFixed(1)}`).join('')
export const airLength = total

/** Where the glider is after a share (0 to 1) of the flight, and which way it is pointing. */
export function gliderAt(share: number): { altitude: number; x: number; y: number; heading: 1 | -1 } {
  const target = Math.min(1, Math.max(0, share)) * total
  const i = Math.max(1, lengths.findIndex(length => length >= target))
  const [a, b] = [AIR[i - 1], AIR[i]]
  const t = (target - lengths[i - 1]) / (lengths[i] - lengths[i - 1] || 1)
  const altitude = mix(a.altitude, b.altitude, t)
  return { altitude, x: across(mix(a.x, b.x, t)), y: y(altitude), heading: b.x >= a.x ? -1 : 1 }
}

/** Height above the sea at a share of the flight, for the altimeter. */
export function altitudeAt(share: number): number {
  return VIEW.top - gliderAt(share).y
}
