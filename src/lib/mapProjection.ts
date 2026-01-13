import type { TerrainMap } from '@/content/terrain/mapTypes'

/** Web-Mercator, the same projection the terrain layers were cut in. */
const mercator = (lat: number) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360))

export interface MapPoint {
  x: number
  y: number
}

export function onMap(map: TerrainMap, lat: number, lon: number): MapPoint {
  const { west, east, north, south } = map.bounds
  return {
    x: ((lon - west) / (east - west)) * map.width,
    y: ((mercator(north) - mercator(lat)) / (mercator(north) - mercator(south))) * map.height,
  }
}

/** Position of a place as CSS percentages, for labels laid over the drawing. */
export function placeOnMap(map: TerrainMap, lat: number, lon: number): { left: string; top: string } {
  const { x, y } = onMap(map, lat, lon)
  return { left: `${((x / map.width) * 100).toFixed(3)}%`, top: `${((y / map.height) * 100).toFixed(3)}%` }
}

export function isOnMap(map: TerrainMap, lat: number, lon: number): boolean {
  const { x, y } = onMap(map, lat, lon)
  return x >= 0 && x <= map.width && y >= 0 && y <= map.height
}
