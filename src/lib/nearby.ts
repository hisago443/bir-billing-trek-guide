/** Straight-line distances, for "what else is close". Walking is always further. */

export interface Spot {
  lat: number
  lon: number
}

const KM_PER_DEGREE = 111.2

/** Flat-earth arithmetic, which is accurate to a few metres across one valley. */
export function kmBetween(a: Spot, b: Spot): number {
  const north = (a.lat - b.lat) * KM_PER_DEGREE
  const east = (a.lon - b.lon) * KM_PER_DEGREE * Math.cos((a.lat * Math.PI) / 180)
  return Math.hypot(north, east)
}

export interface Near<T> {
  item: T
  km: number
}

export function nearest<T extends Spot>(from: Spot, items: readonly T[], count: number): readonly Near<T>[] {
  return items
    .filter(item => item !== from)
    .map(item => ({ item, km: kmBetween(from, item) }))
    .sort((a, b) => a.km - b.km)
    .slice(0, count)
}

/** 0.27 becomes "About 250 m", 6.2 becomes "About 6 km". */
export function roughly(km: number): string {
  if (km < 0.05) return 'Next door'
  if (km < 0.95) return `About ${Math.max(50, Math.round((km * 1000) / 50) * 50)} m`
  return `About ${km < 3 ? km.toFixed(1).replace('.0', '') : Math.round(km)} km`
}
