import type { ReactNode } from 'react'
import { HILLSIDE } from '@/content/terrain/hillside'

/** Woodcut shading: the nearer the slope, the more ink. */
const CUTS = [
  { gap: 7, ink: 2.1 },
  { gap: 6, ink: 3 },
  { gap: 5.5, ink: 4 },
  { gap: 1, ink: 1.2 },
] as const

/** Solid ground under the drawing, where the names of the lowest villages hang. */
export const HILLSIDE_FOOT = 74

interface HillsideProps {
  className?: string
  /** Windows, pins and labels, drawn in the same coordinates (see onHillside). */
  children?: ReactNode
}

/** The slope from the landing field up to Billing, seen from the south and cut like a block print. */
export function Hillside({ className, children }: HillsideProps) {
  return (
    <svg viewBox={`0 0 ${HILLSIDE.width} ${HILLSIDE.height + HILLSIDE_FOOT}`} aria-hidden="true" className={className}>
      <defs>
        {CUTS.map((cut, i) => (
          <pattern key={cut.gap} id={`cut-${i}`} width="60" height={cut.gap} patternUnits="userSpaceOnUse" patternTransform={`rotate(${-8 + i * 5})`}>
            <rect width="60" height={cut.ink} fill="rgb(var(--ink))" />
          </pattern>
        ))}
      </defs>
      {HILLSIDE.layers.map((path, i) => (
        <g key={path.slice(0, 40)}>
          <path d={path} fill="rgb(var(--cloth))" />
          <path d={path} fill={i === CUTS.length - 1 ? 'rgb(var(--ink))' : `url(#cut-${i})`} stroke="rgb(var(--ink))" strokeWidth="2.5" />
        </g>
      ))}
      <rect x="-4" y={HILLSIDE.height - 1} width={HILLSIDE.width + 8} height={HILLSIDE_FOOT + 1} fill="rgb(var(--ink))" />
      {children}
    </svg>
  )
}
