import clsx from 'clsx'
import { PHOTOS, type PhotoId } from '@/content/photos'
import { Photo, PhotoCredit } from './Photo'

const SPANS: Record<number, string> = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3', 4: 'grid-cols-2 lg:grid-cols-4' }

/** A row of colour photographs, each saying what it is and who took it. */
export function Snapshots({ ids, ratio = 4 / 5, className }: { ids: readonly PhotoId[]; ratio?: number; className?: string }) {
  return (
    <ul className={clsx('grid gap-x-6 gap-y-10', SPANS[ids.length], className)}>
      {ids.map(id => (
        <li key={id}>
          <figure>
            <Photo id={id} ratio={ratio} sizes={`(min-width: 640px) ${Math.round(100 / ids.length)}vw, 100vw`} credit="none" silent />
            <figcaption className="mt-3 text-sm leading-snug">
              {PHOTOS[id].alt} <PhotoCredit id={id} />
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  )
}
