export type MapLineKind = 'road' | 'trail' | 'river' | 'railway'

export interface TerrainMap {
  width: number
  height: number
  bounds: { west: number; east: number; north: number; south: number }
  /** Lowest first. Each path is all the ground above `altitude`. */
  layers: readonly { altitude: number; path: string }[]
  lines: readonly { kind: MapLineKind; name: string; path: string }[]
}

/** Kilometres along, metres above the sea. */
export type ProfilePoint = readonly [km: number, altitude: number]

export type LatLon = readonly [lat: number, lon: number]
