import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { Hillside, HILLSIDE_FOOT } from '@/components/live/Hillside'
import { ActionLink } from '@/components/ui/Action'
import { AREAS, type Area, type AreaId } from '@/content/areas'
import { STAYS } from '@/content/stays'
import { HILLSIDE, onHillside } from '@/content/terrain/hillside'
import { Panel } from './Panel'
import './stay-panel.css'

/**
 * Where each name goes, in drawing units, so that no two collide. `rise` lifts it above its village on
 * a pole; negative values hang it below. `shift` slides it sideways from the pole.
 */
const LABELS: Partial<Record<AreaId, { rise: number; shift: number }>> = {
  landing: { rise: -16, shift: -140 },
  colony: { rise: -16, shift: -66 },
  chaugan: { rise: -16, shift: -26 },
  ghornala: { rise: 92, shift: 0 },
  upper: { rise: 122, shift: 0 },
  gunehar: { rise: 96, shift: 0 },
  billing: { rise: 34, shift: -40 },
}

const DRAWING_HEIGHT = HILLSIDE.height + HILLSIDE_FOOT

function cheapest(area: Area): string | null {
  const prices = STAYS.flatMap(stay => (stay.area === area.id && stay.low !== null ? [stay.low] : []))
  return prices.length ? `from ₹${Math.min(...prices).toLocaleString('en-IN')}` : null
}

const percent = (n: number, of: number) => `${((n / of) * 100).toFixed(2)}%`

export function StayPanel() {
  return (
    <Panel
      id="stay"
      lede="Bir is a slope, so choosing a bed is mostly choosing a height. The bottom has the bus, the monasteries and the landing field. Every hundred metres up buys you quiet and costs you a walk home from dinner."
      actions={
        <>
          <ActionLink to="/stay">Find a bed</ActionLink>
          <Link to="/stay#areas" viewTransition className="link">
            Which part of Bir?
          </Link>
        </>
      }
    >
      <div className="stay-hill">
        <Hillside className="block w-full" />
        <ul className="stay-hill-labels">
          {AREAS.map(area => {
            const label = LABELS[area.id]
            return label && <Pin key={area.id} area={area} {...label} />
          })}
        </ul>
      </div>
    </Panel>
  )
}

function Pin({ area, rise, shift }: { area: Area; rise: number; shift: number }) {
  const spot = onHillside(area.lon, area.altitude)
  const price = cheapest(area)
  return (
    <li
      className={rise > 0 ? 'stay-pin stay-pin-up' : 'stay-pin stay-pin-down'}
      style={
        {
          left: percent(spot.x, HILLSIDE.width),
          top: percent(spot.y - Math.max(0, rise), DRAWING_HEIGHT),
          height: percent(Math.abs(rise), DRAWING_HEIGHT),
          '--shift': `${((shift / HILLSIDE.width) * 100).toFixed(2)}cqw`,
        } as CSSProperties
      }
    >
      <Link to={`/stay?area=${area.id}#beds`} viewTransition className="stay-pin-label">
        <span className="font-display text-[1.25rem] font-bold leading-none">{area.name}</span>
        <span className="narrow text-sm font-semibold leading-tight">
          {area.altitude.toLocaleString('en-IN')} m{price && `, ${price}`}
        </span>
      </Link>
    </li>
  )
}
