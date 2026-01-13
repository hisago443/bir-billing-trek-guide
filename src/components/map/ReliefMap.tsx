import { memo, type ReactNode } from 'react'
import type { MapLineKind, TerrainMap } from '@/content/terrain/mapTypes'
import './relief-map.css'

interface ReliefMapProps {
  map: TerrainMap
  /** Ground above this height is white cloth: the snow that lies for much of the year. */
  snowAbove?: number
  /** Drawn in map units, on top of the ground: routes, flight lines. */
  children?: ReactNode
  /** An SVG viewBox in map units, to show one corner of the map. */
  view?: string
  className?: string
}

const VALLEY = [232, 243, 234] as const
const RIDGE = [58, 158, 108] as const
const SNOW = '#fbfbf8'

/** How far each layer's shadow falls, in map units. */
const DROP = 'translate(2.5 4)'

function clothFor(share: number): string {
  const mix = VALLEY.map((from, i) => Math.round(from + (RIDGE[i] - from) * share))
  return `rgb(${mix.join(' ')})`
}

/** Hills built from stacked layers of cloth, one for every step in height. */
export const ReliefMap = memo(function ReliefMap({ map, snowAbove = Infinity, children, view, className }: ReliefMapProps) {
  const steps = map.layers.length
  return (
    <svg viewBox={view ?? `0 0 ${map.width} ${map.height}`} className={className} aria-hidden="true">
      <rect width={map.width} height={map.height} fill={clothFor(0)} />
      {map.layers.map(({ altitude, path }, i) => (
        <g key={altitude} fillRule="evenodd">
          <path d={path} transform={DROP} className="relief-shadow" />
          <path d={path} fill={altitude >= snowAbove ? SNOW : clothFor((i + 1) / steps)} className="relief-edge" />
        </g>
      ))}
      {map.lines.map(({ kind, name, path }) => (
        <MapLine key={name} kind={kind} path={path} />
      ))}
      {children}
    </svg>
  )
})

/** Two strokes each, so that lines stay readable on every shade of green. */
function MapLine({ kind, path }: { kind: MapLineKind; path: string }) {
  return (
    <g className={`map-line map-${kind}`}>
      <path d={path} className="map-line-under" />
      <path d={path} className="map-line-over" />
    </g>
  )
}
