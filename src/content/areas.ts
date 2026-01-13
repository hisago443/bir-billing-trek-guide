/**
 * Bir is a string of settlements on one slope, so where you sleep and eat is mostly a question of
 * height. Altitudes are read from elevation data at the coordinates mapped in OpenStreetMap.
 */

export type AreaId = 'landing' | 'colony' | 'chaugan' | 'upper' | 'gunehar' | 'ghornala' | 'billing' | 'rajgundha'

export interface Area {
  id: AreaId
  name: string
  altitude: number
  lat: number
  lon: number
  /** What it is like, in one sentence. */
  line: string
  /** Who should pick it. */
  suits: string
}

export const AREAS: readonly Area[] = [
  {
    id: 'landing',
    name: 'Landing field',
    altitude: 1413,
    lat: 32.0423,
    lon: 76.7085,
    line: 'An open field in Keori, with cafés along the lane to Suja and wings coming down until late afternoon.',
    suits: 'Flyers, and anyone who came to watch them.',
  },
  {
    id: 'colony',
    name: 'Tibetan Colony',
    altitude: 1414,
    lat: 32.0363,
    lon: 76.7136,
    line: 'Monasteries, momos, the taxi square and the stop where most Delhi coaches let you off.',
    suits: 'First visits without a car. Foreign passport holders need a permit to sleep here.',
  },
  {
    id: 'chaugan',
    name: 'Chaugan',
    altitude: 1420,
    lat: 32.0325,
    lon: 76.7213,
    line: 'The crossroads that joins everything up: a kilometre to the Colony, two up to the old village.',
    suits: 'People who want to be ten minutes from most things and on top of none.',
  },
  {
    id: 'gunehar',
    name: 'Gunehar',
    altitude: 1551,
    lat: 32.0391,
    lon: 76.7394,
    line: 'A separate village two kilometres east of Upper Bir, on the way to its waterfall.',
    suits: 'Quiet, fields, and a longer walk to dinner.',
  },
  {
    id: 'upper',
    name: 'Upper Bir',
    altitude: 1582,
    lat: 32.0473,
    lon: 76.7245,
    line: 'The old farming village and bazaar at the top of the slope, with the bus stand and the road to Billing.',
    suits: 'Homestays, early starts for walkers, and views over the whole valley.',
  },
  {
    id: 'ghornala',
    name: 'Ghornala',
    altitude: 1654,
    lat: 32.0584,
    lon: 76.7135,
    line: 'A hillside village in oak and deodar, forty minutes to an hour on foot above everything else.',
    suits: 'Forest camps, and nobody dropping in by accident.',
  },
  {
    id: 'billing',
    name: 'Billing',
    altitude: 2430,
    lat: 32.0596,
    lon: 76.7443,
    line: 'The take-off meadow, fourteen kilometres of bends above Bir. Cold at night, and very full of stars.',
    suits: 'Campers who want to be first at the launch.',
  },
  {
    id: 'rajgundha',
    name: 'Rajgundha',
    altitude: 2500,
    lat: 32.0911,
    lon: 76.7661,
    line: 'A farming valley over the ridge from Billing, usually shut in by snow from December to March.',
    suits: 'Trekkers, and people hiding from their phones.',
  },
]

export function areaById(id: AreaId): Area {
  const area = AREAS.find(a => a.id === id)
  if (!area) throw new Error(`No area called ${id}`)
  return area
}
