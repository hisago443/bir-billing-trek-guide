import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Head } from '@/components/page/Band'
import { Choice, type Option } from '@/components/page/Choice'
import { Row, Rows } from '@/components/page/Rows'
import { AREAS, areaById, type AreaId } from '@/content/areas'
import { STAY_KINDS, STAYS, type StayKind } from '@/content/stays'

type Where = 'all' | AreaId
type Kind = 'all' | StayKind
const AreaChoice = Choice<Where>
const KindChoice = Choice<Kind>

const AREA_OPTIONS: readonly Option<Where>[] = [{ id: 'all', label: 'Anywhere' }, ...AREAS.map(area => ({ id: area.id, label: area.name }))]
const KIND_OPTIONS: readonly Option<Kind>[] = [
  { id: 'all', label: 'Anything' },
  ...(Object.keys(STAY_KINDS) as StayKind[]).map(kind => ({ id: kind, label: STAY_KINDS[kind] })),
]

/** Cheapest first; the ones that will not say go last. */
const BY_PRICE = [...STAYS].sort((a, b) => (a.low ?? Infinity) - (b.low ?? Infinity) || a.name.localeCompare(b.name))

function pick<T extends string>(options: readonly Option<T>[], id: string | null): T {
  return (options.find(option => option.id === id) ?? options[0]).id
}

/** The filters live in the address, so a list can be sent to whoever you are travelling with. */
export function Beds() {
  const [params] = useSearchParams()
  const { hash } = useLocation()
  const navigate = useNavigate()
  const where = pick(AREA_OPTIONS, params.get('area'))
  const kind = pick(KIND_OPTIONS, params.get('kind'))
  const shown = BY_PRICE.filter(stay => (where === 'all' || stay.area === where) && (kind === 'all' || stay.kind === kind))

  const set = (key: 'area' | 'kind', value: string) => {
    const next = new URLSearchParams(params)
    if (value === 'all') next.delete(key)
    else next.set(key, value)
    navigate({ search: next.toString(), hash }, { replace: true })
  }

  return (
    <section id="beds" aria-labelledby="beds-title" className="page-x py-section">
      <Head id="beds-title" title="Then pick a bed">
        <p>Cheapest first. These are starting prices from the week before Christmas 2026, and Christmas itself costs more.</p>
      </Head>
      <div className="mb-10 space-y-6">
        <AreaChoice legend="Part of Bir" showLegend name="stay-area" options={AREA_OPTIONS} value={where} onChange={value => set('area', value)} />
        <KindChoice legend="Kind of place" showLegend name="stay-kind" options={KIND_OPTIONS} value={kind} onChange={value => set('kind', value)} />
      </div>
      <p className="narrow mb-4 font-semibold" aria-live="polite">
        {shown.length === 1 ? '1 place' : `${shown.length} places`}
      </p>
      {shown.length > 0 ? (
        <Rows>
          {shown.map(stay => (
            <Row
              key={stay.slug}
              to={`/stay/${stay.slug}`}
              title={stay.name}
              line={
                <>
                  {stay.line}
                  <span className="narrow block text-sm">
                    {STAY_KINDS[stay.kind]}, {areaById(stay.area).name}, {stay.altitude.toLocaleString('en-IN')} m
                  </span>
                </>
              }
              data={stay.low === null ? 'Ask' : `₹${stay.low.toLocaleString('en-IN')}`}
            />
          ))}
        </Rows>
      ) : (
        <div className="border-y-2 border-ink py-10">
          <p className="max-w-measure text-lede leading-snug">
            Nothing we could confirm fits both. That does not mean there is nothing there: plenty of rooms in Bir are a hand-painted sign and a phone number.
          </p>
          <button type="button" className="link mt-4" onClick={() => navigate({ search: '', hash }, { replace: true })}>
            Show all {STAYS.length}
          </button>
        </div>
      )}
    </section>
  )
}
