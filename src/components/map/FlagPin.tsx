import clsx from 'clsx'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import type { FlagId } from '@/cloth/emblems'
import type { TerrainMap } from '@/content/terrain/mapTypes'
import { placeOnMap } from '@/lib/mapProjection'

interface FlagPinProps {
  map: TerrainMap
  lat: number
  lon: number
  tone: FlagId
  label: string
  note?: string
  to: string
  /** Which side of the pole the flag flies on. */
  side?: 'left' | 'right'
  /** Pole length in pixels. Lengthen one to lift its flag clear of a neighbour. */
  pole?: number
}

/** A labelled flag standing on a place. Lay it over a ReliefMap inside a relative box. */
export function FlagPin({ map, lat, lon, tone, label, note, to, side = 'right', pole = 46 }: FlagPinProps) {
  return (
    <Link
      to={to}
      viewTransition
      className={clsx('pin', `tone-${tone}`, side === 'left' && 'pin-left')}
      style={{ ...placeOnMap(map, lat, lon), '--pole': `${pole}px` } as CSSProperties}
    >
      <span className="pin-pole" />
      <span className="pin-flag">
        {label}
        {note && <span className="pin-note">{note}</span>}
      </span>
    </Link>
  )
}
