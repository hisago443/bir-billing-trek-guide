import { Checked } from '@/components/page/Checked'
import { Masthead } from '@/components/page/Masthead'
import { Meta } from '@/components/page/Meta'
import { Onward } from '@/components/page/Onward'
import { Row, Rows } from '@/components/page/Rows'
import { PLACES, PLACES_CHECKED, type TimeNeeded } from '@/content/places'
import { OPEN_STREET_MAP } from '@/content/sources'
import { RegionPins } from './RegionPins'

const GROUPS: readonly { needs: TimeNeeded; title: string; note: string }[] = [
  { needs: 'morning', title: 'Back for lunch', note: 'An hour or two there, and Bir again by early afternoon.' },
  { needs: 'day', title: 'A whole day', note: 'Start early. These roads are slower than the map thinks.' },
  { needs: 'night', title: 'Take a toothbrush', note: 'You could do them in a day. You would spend it in the car.' },
]

export default function PlacesPage() {
  return (
    <>
      <Meta
        title="Places near Bir"
        description={`${PLACES.length} places to go from Bir, from a village forty minutes away on foot to a rock-cut temple three hours off, with driving times and who should not bother.`}
      />
      <Masthead
        tone="fly"
        title="Places nearby"
        lede="Nearby is generous. Sixty-five kilometres here is two hours or more, so these are sorted by how much of your day they eat and not by how far away they look."
      />
      <RegionPins />
      <div className="page-x space-y-section py-section">
        {GROUPS.map(({ needs, title, note }) => (
          <section key={needs} aria-labelledby={`needs-${needs}`}>
            <h2 id={`needs-${needs}`} className="text-title">
              {title}
            </h2>
            <p className="mb-8 mt-3 max-w-measure text-lede leading-snug">{note}</p>
            <Rows>
              {PLACES.filter(place => place.needs === needs)
                .sort((a, b) => a.km - b.km)
                .map(place => (
                  <Row
                    key={place.slug}
                    to={`/places/${place.slug}`}
                    title={place.name}
                    line={
                      <>
                        {place.line}
                        <span className="narrow block text-sm">{place.drive}</span>
                      </>
                    }
                    data={`${place.km} km`}
                    tone={place.tone === 'pray' ? 'stay' : place.tone}
                  />
                ))}
            </Rows>
          </section>
        ))}
        <Checked on={PLACES_CHECKED} sources={[OPEN_STREET_MAP]}>
          Distances are by road from Chaugan. Each page lists its own sources.
        </Checked>
      </div>
      <Onward
        links={[
          { to: '/walk', title: 'Go on foot', hint: 'Nine walks, all drawn to one scale.', tone: 'walk' },
          { to: '/getting-here', title: 'Getting around', hint: 'Bus, train, taxi or plane.', tone: 'stay' },
          { to: '/map', title: 'The map', hint: 'Bir itself, layer by layer.', tone: 'fly' },
        ]}
      />
    </>
  )
}
