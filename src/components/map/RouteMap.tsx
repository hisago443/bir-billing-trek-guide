import clsx from 'clsx'
import { useMemo } from 'react'
import { BIR_MAP } from '@/content/terrain/birMap'
import type { LatLon, TerrainMap } from '@/content/terrain/mapTypes'
import { REGION_MAP } from '@/content/terrain/regionMap'
import type { WalkStop } from '@/content/walks'
import { isOnMap, onMap, type MapPoint } from '@/lib/mapProjection'
import { ReliefMap } from './ReliefMap'
import './route-map.css'

interface RouteMapProps {
  trail: readonly LatLon[]
  stops: readonly WalkStop[]
  className?: string
}

/** With fewer points than this per kilometre the line joins places up rather than following a path. */
const SURVEYED = 3
const RATIO = 4 / 3
/** Closer than this the hills turn into a handful of blobs. */
const NARROWEST: Record<'near' | 'far', number> = { near: 620, far: 300 }
const SNOW_LINE = 4000

interface Frame {
  x: number
  y: number
  width: number
  height: number
}

/** A window of fixed shape around the route, kept inside the edges of the map. */
function frameAround(points: readonly MapPoint[], map: TerrainMap, narrowest: number): Frame {
  const xs = points.map(p => p.x)
  const ys = points.map(p => p.y)
  const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]
  const width = Math.min(map.width, map.height * RATIO, Math.max(narrowest, (right - left) * 1.6, (bottom - top) * 1.35 * RATIO))
  const height = width / RATIO
  const inside = (middle: number, size: number, limit: number) => Math.min(limit - size, Math.max(0, middle - size / 2))
  return { x: inside((left + right) / 2, width, map.width), y: inside((top + bottom) / 2, height, map.height), width, height }
}

/** The point a given share of the way along a line. */
function along(points: readonly MapPoint[], share: number): MapPoint {
  const steps = points.slice(1).map((p, i) => Math.hypot(p.x - points[i].x, p.y - points[i].y))
  let left = steps.reduce((sum, step) => sum + step, 0) * share
  for (let i = 0; i < steps.length; i++) {
    if (left <= steps[i] && steps[i] > 0) {
      const t = left / steps[i]
      return { x: points[i].x + (points[i + 1].x - points[i].x) * t, y: points[i].y + (points[i + 1].y - points[i].y) * t }
    }
    left -= steps[i]
  }
  return points[points.length - 1]
}

const EDGE_MARGIN = 0.02

/** True when part of the walk is beyond the edge of the largest map we have. */
export const runsOffMap = (trail: readonly LatLon[]): boolean => trail.some(([lat, lon]) => !isOnMap(REGION_MAP, lat, lon))

/** True when we only know the places a walk passes, not the path between them. */
export const isRough = (trail: readonly LatLon[], stops: readonly WalkStop[]): boolean => trail.length < stops[stops.length - 1].km * SURVEYED

/** One walk on the ground it crosses, with a name at each stop. */
export function RouteMap({ trail, stops, className }: RouteMapProps) {
  const { map, frame, path, marks } = useMemo(() => {
    const near = trail.every(([lat, lon]) => isOnMap(BIR_MAP, lat, lon))
    const chosen = near ? BIR_MAP : REGION_MAP
    const points = trail.map(([lat, lon]) => onMap(chosen, lat, lon))
    const total = stops[stops.length - 1].km
    return {
      map: chosen,
      frame: frameAround(points, chosen, near ? NARROWEST.near : NARROWEST.far),
      path: `M${points.map(p => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L')}`,
      marks: stops.map(stop => ({ stop, at: along(points, stop.km / total) })),
    }
  }, [trail, stops])
  const unit = frame.width / 100
  const rough = isRough(trail, stops)

  return (
    <div className={clsx('route-map', className)} aria-hidden="true">
      <ReliefMap map={map} snowAbove={SNOW_LINE} view={`${frame.x} ${frame.y} ${frame.width} ${frame.height}`} className="block h-full w-full">
        <path d={path} className="route-under" strokeWidth={unit * 1.5} />
        <path d={path} className="route-over" strokeWidth={unit * 0.75} strokeDasharray={rough ? `${unit * 2} ${unit * 1.6}` : undefined} />
      </ReliefMap>
      {marks.map(({ stop, at }) => {
        const share = (at.x - frame.x) / frame.width
        if (share < EDGE_MARGIN || share > 1 - EDGE_MARGIN) return null
        return (
          <span
            key={stop.name}
            className={clsx('route-stop', share > 0.55 && 'route-stop-left')}
            style={{ left: `${share * 100}%`, top: `${((at.y - frame.y) / frame.height) * 100}%` }}
          >
            <span className="route-name">{stop.name.split(',')[0]}</span>
          </span>
        )
      })}
    </div>
  )
}
