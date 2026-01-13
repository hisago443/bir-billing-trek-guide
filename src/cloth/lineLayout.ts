import type { StageLayout } from './stage'

/** Where the five hero flags hang for a given window size. */

export interface LineLayout extends StageLayout {
  compact: boolean
}

const COMPACT_BELOW = 768
const FLAG_RATIO = 1.25

const clamp = (min: number, value: number, max: number) => Math.min(max, Math.max(min, value))

export function lineLayout(width: number, viewport: number, count: number): LineLayout {
  const compact = width < COMPACT_BELOW
  const side = width * (compact ? 0.022 : 0.02)
  const minGap = width * (compact ? 0.016 : 0.016)
  const fit = (width - side * 2 - minGap * (count - 1)) / count
  const flagWidth = Math.min(fit, (viewport * 0.35) / FLAG_RATIO)
  const flagHeight = flagWidth * (compact ? 1.35 : FLAG_RATIO)
  const gap = (width - side * 2 - flagWidth * count) / (count - 1)
  const cordLeft = compact ? 70 : 78
  const cordRight = compact ? 64 : 92
  const sag = compact ? 14 : clamp(34, width * 0.042, 74)
  return {
    compact,
    width,
    height: Math.round(cordLeft + sag + flagHeight * 1.14 + 40),
    cordLeft,
    cordRight,
    sag,
    flagWidth,
    flagHeight,
    lefts: Array.from({ length: count }, (_, i) => side + i * (flagWidth + gap)),
  }
}

/** Resting height of the cord above a given x, for placing the real links over the cloth. */
export function cordHeight(layout: StageLayout, x: number): number {
  const u = x / layout.width
  return layout.cordLeft + (layout.cordRight - layout.cordLeft) * u + 4 * layout.sag * u * (1 - u)
}
