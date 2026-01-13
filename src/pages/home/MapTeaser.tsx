import { FlagPin } from '@/components/map/FlagPin'
import { ReliefMap } from '@/components/map/ReliefMap'
import { ActionLink } from '@/components/ui/Action'
import { BIR_MAP } from '@/content/terrain/birMap'
import { onMap } from '@/lib/mapProjection'
import './map-teaser.css'

/** Roughly how a first flight wanders down: along the ridge, over Bari, and round into the wind. */
const GLIDE = [
  [32.0596, 76.7443],
  [32.0612, 76.7355],
  [32.0583, 76.7262],
  [32.0592, 76.7178],
  [32.0531, 76.7128],
  [32.0479, 76.7142],
  [32.0452, 76.7071],
  [32.0423, 76.7085],
] as const

function smoothPath(points: readonly { x: number; y: number }[]): string {
  const [first, ...rest] = points
  let d = `M${first.x.toFixed(0)} ${first.y.toFixed(0)}`
  rest.forEach((point, i) => {
    const before = points[Math.max(0, i - 1)]
    const from = points[i]
    const after = points[Math.min(points.length - 1, i + 2)]
    const c1 = [from.x + (point.x - before.x) / 6, from.y + (point.y - before.y) / 6]
    const c2 = [point.x - (after.x - from.x) / 6, point.y - (after.y - from.y) / 6]
    d += `C${[...c1, ...c2, point.x, point.y].map(n => n.toFixed(0)).join(' ')}`
  })
  return d
}

const GLIDE_PATH = smoothPath(GLIDE.map(([lat, lon]) => onMap(BIR_MAP, lat, lon)))

/** The hills between the landing field and Billing, with one flag for each thing people come to do. */
export function MapTeaser() {
  return (
    <section aria-labelledby="map-teaser" className="map-teaser">
      <div className="map-teaser-ground">
        <ReliefMap map={BIR_MAP} className="block h-full w-full">
          <path d={GLIDE_PATH} className="map-teaser-glide-under" />
          <path d={GLIDE_PATH} className="map-teaser-glide" />
        </ReliefMap>
        <FlagPin map={BIR_MAP} lat={32.05958} lon={76.74434} tone="fly" side="left" label="Billing" note="Take-off, 2,430 m" to="/fly" pole={70} />
        <FlagPin map={BIR_MAP} lat={32.04227} lon={76.70853} tone="fly" side="left" label="Landing field" note="1,410 m" to="/fly/first-flight" pole={54} />
        <FlagPin map={BIR_MAP} lat={32.037} lon={76.71218} tone="pray" label="Chokling Monastery" to="/pray/chokling" pole={60} />
        <FlagPin map={BIR_MAP} lat={32.05167} lon={76.68944} tone="pray" label="Sherabling" note="In the pine forest" to="/pray/palpung-sherabling" pole={56} />
        <FlagPin map={BIR_MAP} lat={32.03378} lon={76.7184} tone="eat" label="Tibetan Colony" note="Noodles, coffee, the night bus" to="/eat" pole={44} />
        <FlagPin map={BIR_MAP} lat={32.04452} lon={76.72551} tone="stay" label="Upper Bir" note="Quiet, and 170 m higher" to="/stay?area=upper#beds" pole={48} />
        <FlagPin map={BIR_MAP} lat={32.0485} lon={76.75633} tone="walk" label="Gunehar waterfall" to="/walk/gunehar-waterfall" pole={42} />
      </div>
      <div className="map-teaser-copy">
        <h2 id="map-teaser" className="text-title">
          The whole of it is ten kilometres across
        </h2>
        <p className="mt-4 max-w-measure text-lede leading-snug">
          Three villages, a colony, a forest and a road with a lot of bends. Every layer of cloth on this map is a hundred metres of climbing.
        </p>
        <ActionLink to="/map" className="mt-6">
          Open the map
        </ActionLink>
      </div>
    </section>
  )
}
