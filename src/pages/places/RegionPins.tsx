import { useEffect, useRef } from 'react'
import { FlagPin } from '@/components/map/FlagPin'
import { ReliefMap } from '@/components/map/ReliefMap'
import { areaById } from '@/content/areas'
import { PLACES } from '@/content/places'
import { REGION_MAP } from '@/content/terrain/regionMap'
import { onMap, placeOnMap } from '@/lib/mapProjection'
import './places.css'

const HOME = areaById('chaugan')
const HOME_SHARE = onMap(REGION_MAP, HOME.lat, HOME.lon).x / REGION_MAP.width
const SNOW_LINE = 4000

/** Which way each flag flies, so that the crowd around Bir stays readable. */
const LEAN: Record<string, { side?: 'left'; pole?: number }> = {
  'billing-meadow': { side: 'left', pole: 64 },
  gunehar: { pole: 30 },
  andretta: { side: 'left' },
  baijnath: { side: 'left', pole: 40 },
  rajgundha: { pole: 58 },
  'barot-valley': { pole: 44 },
}

/** Everywhere on the list, on the ground it stands on. On a phone it opens with Bir in the middle. */
export function RegionPins() {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const region = box.current
    if (region) region.scrollLeft = region.scrollWidth * HOME_SHARE - region.clientWidth / 2
  }, [])
  return (
    <div ref={box} className="region" tabIndex={0} role="region" aria-label="Map of places around Bir">
      <div className="region-ground">
        <ReliefMap map={REGION_MAP} snowAbove={SNOW_LINE} className="block h-full w-full" />
        <div className="region-home" style={placeOnMap(REGION_MAP, HOME.lat, HOME.lon)} aria-hidden="true">
          <span>Bir</span>
        </div>
        {PLACES.map(place => (
          <FlagPin
            key={place.slug}
            map={REGION_MAP}
            lat={place.lat}
            lon={place.lon}
            tone={place.tone}
            label={place.name}
            note={`${place.km} km`}
            to={`/places/${place.slug}`}
            {...LEAN[place.slug]}
          />
        ))}
      </div>
    </div>
  )
}
