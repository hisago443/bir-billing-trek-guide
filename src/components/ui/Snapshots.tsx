import clsx from 'clsx'
import { PHOTOS, type PhotoId } from '@/content/photos'
import { Photo, PhotoCredit } from './Photo'

const SPANS: Record<number, string> = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' }

/** Colour photographs from one edge of the window to the other: stacked on a phone, side by side beyond it. Each says what it is and who took it. */
export function Snapshots({ ids, className }: { ids: readonly PhotoId[]; className?: string }) {
  return (
    <ul className={clsx('grid gap-x-1 gap-y-8', SPANS[ids.length], className)}>
      {ids.map(id => (
        <li key={id}>
          <figure>
            <Photo id={id} fill className="aspect-[5/4] lg:aspect-[4/5]" sizes={`(min-width: 640px) ${Math.round(100 / ids.length)}vw, 100vw`} credit="none" silent />
            <figcaption className="mt-3 px-gutter text-sm leading-snug sm:px-4">
              {PHOTOS[id].alt} <PhotoCredit id={id} />
            </figcaption>
          </figure>
        </li>
      ))}
    </ul>
  )
}
